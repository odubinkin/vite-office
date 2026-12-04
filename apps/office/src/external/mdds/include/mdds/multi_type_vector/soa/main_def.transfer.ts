/** @fileoverview Original mdds SoA transfer of owned element blocks between real containers. */
// SPDX-FileCopyrightText: 2021 - 2025 Kohei Yoshida
// SPDX-License-Identifier: MIT
import { invalid_arg_error } from "../../global.ts";
import { get_block_type, type base_element_block } from "../types.ts";
import { throw_block_position_not_found } from "../util.ts";
import { iterator_base } from "./iterator.ts";
import { blocks_type, type ContainerEvent, type multi_type_vector } from "./main.ts";
import {
  get_block_position,
  get_block_position_hint,
  make_iterator,
  merge_with_next_block,
  set_empty_impl,
} from "./main_def.ts";

/** Native unsigned transfer coordinates and optional source cursor. */
type TransferArgs<E extends ContainerEvent> =
  | [number | bigint, number | bigint, multi_type_vector<E>, number | bigint]
  | [
      iterator_base<multi_type_vector<E>>,
      number | bigint,
      number | bigint,
      multi_type_vector<E>,
      number | bigint,
    ];

/** Moves an inclusive element strip into another original SoA owner, retaining managed ownership. @param this - Source container. @param args - Optional source hint, source range, destination container and first destination row. @returns Source iterator covering the emptied range. */
export function transfer<E extends ContainerEvent>(
  this: multi_type_vector<E>,
  ...args: TransferArgs<E>
): iterator_base<multi_type_vector<E>> {
  const hint = args.length === 5 ? args[0] : undefined;
  const [firstArg, lastArg, destination, destArg] =
    args.length === 5 ? [args[1], args[2], args[3], args[4]] : args;
  if (destination === this)
    throw new invalid_arg_error("You cannot transfer between the same container.");
  const source = this["m_block_store"],
    size = this.size();
  const firstBlock = hint
    ? get_block_position_hint(source, size, this, hint.get_node().__private_data, firstArg)
    : get_block_position(source, size, firstArg);
  if (firstBlock === source.positions.size())
    throw_block_position_not_found(
      "multi_type_vector::transfer",
      626,
      firstArg,
      source.positions.size(),
      size,
    );
  const first = Number(firstArg),
    last = Number(lastArg),
    dest = Number(destArg);
  if (first > last) throw new RangeError("Start position is larger than the end position.");
  const lastBlock = get_block_position(source, size, lastArg, firstBlock);
  if (lastBlock === source.positions.size())
    throw_block_position_not_found(
      "multi_type_vector::transfer_impl",
      4165,
      lastArg,
      source.positions.size(),
      size,
    );
  const destLast = dest + last - first;
  if (dest < 0 || destLast >= destination.size())
    throw new RangeError("Destination vector is too small for the elements being transferred.");

  const empty = destination.set_empty(dest, destLast).get();
  const target = destination["m_block_store"],
    funcs = this.Traits.block_funcs;
  const replacements = new blocks_type(destination.Traits);
  if (empty.position < dest) replacements.push_back(empty.position, dest - empty.position, null);
  const slices = new Map<number, { source: base_element_block; offset: number; count: number }>();
  const firstReplacement = replacements.positions.size();
  let position = dest;
  for (let block = firstBlock; block <= lastBlock; ++block) {
    const start = source.positions.get(block),
      size = source.sizes.get(block);
    const offset = Math.max(first - start, 0);
    const count = Math.min(last - start + 1, size) - offset;
    let data = source.element_blocks.get(block);
    if (data && count !== size) {
      slices.set(block, { source: data, offset, count });
      data = funcs.create_new_block(get_block_type(data), 0);
    }
    replacements.push_back(position, count, data);
    position += count;
  }
  const endReplacement = replacements.positions.size();
  const emptyEnd = empty.position + empty.size;
  if (position < emptyEnd) replacements.push_back(position, emptyEnd - position, null);
  const targetBlock = empty.__private_data.block_index;
  target.erase(targetBlock);
  target.insert(targetBlock, replacements);
  const sourceEvent = this.event_handler(),
    targetEvent = destination.event_handler();
  for (let slot = firstReplacement; slot < endReplacement; ++slot) {
    const data = replacements.element_blocks.get(slot);
    if (!data) continue;
    targetEvent.element_block_acquired(data);
    const oldBlock = firstBlock + slot - firstReplacement;
    const slice = slices.get(oldBlock);
    if (slice) funcs.assign_values_from_block(data, slice.source, slice.offset, slice.count);
    else {
      sourceEvent.element_block_released(data);
      source.element_blocks.set(oldBlock, null);
    }
  }

  mergeBoundary(destination, destLast);
  mergeBoundary(destination, dest);
  set_empty_impl(source, size, sourceEvent, funcs, this, first, last, firstBlock, false);
  return make_iterator(source, this, mergeBoundary(this, first), iterator_base);
}

/** Coalesces the surrounding runs using the original merge helper. @param vector - Actual block owner. @param row - Boundary position. @returns The resulting block index. */
function mergeBoundary<E extends ContainerEvent>(
  vector: multi_type_vector<E>,
  row: number,
): number {
  const store = vector["m_block_store"];
  const event = vector.event_handler(),
    funcs = vector.Traits.block_funcs;
  let index = get_block_position(store, vector.size(), row);
  if (index && merge_with_next_block(store, event, funcs, index - 1)) --index;
  merge_with_next_block(store, event, funcs, index);
  return index;
}

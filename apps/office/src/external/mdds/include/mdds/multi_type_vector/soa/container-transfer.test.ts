/** @fileoverview Native mdds transfer checks over the actual SoA block owners. */
import { expect, it } from "vitest";
import { invalid_arg_error } from "../../global.ts";
import {
  double_element_callbacks as D,
  element_type_string,
  standard_element_blocks_traits,
  string_element_callbacks as S,
} from "../standard_element_blocks.ts";
import { empty_event_value_ops, multi_type_vector } from "./main.ts";

/** Native test scalar or an empty mdds slot. */
type Slot = number | string | null;

/** Builds a real typed mdds container from the fixture entries. @param slots - Native values and empty positions. @returns Actual container. */
function vector(slots: Slot[]) {
  const result = new multi_type_vector(
    standard_element_blocks_traits,
    empty_event_value_ops,
    slots.length,
  );
  for (const [index, slot] of slots.entries()) {
    if (typeof slot === "number") result.set(index, slot, D);
    else if (typeof slot === "string") result.set(index, slot, S);
  }
  return result;
}

/** Reads all slots through the real typed getters. @param owner - Actual vector. @returns Slots. */
function values(owner: ReturnType<typeof vector>): Slot[] {
  const result: Slot[] = [];
  for (let i = 0; i < owner.size(); ++i)
    result.push(
      owner.is_empty(i)
        ? null
        : owner.get_type(i) === element_type_string
          ? owner.get(i, S)
          : owner.get(i, D),
    );
  return result;
}

it("ports the native mtv_test_transfer single and mixed block results", /** Checks destination overwrite, source empty merging and native iterator coordinates. @returns Nothing. */ () => {
  const cases: [Slot[], number, number, number, Slot[], Slot[], [number, number]][] = [
    [
      [1, 2, null, null, null],
      1,
      2,
      1,
      [1, null, null, null, null],
      [null, 2, null, null, null],
      [1, 4],
    ],
    [
      [null, null, 1.2, 1.3, null],
      1,
      2,
      2,
      [null, null, null, 1.3, null],
      [null, null, null, 1.2, null],
      [0, 3],
    ],
    [["A", "B", 11.1, 11.2], 1, 2, 1, ["A", null, null, 11.2], [null, "B", 11.1, null], [1, 2]],
  ];
  for (const [input, first, last, start, sourceState, destState, position] of cases) {
    const source = vector(input),
      dest = vector(input.map(/** Clears a fixture slot. @returns Empty slot. */ () => null));
    try {
      const returned = source.transfer(first, last, dest, start).get();
      expect([returned.position, returned.size]).toEqual(position);
      expect(values(source)).toEqual(sourceState);
      expect(values(dest)).toEqual(destState);
    } finally {
      source.dispose();
      dest.dispose();
    }
  }
});

it("transfers mixed segments into occupied ranges without altering out-of-strip values", /** Compares native boundaries and coalescence over every source and destination block split. @returns Nothing. */ () => {
  const original: Slot[] = [1, 2, null, "A", "B", 4, 5, null];
  const receiving: Slot[] = [2, null, null, "W", 1, 2, "Z", 8];
  for (let first = 0; first < original.length; ++first)
    for (let last = first; last < original.length; ++last)
      for (let start = 0; start + last - first < receiving.length; ++start) {
        const source = vector(original),
          dest = vector(receiving);
        try {
          const expectedSource = original.slice();
          expectedSource.fill(null, first, last + 1);
          const expectedDest = receiving.slice();
          expectedDest.splice(start, last - first + 1, ...original.slice(first, last + 1));
          const returned = source.transfer(source.begin(), first, last, dest, start).get();
          expect(returned.position).toBeLessThanOrEqual(first);
          expect(returned.position + returned.size).toBeGreaterThan(last);
          expect(values(source)).toEqual(expectedSource);
          expect(values(dest)).toEqual(expectedDest);
        } finally {
          source.dispose();
          dest.dispose();
        }
      }
});

it("rejects self-transfer and undersized destinations before losing any values", /** Checks the native checked transfer boundary. @returns Nothing. */ () => {
  const source = vector([2, "A", null]),
    dest = vector([3]);
  try {
    expect(
      /** Attempts native same-owner transfer. @returns Rejected transfer. */ () =>
        source.transfer(1, 2, source, 0),
    ).toThrow(invalid_arg_error);
    expect(
      /** Attempts to overflow the destination. @returns Rejected transfer. */ () =>
        source.transfer(0, 1, dest, 0),
    ).toThrow(RangeError);
    expect(values(source)).toEqual([2, "A", null]);
    expect(values(dest)).toEqual([3]);
  } finally {
    source.dispose();
    dest.dispose();
  }
});

# Calc: observed upstream cases requiring review

These observations come from the pinned LibreOffice baseline
`9bc445578031fecf56086729d8e4940c77e14d65` (`libreoffice-26.8.0.2`). They document
suspicious source conditions and their consequences. They are not confirmed
upstream defect reports: complete consumer invariants, history and intended
behavior have not been established.

The user explicitly requires reproducing upstream behavior. Recording a case
here does not authorize fixing it, normalizing it or changing defaults. Calc
retains the original defined behavior. Undefined native arithmetic is outside
parity certification; it is not assigned invented wrap or saturation semantics.

Each entry records original source, an initialized example or proof, evidence,
remaining uncertainty and the current implementation decision. No upstream
issue was filed or external publication performed.

## CALC-001: Top-edge deletion trims from the deleting start

Status: suspicious condition; native output reproduced.

[Original `handleOneRange`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/rangelst.cxx#L572)
sets the surviving start row to `nDeleteRow1 + 1` when the deletion covers the
entry's column span and starts at or above its first row. It does not use the
deleting end row in this assignment.

Example: entry columns 2..5, rows 2..5, sheet 0; delete the same columns and
rows 2..4. The surviving native range starts at row 3 and ends at row 5, so it
still contains rows within the deleting area. Ordinary rectangle subtraction
would leave row 5 alone; the operation's upstream consumer context remains to
be reviewed.

Evidence: unchanged native fragment helpers in
[the range-list probe](../../scripts/calc-rangelst-native-probe.mjs), committed
`native-range-list-cases.json` and
[portable range-list acceptance](../../apps/office/src/sc/source/core/tool/rangelst.test.ts).
Decision: preserve the original start-plus-one result.

## CALC-002: A second deletion overwrites the first change result

Status: suspicious result contract under a diagnosed input combination;
native output and independent literal test reproduced.

[Original `ScRangeList::UpdateReference`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/rangelst.cxx#L375)
assigns `bChanged` from column deletion, then assigns it again from row deletion.
With two negative displacements, the second false result can erase a first true
result. The source emits `SAL_WARN_IF` for that combination, suggesting callers
may normally avoid it.

Example: list entries `(2,3,0)..(2,3,0)` and `(0,0,0)..(0,0,0)`; affected area
`(3,3,0)..(7,9,0)`; column and row displacement both -1. The first entry is
removed, the remaining entry is unchanged, and the final return is false.
Subsequent scalar updates can set the result back to true; complete deletion
also returns true through a separate path.

Evidence: [native pipeline probe](../../scripts/calc-rangelist-update-native-probe.mjs)
and literal test `preserves deletion-result overwrite and native backward joins
independent of changed` in
[range-list update acceptance](../../apps/office/src/sc/source/core/tool/rangelist-update.test.ts).
Decision: retain overwrite order and the original return value.

## CALC-003: Right-column pair joining compares data ends

Status: suspicious asymmetric predicate; native merge and nonmerge reproduced.

[Original `ScRangePairList::Join`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/rangelst.cxx#L1467)
compares the receiving label end with input label start minus one, but compares
the receiving **data end** with input **data end minus one**. Other directional
conditions use the expected opposite corner for the corresponding adjacency.

Example, sheet 0: receiving label columns 1..3, rows 1..3 and data columns 7..9,
rows 10..12. Input label columns 4..6 with the same rows and data columns 8..10
with the same data rows. Native output is one pair: label columns 1..6 and data
columns 7..10. Data ranges overlap. An otherwise parallel input data range
10..12 does not merge, because 9 is not 12 minus one.

Evidence: [unchanged native pair probe](../../scripts/calc-rangepair-native-probe.mjs)
and literal asymmetric merge/nonmerge checks in
[paired-range acceptance](../../apps/office/src/sc/source/core/tool/rangepair.test.ts).
The complete label-range dialog/compiler expectations remain unverified.
Decision: retain the input-end-minus-one predicate; no adjacency normalization.

## CALC-004: Later-source pair joining asserts after finding the source

Status: unconditional diagnostic on an initialized borrowed-source path;
release behavior reproduced; debug assertion enforcement not ported.

[Original `ScRangePairList::Join`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/rangelst.cxx#L1486)
searches for the borrowed source when the ascending scan has not encountered
its position yet. Even if that search finds and erases the source, execution
reaches `assert(false)` after the search loop.

Example: duplicate pairs in list positions 0 and 1; call `Join(list[1], true)`.
The receiving entry at position 0 can contain the later source. The search
locates position 1, removes it and still reaches the assertion. With `NDEBUG`,
execution restarts and retains the merged result.

Evidence: the pair probe compiles the unchanged body explicitly with `NDEBUG`
and ASan/UBSan; borrowed-source positions and duplicate restarts are included
in its portable sequences. The original debug diagnostic is a source-level
fact; full debug execution and caller reachability are not certified.
Decision: preserve native release values and restart order; record the diagnostic
rather than introduce a replacement runtime assertion policy.

## CALC-005: Insertion overlap uses an OR predicate

Status: suspicious overlap predicate; original numerical sequences reproduced.

[Original `ScRangeList::InsertRow`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/rangelst.cxx#L445)
uses `start <= entryEnd || end >= entryStart` for column overlap. Column insertion
uses the analogous row predicate. For independently ordered but disjoint spans,
that OR can be true. The following max/min intersection can then construct a
range with reversed endpoints; the numeric six-coordinate constructor preserves
that order.

Example: entry columns 1..4, rows 1..4, sheet 0; insert one row at row 5 over
columns 6..8. The predicate passes and the constructed new fragment has columns
6..4, row 5. Full callers may constrain insertion spans to avoid this combination;
that invariant has not been established.

Evidence: unchanged insertion bodies and disjoint-span profiles in the range-list
probe and its committed fixture, compared by range-list acceptance.
Decision: retain the OR predicate and raw endpoint construction.

## CALC-006: Signed64 movement checks overflow and then adds anyway

Status: potential undefined-arithmetic hazard; source-level proof only for the
overflowing domain. Reachability from valid document consumers is unverified.

[Original `lcl_MoveItCutBig`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/refupdat.cxx#L180)
computes an overflow flag with `lcl_IsWrapBig`, then unconditionally performs
signed64 `rRef += nDelta`. For example, signed64 maximum plus 1 crosses the
native signed domain even though the flag is true. `lcl_MoveBig` separately
protects positive insertion overflow but leaves negative underflow unguarded.
Whole-axis sentinel pairs are protected by the caller; this observation does
not establish a valid workbook scenario reaching the overflow.

Evidence: exact original helper bodies and defined-input admission rules in
[the signed64 probe](../../scripts/calc-bigrefupdate-native-probe.mjs), plus
[defined signed64 acceptance](../../apps/office/src/sc/source/core/tool/big-refupdate.test.ts).
Overflowing calls are excluded from its native differential certification.
Decision: retain defined native arithmetic and guards, do not claim a result
for native signed overflow, and do not invent wrap or additional saturation.

## CALC-007: row-mark Shift retains collapsed boundaries and reversed intervals

- Source: [`ScMarkArray::Shift`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/data/markarr.cxx)
  and `ScMarkArrayIter::Next` in the same file; original `ScMarkEntry` signed30
  boundary is declared in `sc/inc/markarr.hxx`.
- Observation: Shift modifies each boundary independently and clamps it after
  signed30 assignment. It does not remove duplicate boundaries or normalize
  alternating marked/unmarked entries.
- Reproduction: with inclusive maximum row 7, mark rows 2 through 4, then call
  `Shift(0, -20)`. Original stored entries become `(0,false)`, `(0,true)`,
  `(0,false)`. `HasMarks()` remains true, `HasOneMark()` returns `[1,0]`, and the
  iterator yields the reversed selected interval `[1,0]`.
- Related boundary detail: starting with all rows selected and shifting by
  `536870912`, the signed30 field narrows before the clamp and the ending row
  becomes 0. This field-width behavior is source-defined on the compared native
  compiler; it is not a normalization repair opportunity.
- Evidence: complete unchanged original classes/methods compile with debug
  assertions and ASan/UBSan. Portable [native sequences](../../apps/office/src/sc/source/core/data/native-mark-array-cases.json),
  [comparison and literal Shift test](../../apps/office/src/sc/source/core/data/markarr.test.ts)
  and [native probe](../../scripts/calc-markarr-native-probe.mjs) preserve these
  results. `ScMultiSel::ShiftRows` is an original caller in
  `sc/source/core/data/markmulti.cxx`.
- Assessment: confirmed source outcome, suspected edge case. Whether consumers
  prevent these displacements or tolerate collapsed intervals is not yet
  established; this is not a confirmed user-visible defect.
- Decision: retain the original field width, clipping order, duplicate
  boundaries, queries and iterator outputs. Do not normalize or fix upstream.

## CALC-008: Clipping admits a zero-length interval at the minimum border

Status: original debug assertion reproduced; undefined access outside parity
certification, not a confirmed user-visible defect.

The pinned external mdds3.2.1 `flat_segment_tree_def.inl:838`
`adjust_segment_range` rejects `end_key < min`, using a strict comparison, before
clipping the start. For bounds `[0,8)`, `insert_front(-1,0,1)` passes the initial
`end > start` check, then clips to `[0,0)`. In `insert_to_pos`, start/end positions
refer to the same left node, but removal starts at its next node. The original
path eventually dereferences a null intrusive pointer.

Evidence: `scripts/mdds-flat-segment-native-probe.mjs --suspected-clipping`
executes genuine source-verified mdds/Boost headers with debug assertions and
sanitizers. Boost reports `Assertion failed: (px != 0)` in `intrusive_ptr.hpp`.
The optional diagnostic log stays under ignored `output/playwright/mdds-native`.
The exact archive/patch/header hashes are in the committed native fixture.

Calc callers may already exclude such outside-border intervals; their complete
invariants remain unreviewed. Decision: preserve the original strict guard and
clipping order. Do not add a zero-span fix or certify an invented native outcome
for this undefined path.

## CALC-009: Hinted search overloads handle unusable hints differently

Status: source condition and defined native outputs reproduced; intent uncertain.

In original mdds3.2.1 `flat_segment_tree_def.inl:595-602`, key-only hinted search
passes `pos.get_pos()` directly to `search_by_key_impl`. The value-output overload
checks null/foreign hints and a hint positioned past the query, then falls back
to the first leaf. The key-only overload's header documentation describes the
same fallback, but its implementation differs.

Example: tree `[0,8)` with initial value9; query2 with a default null iterator.
Key-only search returns end, while value-output search succeeds with9. With a
live foreign tree of the same bounds and initial value42, key-only search reads
42 from that foreign leaf, while value-output search succeeds with9. Both
examples use initialized live owners; no dangling pointer is involved.

Evidence: every portable native snapshot compares both hinted overload families,
including default, local, past-query and foreign hints; independent literal
assertions are in `external/mdds/include/mdds/flat_segment_tree.test.ts`.
Consumer hint ownership requirements and historical intent remain unreviewed.
Decision: preserve the overload distinction and foreign-hint observations.

## CALC-010: A single source can hide multiple intervals in the other source

Status: original defined output reproduced; consumer intent unreviewed.

Pinned `sc/source/core/data/markmulti.cxx:72` `HasOneMark` tests each source
independently and enters its success path when either source has one mark. It
does not require an unsuccessful source to have no marks. With maximum row7,
global rows2..3 and separate column1 marks at rows0 and6, it returns true with
rows2..3, although `GetMark(1,0)` and `GetMark(1,6)` are also true.

The native fixture and independent `retains raw Set bounds and HasOneMark source
distinctions` test in `markmulti.test.ts` retain all results. Whether upstream
callers exclude mixed single/multiple sources remains unknown. Decision: preserve
the original OR predicate and output rows.

## CALC-011: Missing-column start scanning compares existing arrays with row marks

Status: original defined distinction reproduced; intended meaning uncertain.

`GetStartOfEqualColumns` in pinned `markmulti.cxx:157` compares an existing
column against `aRowSel` when the last column has no storage. `HasEqualRowsMarked`
instead compares a missing column with the existing column's absent marks.
Allocate unmarked columns0..2 by deselecting columns1..2, then mark global
rows2..3. `HasEqualRowsMarked(2,3)` is true, while
`GetStartOfEqualColumns(3,0)` returns3. Existing and missing columns have the same
visible global row marks, but their raw comparison paths differ.

Native observations and the independent missing-column test retain this case.
Complete consumer requirements and historical intent remain unreviewed.
Decision: preserve both original comparison paths.

## CALC-012: Bulk Set single-mark bounds can exceed the stored marked interval

Status: original defined output reproduced; not a confirmed user-visible defect.

`ScMultiSel::Set` in pinned `markmulti.cxx:264` omits an unmarked terminal
entry. With maximum row7 and a range selecting column1 rows2..4, raw entries
are `(1,false),(4,true)`. `ScMarkArray::HasOneMark` interprets that two-entry
shape as ending at the sheet maximum and reports `[2,7]`. The multi-selection
iterator reports `[2,4]`, and `GetMark(1,5)` is false.

The native fixture and independent raw-Set test retain these differing outputs.
Consumer assumptions after the optimized initializer need review. Decision:
retain original raw storage and predicates; do not append a terminal or repair
`HasOneMark`.

## CALC-013: Column deletion extending past storage retains its last entry

Status: original defined boundary reproduced; caller restrictions unreviewed.

Pinned `markmulti.cxx:354` `ShiftCols` limits a deletion reaching the vector
end to `size - start - 1`. With maximum column5, mark columns1..3 at rows2..4,
then `ShiftCols(1,-20)`. The vector loses two entries and retains original
column3 at column1. Selection count becomes1, `GetMark(1,3)` stays true, and
`GetMultiSelArray(2)` is null.

Unchanged native shift bodies and the independent trailing-deletion test retain
this case. A trailing reserved-entry convention or restrictions on deletion
offsets have not been established. Decision: preserve the count and trailing
value; do not change the native expression.

## CALC-014: Selected-tab self-move aborts inside the compared native library

Status: native libc++220106 sanitizer failure; not a portable LibreOffice defect
classification or a defined-outcome parity claim.

Pinned `markdata.cxx:62` move assignment assigns `maTabMarked` from its moved
source. Construct a selection with explicit bounds, select sheet0, then assign
it from `std::move` of itself. On the compared libc++220106 runtime, ASan reports
heap-use-after-free in `std::__tree::__move_assign`, called by original
`ScMarkData::operator=(ScMarkData&&)`. The original owner and library methods are
unchanged. This concerns self-aliasing and library implementation; caller use
and results on other standard libraries remain unreviewed.

The research probe provides a separate `--self-move-diagnostic` mode. Defined
portable fixtures use distinct-owner moves; the sanitizer diagnostic is retained
separately instead of inventing a successful native result. Decision: retain the
original move expressions; no upstream self-move guard or library repair is added.

## CALC-015: A previous empty column can affect later occupied-column envelopes

Status: original initialized output reproduced; consumer intent unreviewed.

Pinned `markdata.cxx:701` `GetSelectionCover` sets `bPrevColUnMarked` true at
line853 and does not reset it when subsequent columns are marked. With explicit
maximum column5/row7, mark column1 rows2..4 and columns3..4 rows2..4. The left
envelope contains column3 rows2..4 even though those cells are selected. The
right envelope also contains selected column4 rows2..4: the skipped previous-row
comparison leaves its cursor at the original start for the final scan.

The complete unchanged native fixture retains cover `[0,1,0,5,5,0]`, left ranges
at columns0,2,3 and right ranges at columns2,4,5, all at rows2..4. The independent
portable test also checks actual cell marks. Decision: preserve original flag
lifetime and scan conditions; no reset or envelope normalization is introduced.

## CALC-016: Repeated cover generation appends existing envelopes

Status: original repeated-call output reproduced; caller lifecycle unreviewed.

`GetSelectionCover` in pinned `markdata.cxx:701` appends envelope ranges without
clearing its four list owners. With simple columns1..3/rows2..4, calling it twice
stores the same top range twice. `ResetMark` clears the envelope lists while
retaining selected sheets and stored rectangle values. The original consumers
may ensure a reset before each cover; that requirement has not been established.

Repeated calls are retained in the complete native sequences and an independent
borrowed-envelope test. Decision: preserve accumulation and original reset
responsibilities; no implicit clear is added to cover generation.

## CALC-017: Conditional numerical update ignores failed range lookup

Status: source observation only; caller preconditions unreviewed, no defined
native outcome or confirmed user-visible defect classification.

Pinned `segmenttree.cxx:105` `ScFlatSegmentsImpl::setValueIf` constructs a local
uninitialized RangeData and ignores the boolean result of `getRangeData` before
reading its value and last-position fields. For an initial row outside the
owner domain, lookup can return false without initializing those fields. The
subsequent predicate and cursor advance would read uninitialized native data.
The loop also uses the original cached segment endpoint after a predicate call;
arbitrary reentrant mutation requirements have not been established.

The unchanged source groups and numeric probe retain the original condition.
Defined comparisons use valid initial lookup positions or a vacuous reversed
interval; predicate call order is retained and compared. No sanitizer result is
claimed for uninitialized reads, and no successful malformed-input result is
invented. JS scratch fields only select mutable-output reference overloads;
invalid native inputs are not certified. Decision: preserve the original
precondition and ignored result; do not add clipping, lookup fallback or guard
behavior without a separate explicit upstream-deviation decision.

## CALC-018: Out-of-domain range bit update can make no cursor progress

Status: reproducible original non-progress loop; caller preconditions unreviewed,
no complete Calc consumer defect classification or successful result assigned.

Pinned `compressedarray.cxx:314` AndValue and `:340` OrValue use Search's last
entry fallback for a starting position after the maximum. On an array max7,
AndValue(8,8,NONE) with tail3 or OrValue(8,8,Hidden) with tail0 enters the changed
value branch, computes start8/end7, and calls SetValue(8,7,...). SetValue rejects
that range, then Search(end+1), Search(8), returns the same entry. No state or
cursor advances, so the loop repeats indefinitely. This source condition is
preserved in TypeScript and in the complete unchanged native groups.

Each genuine original call is isolated in a separate process; a 1000ms timeout
terminates the owned diagnostic process and records ETIMEDOUT/SIGTERM. The source
trace establishes non-progress; the timeout alone is not a general termination
proof. Defined successful fixtures use valid initial positions or vacuous ranges.
Decision: retain the original precondition and loop; no clipping, bailout or
fallback guard is added. Wider caller validation remains to be reviewed.

## CALC-019: Ordinary preserving-size removal leaves its fill argument unused

Status: source observation confirmed by defined unchanged native sequences;
caller intent and user-visible defect classification unreviewed.

Pinned `compressedarray.cxx:283` RemovePreservingSize records GetLastPos, calls
Remove, then passes the endpoint difference into InsertPreservingSize. Remove
always restores the terminal endpoint to nMaxAccess (`:279`). For ordinary
initialized owners whose previous endpoint equals nMaxAccess, that difference
is zero. InsertPreservingSize's fill loop is empty, so rFillValue is unused.
For max7/default3 with rows2..4 set8 and row5 set1, removing rows2..4
with fill0 leaves row2 as1 and rows3..7, including the tail, as3. The nominal
fill0 does not replace the tail. The independent test also retains the analogous
default1/fill15 result.

The complete native corpus and independent test retain that call order and exact
result. No implicit tail-fill or size correction is added. Unusual prior endpoint
states and broader column consumers are not certified by this observation.
Decision: preserve upstream behavior and record it for future consumer review.

## CALC-020 — mdds delayed vector swaps storage without front offsets

Pinned dependency: mdds3.2.1 from LibreOffice `download.lst` at the recorded
baseline. Original `include/mdds/multi_type_vector/delayed_delete_vector.hpp`,
lines 123-126, exchanges only `m_vec`. Single front erase (lines 159-163)
increments `m_front_offset`, which is not exchanged by swap.

For original uint16 owners `[1,2,3,4]` and `[7,8,9,10]`, erase the first
element of the first owner, then swap. The first owner's visible range becomes
`[8,9,10]`; the second exposes `[1,2,3,4]`, including the previously hidden
element. A borrowed iterator into the first backing vector follows that vector
to the second owner and can still mutate its scalar under native swap rules.
This is reproduced using complete unchanged genuine headers under ASan/UBSan
in `scripts/mdds-delayed-vector-native-probe.mjs`; the committed fixture and
independent delayed-vector test retain both results.

If a retained offset exceeds the received vector size, the original unsigned
size subtraction and iterator arithmetic require separate undefined-state
review. No successful result is assigned to that family here. Element-block
and column consumers have not yet been reviewed for equal-offset preconditions.
Decision: preserve original storage-only swap; do not exchange/reset offsets.

## CALC-021 — mdds bool block at reference cannot represent vector<bool> results

Pinned dependency: original mdds3.2.1 `multi_type_vector/types.hpp`, the const
and mutable `element_block::at` overloads. Both declare value_type references;
the default delayed bool store delegates to `std::vector<bool>::at`, whose
const result is a bool value and whose mutable result is a proxy.

Instantiating the original mutable bool overload is rejected by clang because
its bool lvalue reference cannot bind to the proxy conversion. The original
const overload returns a reference to a temporary; taking that address and
reading it after return reproduces ASan stack-use-after-return with genuine
unchanged headers. `scripts/mdds-element-block-native-probe.mjs --bool-at`
keeps the compiler rejection, compiler warning and sanitizer diagnostics in
separate ignored research logs. No successful result is assigned to either
family, and no native header/signature is changed.

Original `detail::get_block_element_at` detects vector<bool> stores and reads
via cbegin instead of at. Its actual container callers still require review.
Defined bool comparison therefore uses original iterators/get_value and leaves
the at reference and bool data-pointer families uncertified. The TS scalar
projection does not prove native reference/lifetime parity. Decision: retain
the original source responsibility and call boundaries; do not add a native
safe-reference rewrite or claim a value for the undefined call.

## CALC-022 — unknown block deletion can throw from a destructor path

Pinned mdds3.2.1 `multi_type_vector/block_funcs.hpp` keeps a TODO in
`element_block_funcs::delete_block`: the method is called from destructors
and should not throw, but its actual unknown-type lookup throws the same
`general_error` as the other dispatch methods. Null pointers return before
lookup. An actual original `default_element_block<77,double>` with a standard
registered dispatcher reproduces the exact original unknown-delete message;
no fake native class or destructor catch/suppression is added.

This establishes the dispatcher behavior, not a demonstrated Calc destructor
failure: valid registered block lifetime is its caller precondition, and actual
Calc/MTV destructor paths still require review. Decision: preserve the original
exception and null fast path; record the TODO without changing the contract.

## CALC-023 — input-end bounds follow unsigned arithmetic without overflow checks

Pinned mdds3.2.1 `multi_type_vector/util.hpp`, `calc_input_end_position`, assigns
std::distance to the supplied size type and calculates pos + length - 1 before
checking the result against total_size. With UInt64, pos=UINT64_MAX, length=2,
total_size=1 wraps to end_pos=0 and returns 0,true. A reversed original random
access range has a negative signed distance; assigning it to UInt64 can also
wrap into an apparently in-range end position. Empty input returns 0,false
before inspecting even an out-of-range insertion position.

The genuine unchanged native helper and borrowed iterators reproduce these
results. This documents helper arithmetic, not a demonstrated Calc corruption:
normal forward ranges and bounded logical positions are caller preconditions,
and actual Calc/MTV consumers still require review. Decision: preserve UInt64
wrap and empty-input ordering; do not introduce overflow/reversed-range guards.

## CALC-024 — mutable-to-const iterator construction reconstructs the cache

Status: confirmed original API distinction, not classified as a defect.
Pinned mdds3.2.1 `multi_type_vector/soa/iterator.hpp` lines324-328 converts
a mutable iterator by constructing the updater from the three borrowed array
cursors, parent and private index. It does not copy the mutable cached node.
The implicit same-type copy constructor does copy that cached node.

The unchanged native probe on real SoA containers modifies the mutable cached
node's type, position and size to42,99,55. Mutable copy retains those fields;
conversion reads the original array values. Original increment at end retains
the previous cache, while conversion at end starts with empty/zero/null public
fields. Equality at end ignores cached nodes. Native observations use get_node
for diagnostics; they do not assert legal end dereference or a defined end
private data, which iterator_node.hpp explicitly leaves undefined.

Evidence: scripts/mdds-iterator-native-probe.mjs, complete
soa/native-iterator-cases.json and the shared iterator.test.ts native-state
comparison. Consumer intent for mutable cache changes still needs review.
Decision: preserve copy/conversion/end distinctions; do not synchronize caches,
clear reached-end nodes or define the end private data.

## CALC-025 — internal block equality compares the left range prefix

Status: confirmed internal API distinction, not classified as a defect.
Pinned mdds3.2.1 soa/main_def.inl, default equal_blocks specialization, calls
the three-iterator std::equal overload. It compares lhs.begin..lhs.end against
the prefix starting at rhs.begin, and does not independently compare lengths.
An empty left block-pointer vector therefore compares equal to a nonempty right
vector. The original blocks_type::equals first checks positions, sizes and
element-block vector lengths; that owner still returns false for different
metadata lengths. A right range at least as long as the left is the helper
caller precondition; shorter invalid ranges receive no successful fixture result.

Evidence: unchanged private original owners and helper calls in
scripts/mdds-block-store-native-probe.mjs, complete native-block-store-cases.json
and shared soa/main.test.ts. Helper equality after clearing the left owner
returns true while blocks_type::equals returns false. Decision: preserve both
contracts and caller length checks; do not add an extra length guard or a fix.

## CALC-026 — AVX2 eight-way alignment comment names sixteen positions

Status: confirmed source comment/code mismatch; behavior defect not established.
Pinned mdds3.2.1 soa/block_util.hpp, adjust_block_positions specialization
avx2_x64_lu8, says the section length is divisible by 16. Its actual mask 31,
stride 32 and eight four-lane SIMD operations process groups of 32 positions.
The code and lane grouping agree; the explanatory comment differs.

Evidence: unchanged full source block_util.hpp in the verified pinned archive,
avx2_x64_lu8 specialization. This arm64 native probe does not enable AVX2,
and no successful AVX2 runtime result is claimed. Decision: retain original
executable behavior; do not change its mask, stride or lanes to match the
comment. The browser SIMD specialization remains an explicit inventory gap.

## Reviewed API distinctions

These distinctions have been discussed but are not classified as defects:

- Original mdds `swap_values` exchanges each pair in forward order. For a
  single `[2,3,4]` block, swapping two elements starting at positions 0 and 1
  yields `[3,4,2]`; it does not snapshot overlapping whole ranges first.
  The unchanged native corpus and independent scalar-block test preserve this
  ordered alias behavior. Segment append/prepend acquire source iterators
  before reserving the destination; self-reserve can invalidate native source
  iterators and remains outside certified lifetime preconditions.

- mdds delayed vector `insert(iterator, const T&)` and
  `insert(const_iterator, T&&)` make a mutable-iterator/rvalue call ambiguous
  in the native compiler. The unchanged-header probe explicitly supplies a
  const value for the first overload and a const iterator for the second;
  both scalar results are retained. This is a compile-time overload distinction,
  not a runtime failure or an upstream repair.

- `ScAddress::IsValid` checks only nonnegative coordinates. Document-bound
  helpers perform other validity checks. The different contracts are original.
- `ScAddress::Move` uses `GetTableCount()` as an inclusive limit and tests
  `dz > nMaxTab`. This can accept a position equal to table count. Some other
  document APIs use count as an exclusive limit; consumer intent for movement
  still needs review. [Original movement](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/address.cxx#L2378)
  and existing address/native tests preserve this contract.
- Range construction from two address objects orders axes; numerical
  six-coordinate construction preserves raw order. The overload distinction
  is explicit in the original constructors.
- `ScFlatBoolRowSegments::RangeIterator` borrows the implementation's `maItr`.
  Two range iterators share their position, and `getRangeData` searches replace
  that same hint. A query can therefore change the next interval returned by an
  existing iterator. `ForwardIterator` separately caches its value/end and does
  not invalidate the cache on owner mutation. These are confirmed original
  mechanisms, not classified as defects: pinned `segmenttree.cxx` definitions
  at lines 140-165, 302-329 and 370-423 retain the state interactions. The
  portable 436 native sequences and independent cache/cursor tests in
  `sc/source/core/data/segmenttree.test.ts` preserve them. Complete consumer
  mutation/iteration requirements still need review; no invalidation or
  independent-cursor repair is added.

The numerical row owner's `ForwardIterator` first calls policy/indexed
`getRangeData`, then uses `getRangeDataLeaf` for later cache misses. Its later
lookup can therefore succeed after mutation invalidates the index while the
threaded-group flag forbids rebuilding. The bool iterator continues using the
policy lookup on cache misses. Numeric insertion also passes false for
skip-start-boundary, while bool insertion passes true. These are original API
distinctions, not defect classifications; all 706 unchanged numeric sequences
and independent policy/thread/insertion tests retain them.

## Recording future observations

Add a stable case ID, pinned source location, original condition, concrete
native result or a clearly labelled proof, existing test/probe evidence,
consumer uncertainty and the preservation decision. Update an entry when
stronger evidence arrives. A source expression that looks unusual is sufficient
for an observation, not sufficient for a confirmed defect classification or an
implementation change.

## CALC-027: Moved-from logical size remains while metadata moves away

Status: confirmed original moved-state distinction; not classified as a defect.

The pinned mdds3.2.1 `soa/main_def.inl` move constructor (lines 450-454) moves
`m_hdl_event` and `m_block_store`, then initializes `m_cur_size` from the source
primitive value without resetting the source. `size`, `block_size` and `empty`
(lines 3580-3600) observe logical size and metadata separately. On the verified
libc++ target, moving an initialized three-element owner leaves its source with
`size()==3`, `block_size()==0` and `empty()==true`. Clearing that source resets
its logical size. Native self-move assignment uses a temporary and swap and
preserves the original data ownership.

Evidence: unchanged full original headers compiled by
`scripts/mdds-container-native-probe.mjs`; all217 native lifetime sequences and
`soa/container.test.ts`, including the actual default empty event owner. The
corpus retains complete before/after states, event values and final destructor
logs. This is defined member behavior plus a selected standard-library moved
vector observation; no promise about all allocators or consumer reuse follows.
Consumer expectations for moved objects remain unreviewed. Decision: preserve
original size, metadata and assignment behavior; add no normalization/reset.

Original SoA row positions and scalar queries have different end contracts.
Pinned `soa/main_def.inl` lines522-610 return a valid iterator/zero-offset pair
when the row equals logical size, before reading a hint. `get_impl`, `get_type`
and `is_empty` reject that row with the original out-of-range diagnostic.
Retained swap-valid hints keep cached parent/index values, and lookup applies
its original admission and backward-search conditions (lines3925-3985). These
are reviewed API distinctions, not classified defects. The290-sequence native
container corpus preserves them and excludes endpoint private-field claims.

## CALC-028: Resize passes a container row to block overwrite

Status: suspicious argument; original scalar calls reproduced, managed
consumer effects remain unverified.

Pinned mdds 3.2.1 `soa/main_def.inl` lines 4835-4846 computes the retained
block start and end, then calls `block_funcs::overwrite_values` with
`new_end_row + 1` and `end_row_in_block - new_end_row`. Its first argument
is a container row even when the retained block begins at a nonzero row.
The dispatcher forwards this value unchanged. Original managed block
`overwrite_values` bodies in `types.hpp` form a block iterator from
`m_array.begin() + pos`, which makes their indexing convention relevant.

Initialized example: eleven-cell owner with bool at row 0, three int8 cells
at rows 4..6 and two bool cells at rows 9..10, with empty gaps. Resize to
five cells retains one int8 cell in the block starting at row 4. The actual
original overwrite call receives offset 5, count 2 on a three-cell block;
original block resize then receives size 1. A relative offset for that
retained block would be 1. Calls then release and delete the lower bool block.

Evidence: unchanged full original headers compiled by
`scripts/mdds-container-native-probe.mjs`, existing forwarding standard
`observed_funcs` aliases and `soa/container.test.ts`. The native seed 36,
resize-to-5 case records overwrite `[0,1,3,5,2]`, resize `[1,1,3,1]`,
release `[2,0,2]` and delete `[3,0,2]` (operation code, actual scalar type,
pre-operation block size, remaining arguments). Complete original states,
capacities and final events are retained in `native-container-cases.json`.

Standard unmanaged overwrite is an original no-op, so this example does
not prove a scalar value defect or a valid managed failure. Complete managed
consumer reachability/invariants remain unreviewed; no native undefined
iterator range receives an invented successful result. Decision: preserve
the exact original global offset and ordering; add no relative-offset repair.

## CALC-029: Failed scalar append retains its new metadata slot

Status: suspicious exception state; custom null-returning native callback
reproduced. Ordinary standard scalar creation reachability is unverified.

Pinned mdds 3.2.1 `soa/main_def.inl` lines1063-1080 adds a new metadata slot
before calling `create_new_block_with_new_cell`; logical size increases after
that helper succeeds. The helper at lines3986-4003 creates a zero-size block
and throws `general_error("Failed to create new block.")` when its ADL factory
returns nullptr. That path does not remove the metadata slot. The original
public declaration at `soa/main.hpp` lines681-698 states append/iterator
behavior but does not specify a strong exception guarantee.

The unchanged native probe calls actual public `push_back(failure_cell{})`.
Its explicit custom ADL type has the bool category, a factory returning nullptr,
and a registered scalar append callback which is never reached. Starting from
a zero-size owner, the error leaves logical size0, block count1, positions[0],
sizes[1] and a null payload. Starting from two empty cells, it leaves logical
size2, block count2, positions[0,2], sizes[2,1] and two null payloads. No owner
acquisition occurs. Actual `clear` followed by ordinary bool append succeeds;
complete native states and final lifetime events are retained in the last two
cases of `soa/native-container-cases.json` and compared by `container.test.ts`.

This caller deliberately exercises the original null guard. The twelve standard
factories normally return allocated blocks; allocation failure throws instead
of returning nullptr. This evidence does not prove a normal Calc failure,
managed/custom consumer reachability or a promised exception guarantee violation.
No failed replacement with a dangling old pointer is executed or certified.
Decision: retain metadata-before-creation, exact diagnostic and size update
ordering; add no rollback or empty-tail coalescing repair.

## CALC-030: Erase end-lookup failure reports the start row

Status: suspicious diagnostic argument; original native error reproduced.
Range validation and data mutation behavior remain unchanged.

Pinned mdds3.2.1 `soa/main_def.inl` lines2182-2196 first locates `start_row`,
then locates `end_row` starting at that block. When the second lookup fails,
the original `throw_block_position_not_found` call at line2196 passes
`start_row` to the error formatter. A valid start with an invalid end therefore
reports the valid start as the logical position which could not be found.

The unchanged original native five-cell bool owner rejects `erase(0,5)` with
`multi_type_vector::erase_impl#2196: block position not found! (logical pos=0,
block size=1, logical size=5)`. It also rejects an end equal to uint64 maximum
with the same reported logical pos0. Actual metadata, payload, capacities and
ownership events are unchanged after each rejected public call. A failed first
lookup instead uses source line2191 and reports its actual start argument.

Evidence: genuine unchanged full original native container compiled with
ASan/UBSan by `scripts/mdds-container-native-probe.mjs`; appended filled-five
bool error sequence in `soa/native-container-cases.json`, compared through
actual shared `container.test.ts` and both original lookup guards in `main.ts`.
This is an error-path observation, not evidence of successful out-of-range
access or an invalid range accepted by Calc. Decision: preserve the exact
start-row argument, diagnostic source line and pre-mutation guards; do not
substitute the end row or a locally improved message.

## CALC-031: Hinted scalar release reads empty metadata before its row guard

Status: suspicious bounds-check order; original ASan/UBSan failure reproduced.
This native undefined behavior does not establish an intended result.

Pinned mdds3.2.1 `soa/main_def.inl:3708` calls hinted block lookup before the
public scalar-release guard. Original lookup at `main_def.inl:3957` reads
`m_block_store.positions[0]` even when the destination has no blocks. A valid
hint from another nonempty container is ignored by the parent check, then this
empty-vector access still occurs. The public release documentation in
`soa/main.hpp:1036-1056` describes an out-of-range exception for an invalid row.
That exception is not reached in this native case.

Reproducer with unchanged full headers and default libc++ traits: construct
`db(0)` and a separate boolean `other(1, true)`, retain `other.begin()`, then call
`db.release(other.begin(), 0, value)`. ASan/UBSan reports null-reference binding
in libc++ vector, a read at `main_def.inl:3957`, and aborts through hinted
release at3708. Task202610100153-570FFF retains the exact caller input and
sanitizer stderr in its native verification artifacts.

Decision: preserve the original lookup and guard ordering. No synthetic
exception, early guard, recovery or alternate mutation is added to the shared
implementation. Native UB is not recorded as a defined portable result. Plain
empty/moved-source bounds guards and valid hints on destinations with metadata
remain in the complete typed acceptance corpus. JavaScript storage bounds
behavior is an existing representation boundary; native UB/ABI parity remains
unverified. This may affect other original hinted callers sharing the lookup,
but only scalar release is reproduced here.

## CALC-032: Intern fast path overwrites a populated destination without releasing it

Status: suspicious ownership condition; initialized native output reproduced.

[Original `rtl_uString_intern`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sal/rtl/ustring.cxx#L587)
asserts both pointers. When the source already carries the intern flag, it
acquires the source and writes it to `*newStr`. This branch does not release
the data previously stored in the destination. The other branch saves the
previous destination and releases it after interning.

The task34 unchanged-body capture creates an interned source containing
`[65,66]`, copies it into separate destination data, then calls
`rtl_uString_intern(&destination, internedSource)`. Native call181 changes
the destination identity from56 to55. Allocation56 retains refcount1,
length2, capacity2 and units `[65,66,0]`; no free event occurs. The previous
allocation stays live in subsequent native snapshots. The probe's explicit
process cleanup happens only after all observations are recorded.

Evidence: `scripts/rtl-ustring-ownership-native-probe.mjs` compiles the
complete original function and its original dependencies under ASan/UBSan.
`apps/office/src/sal/rtl/native-ustring-ownership-cases.json` retains3336
complete observations as lossless deltas; its raw state SHA256 is
`665e3f8e7f0d1ccede35d17809b26694319812aaf695e1383ee8edb40d46c7a4`.
`ustring-ownership.test.ts` compares the entire allocation and handle state,
including the displaced allocation and source refcount, after every call.

Remaining uncertainty: a populated destination on this fast path may violate
an intended caller invariant. The broader consumer requirements and history
have not been established, so this is not a confirmed upstream defect report.
Decision: preserve the original branch and overwrite order. Do not insert a
release or normalize callers to hide the observation.

## CALC-033: Intern-table growth applies next-prime selection twice

Status: suspicious growth policy; initialized native table layout reproduced.

[Original hash-table implementation](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sal/rtl/hash.cxx)
resizes when entry count reaches integer `nSize/2`. Its intern caller passes
`getNextSize(nSize)` to resize; resize passes that request to table allocation,
which applies `getNextSize` again. Each selection uses the first prime strictly
greater than its argument. The initial request1024 allocates2039 slots.
Growth from2039 requests4093 but allocates8191, skipping the intermediate
table size. Native call2283 grows the table to8191 and inserts entry1020.

Evidence: task34's unchanged complete `hash.cxx` body and dependencies compile
under ASan/UBSan. Every physical occupied slot, table size and entry count is
captured before and after growth in `native-ustring-ownership-cases.json`;
the complete raw output SHA256 is
`665e3f8e7f0d1ccede35d17809b26694319812aaf695e1383ee8edb40d46c7a4`.
`ustring-ownership.test.ts` reconstructs and compares all3336 complete snapshots.

Remaining uncertainty: this may be an intentional capacity/growth policy;
the design history and expected memory/performance tradeoff are unknown.
Decision: retain both selections, threshold and resulting original layout.
Do not replace the result with a conventional single next-prime growth.

## CALC-034: SharedString self-move can retain freed data

Status: suspicious ownership condition; original full-header sanitizer
reproduction retained. No upstream defect report or repair is implied.

[Original move assignment](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/include/svl/sharedstring.hxx#L97)
releases both current fields, then assigns each result of
`std::exchange(r.field, nullptr)` back to the destination field. It has no
self guard. When source and destination are the same object, exchange temporarily
sets the field to null, then the assignment restores the old pointer.
If releasing the original field destroyed its last reference, that pointer
has already been freed. Copy assignment has an explicit self guard.

Reproducer: construct `OUString x` from one UTF16 unit, construct
`SharedString s(x)`, then clear x so s owns the last data reference.
Call `s = std::move(s)`, followed by `s.getLength()`.
Task202610101521-5TVQA9 compiles the full original headers/source with genuine
RTL lifetime dependencies. The probe's invalid selector2 emits the marker
`after-self-move-before-length`; ASan then reports heap-use-after-free
in the original SharedString::getLength. Full stderr stays in the ignored
native evidence directory. The portable fixture retains only the pre-UB
marker and diagnosed condition, explicitly `definedResult:false`.

Remaining uncertainty: self-move may be excluded by original caller invariants;
the broader consumers and design history have not been established.
Decision: preserve native release/exchange/assignment order and absence of
a self guard. No synthetic safe result, special-case nulling or ownership
repair is added. Safe static-data self-move remains in the complete defined
native corpus; invalid dynamic self-move has no portable post-UB expectation.

## CALC-035: Lithuanian conditional case mapping checks position beyond length

Status: suspicious source condition only; native service output has not been
reproduced. No confirmed defect or repair is implied.

[Original conditional case mapping](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/i18nutil/source/utility/casefolding.cxx#L85)
checks `langIs("lt") && pos > len && accent_above(str[pos+1])` for U+0049,
U+004A and U+012E. For a position inside a string (`0 <= pos < len`),
`pos > len` is false, so this branch cannot select the Lithuanian
accent-above mapping. For example, position0 in a two-unit input cannot
reach that mapping through this condition. This is a predicate observation,
not a captured case-conversion result.

Evidence: unchanged pinned `i18nutil/source/utility/casefolding.cxx`,
`getConditionalValue`, lines85–88, inspected while resolving SharedStringPool's
original CharClass dependency. The original UNO/i18npool/i18nutil/ICU service
has not yet been ported or exercised here. Full callers, mapping tables,
locale service and intended index semantics remain to be checked before
drawing a service-level conclusion.

Decision: preserve the exact source condition when porting this owner. Do not
change the comparison or replace the original locale service with JavaScript
casing. Record a native reproduction when the actual service is available.


## CALC-036: Case-mapping flag comments reverse the direction names

Status: source documentation inconsistency; no runtime defect or repair is implied.

The pinned include/i18nutil/casefolding.hxx declares LowerToUpper0x01 with the
comment "Upper to Lower mapping", and UpperToLower0x02 with "Lower to Upper
mapping". The names and numeric behavior agree with the switch in
i18nutil/source/utility/casefolding.cxx: LowerToUpper uses u_toupper, while
UpperToLower uses u_tolower. The two explanatory comments describe the opposite
direction and can mislead a port or review.

Evidence: unchanged full pinned header and getValue source, inspected in
task202610101731-H21CAK. The numeric mapping contracts are also used by task38
native fallback-reachability comparison. This observation does not certify
complete locale-aware casefolding output or its original UNO service.

Decision: retain original names, values and runtime behavior. Record the comment
inconsistency; do not invert flags or mappings to follow the comments.


## CALC-037: Generated Locale type initialization retains an upstream weak-memory TODO

Status: upstream-documented concurrency concern; no concurrent failure has been
reproduced and no repair is implied.

[The original plain-struct type emitter](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/codemaker/source/cppumaker/cpputype.cxx#L1991)
emits a static raw type-description pointer, an outer null check and a call to
`typelib_static_struct_type_init`. Its own TODO warns that on some weak-memory
platforms another thread can observe an invalid pointed-to value. The actual
Locale.hpp emitted by the pinned cppumaker retains this sequence and warning.

Evidence: full unchanged PlainStructType::dumpNormalGetCppuType source and ten
genuine headers generated in task202610101731-H21CAK. Native Locale value
constructor/copy/move observations do not exercise concurrent type lookup.
Original static_types.cxx also contains the inner static-initialization mutex;
its synchronization and the generated outer pointer read need to be considered
together before concluding there is a defect.

Decision: preserve the generated behavior and original type-registration
contracts. Do not invent an atomic repair or claim a reproduced concurrency
problem from this source TODO. Browser realm and worker boundaries remain
separate verification requirements.

## CALC-038: Standalone internal NotValue mode reads beyond case extras

Status: native undefined behavior reproduced with an initialized caller;
reachability from ordinary case-operation consumers remains unverified.

[Original `casefolding::getValue`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/i18nutil/source/utility/casefolding.cxx#L122)
tries up to `MaxCaseMappingExtras` (three) entries from a table-defined offset.
The complete original extras table has 352 entries. U+1E9E selects value-table
address 1694, type 234 and extras offset 350. Its final two entries have types
42 and 64; neither intersects the internal `MappingType::NotValue` bit 128.
The loop consequently reaches extras index 352 before its RuntimeException
fallback, although this index is outside the array.

Initialized example: `sal_Unicode input[2] = {0x1e9e, 0}`, position 0, length 1,
empty genuine generated Locale, and standalone NotValue as the mapping mode.
The instrumented original body reports `index 352 out of bounds for type
'const Mapping[352]'` and terminates with SIGABRT. All 67 genuine SAL and two
CPPU dependency units, the unchanged case-mapping/ICU bodies, and the generated
Locale/UNO header code are instrumented with ASan/UBSan. Native platform
frameworks remain outside instrumentation.

Evidence: [the full case-value probe](../../scripts/casefolding-native-probe.mjs),
its isolated `internal-bit-ub` caller, and ignored complete native diagnostic
`output/playwright/casefolding-native/internal-bit-ub.stderr`. NotValue describes
internal table indirection; this synthetic caller is not evidence that an
ordinary lower/upper/title/folding consumer passes it as a standalone mode.

Decision: retain the original loop and table. Record this diagnostic separately
from the defined Unicode observations, assign no portable expected value to
the undefined native read, and do not add a table-bound repair or normalize
mapping flags. Consumer reachability and intended mode constraints require
separate review.

## CALC-039: Type-reference name equality ignores equal-length suffixes after zero

Status: suspicious caller-domain condition; original native const predicate
reproduced with ASan/UBSan-identical output.

[Original `typelib_typedescriptionreference_equals`](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L2226)
first checks reference identity, then type class and logical name length. Its
last comparison uses `rtl_ustr_compare`, which stops at the first zero unit.

Example: two distinct, fully initialized public C reference records have the
same type class and real owned names `[65,0,66]` and `[65,0,67]`. Both names have
logical length3. Original reference equality returns true although the final
logical units differ. Different logical lengths still return false; different
type classes still return false. No name/reference acquire or release occurs.

Evidence: [the full native type primitive caller](../../scripts/uno-type-primitives-native-probe.mjs),
all123904 initialized class/name combinations in committed
`native-type-primitives-cases.json`, and
[portable reference comparison replay](../../apps/office/src/cppu/source/typelib/typelib.test.ts).
The caller compiles genuine full SAL/CPPU owners and constructs original C
header records only for const comparison. It supplies no type registry or
allocation replacement.

These embedded-zero names are synthetic predicate inputs. Reachability through
ordinary valid UNO type registration/naming consumers is unproven; this is
not a demonstrated defect of valid registered type names.

Decision: preserve the original terminated comparison and length guard. Do not
replace it with known-length comparison, normalize names, or silently repair
the upstream function.

## CALC-040: Conflicting enum completion default does not replace the existing default

Status: synthetic conflicting-provider condition reproduced with normal and
ASan/UBSan-identical output; ordinary consumer reachability remains unverified.

[Original typelib registration](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L1443)
completes an already initialized incomplete enum by swapping its value count,
name array and value array. It retains the existing nDefaultEnumValue. A raw
uninitialized reference takes the separate whole-specific-record transfer path.

Initialized caller example: an incomplete registered enum has default0 and no
values. A new complete description with the same name/class supplies default42
and values42/51. Registration returns the existing allocation, now with both
values and names, but its default remains0. The complete native lifecycle trace
retains every field/count/identity observation; portable replay matches it.

Evidence: [the genuine original registry caller](../../scripts/uno-registry-native-driver.mjs),
the registry stream in native-type-primitives-cases.json, and
[complete portable ownership replay](../../apps/office/src/cppu/source/typelib/registry.test.ts).
[Original Test::testEnum](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/qa/typelib.cxx#L38)
expects the initial default0 to remain0 for a consistent provider. Preserving
known static metadata may therefore be intentional; this conflicting caller
is not proof of a defect in valid ordinary UNO enum completion.

Decision: retain the original selected-field swaps, including the unchanged
existing default. Do not copy the incoming default, normalize enum values or
claim an ordinary consumer failure from this witness.

## CALC-041: Derived-member lookup may retain an additional base description reference

Status: the extra base acquisition is reproduced through complete original
lookup with initialized synthetic members/interfaces. Ordinary producer lifecycle,
reachability and an actual leak remain unverified; no consumer defect is claimed.

[Original getByName](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L1943)
looks up the base reference, acquires its description through
typelib_typedescriptionreference_getDescription, and passes both to
createDerivedInterfaceMemberDescription. Its failed-construction path releases
the description, interface and base reference. Its successful path does not
explicitly release the separately acquired base description.

[Original internal construction](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L1745)
borrows the base while copying values and acquires copied type/name owners. It
stores the transferred interface and base reference, with no separate base
description pointer. The method/attribute destructor releases those stored
owners. For these weak member references, reference release does not itself
release pType; the apparent extra description acquisition merits review.

Evidence: the original private-constructor corpus remains independently scoped.
The full unchanged getByName path is now executed by the derivedrefs mode in
scripts/uno-lookup-native-probe.mjs: initialized method/attribute descriptions
and their actual weak references show the additional base-description count
retained on each successful derived lookup, while failed construction balances
its acquired base/interface/reference owners. Complete normal/ASan/UBSan output
and portable replay agree. This confirms the acquisition on these initialized
synthetic inputs, not an ordinary producer leak or long-term shutdown behavior.

Decision: preserve original operations. No extra base release, changed weak
reference semantics or lookup repair is added. Full ordinary service/cache/shutdown
reachability still requires separate consumer evidence.

## CALC-042: Sequence-name lookup does not check the second prefix character

Status: reproduced with an initialized synthetic name through complete unchanged
native getByName/SAL/CPPU owners; ordinary valid-consumer reachability remains
unverified. No valid-consumer defect is demonstrated.

[Original getByName](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L1919)
enters sequence lookup when the name has more than two UTF16 units and its first
unit is `[`. It uses name.copy(2) without checking that the second unit is `]`.
The actual native lookup accepts `[xlong`, preserves that entire original type
name and creates a sequence whose element reference resolves to long. Normal
and fully instrumented ASan/UBSan dependency builds produce identical complete
lookup streams; the portable replay preserves the same routing/counts.

Evidence: scripts/uno-lookup-native-probe.mjs lookup mode and
apps/office/src/cppu/source/typelib/native-lookup-cases.json retain the complete
source hashes, native stream/digest and input, with adjacent original portable
lookup replay. This extends the initial source-only suspicion; it does not prove
that ordinary producers violate an assumed canonical-name precondition.

The implementation keeps the original predicate and two-unit skip. No prefix
validation, canonicalization, normalization or upstream repair is added.

## CALC-043: Failed interface-member factories retain acquired descriptions

Status: reproduced with initialized synthetic wrong-kind and incomplete-interface
inputs through full unchanged native SAL/CPPU factories. Ordinary producer
reachability, expected naming/type preconditions and an actual consumer leak
remain unverified; no ordinary-consumer defect is claimed.

[Original method factory](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L1032)
and
[original extended attribute factory](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L1120)
first acquire the interface description through getByName. If that description
has another type class, or list-only complete returns false, they return without
releasing that acquired description. The local OUString is destroyed on return;
the raw description pointer has no RAII owner. Successful construction transfers
the acquired interface into the member description, whose destructor releases
it. Missing lookups acquire no description.

Evidence: scripts/uno-member-factories-native-probe.mjs failure mode executes both
original factories with an initialized registered enum and an initialized
registered incomplete interface. Each corresponding early return retains one
additional description count. Prior owned output is released before lookup;
other missing/bad-name branches preserve expected acquired counts. Complete
normal/ASan/UBSan failure streams match (728 bytes), and the portable public
factory replay matches every field and count. Native setup uses the genuine
no-base interface factory; portable caller initialization isolates the member
factory behavior and does not verify the still-unported interface constructor.

Decision: preserve original operations and return ordering. No extra description
release, exception, name validation or completion repair is added. Full valid
producer/service/shutdown reachability still needs separate consumer evidence.

## CALC-044: Integral format capacity macros omit space for binary negative minima

- Source: pinned `include/rtl/string.h` defines `RTL_STR_MAX_VALUEOFINT32`33 and `RTL_STR_MAX_VALUEOFINT64`65; `include/rtl/ustring.h` aliases these values and recommends them for a buffer holding both the result and terminating NUL. Actual `sal/rtl/strtmpl.hxx::valueOfInt` writes a minus sign, all magnitude digits and then zero.
- Observation: the complete original native C formatting stream observes signed32 minimum in radix2 with length33 and signed64 minimum with length65, excluding the terminator. They require34 and66 units respectively. Normal and ASan/UBSan streams agree using independently sufficient96-unit caller buffers; full untouched sentinels and terminator are retained. Unsigned64 requires65 units and fits its original macro.
- Suspicion: the documented signed macro recommendation is one unit short for these binary minima. `StringNumber` uses the original macro-sized member buffer; its physical layout and consumer impact are not established by this C caller. No out-of-bounds or post-undefined-behavior output is claimed from these sufficient-buffer observations.
- Evidence: `scripts/rtl-integer-format-native-probe.mjs`; `sal/rtl/native-integer-format-cases.json`; complete adjacent portable replay in `integer-format.test.ts`. Full unchanged346-source native dependency closure and complete48492536-byte stream are retained. The macros and result lengths are observed together.
- Port decision: retain original33/65/65 constants and integral result/terminator behavior. Do not enlarge macros, truncate the negative minimum or silently certify insufficient buffers. Actual ordinary consumers and separate `OUString::number`/concat owners remain unverified.

## CALC-045: Failed interface factory retains its allocation and acquired bases

Status: reproduced with deliberately unavailable bases through the complete
unchanged native SAL/CPPU interface factory. Ordinary producer reachability,
expected interface preconditions and an actual consumer leak remain unverified.

[Original multiple-inheritance interface factory](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/cppu/source/typelib/typelib.cxx#L903)
releases old output, allocates an empty interface and acquires its name before
resolving and completing direct bases. A null description or failed list-only
completion returns without releasing the new interface or the bases already
acquired; the output remains null. The raw local interface pointer has no RAII
owner, and its canonical weak prefix has not yet been assigned.

Evidence: `scripts/uno-interface-factories-native-probe.mjs` failure mode uses
both a real weak member reference without a provider and an empty base produced
by the original interface factory itself. In each case, the new interface name
count changes from1 to2 and remains2 after caller base release. For the existing
empty base, its description count changes from1 to2 and remains1 after caller
release; its owned name also remains acquired. Missing descriptions acquire no
base. Prior output and its members are released first. Complete normal and
ASan/UBSan failure streams agree (272 bytes); the portable actual public C
factory replay compares every initialized field and count. Leak detection is
disabled for retained original registries/failures, so no leak-detector verdict
or ordinary-consumer failure is claimed.

Decision: preserve allocation, acquisition and return ordering. Add no extra
release, exception, completion repair or naming validation. Valid service
producers and native shutdown behavior need separate consumer evidence.

## CALC-046: Failed ASCII allocation becomes a null-data OUString

Status: reproduced through the original source-provided replaceable allocator
pointer. Ordinary OS OOM, consumer reachability and destruction of such a value
remain unverified; the null-data value is intentionally retained without calling
its destructor.

Pinned `sal/rtl/ustring.cxx::rtl_uString_newFromAscii` releases prior owned data
before allocation and returns with a null output if the allocator returns null.
`include/rtl/ustring.hxx::OUString::createFromAscii(const char*)` then constructs
an OUString from that pointer with SAL_NO_ACQUIRE. That constructor simply stores
the pointer and performs no validation or allocation-failure exception.

Evidence: `scripts/rtl-ascii-create-native-probe.mjs` failure mode sets the
original `rtl_allocateString` function pointer to a caller allocator returning
null. Full unchanged dependencies retain the null C result and the null-data
C++ value. Complete normal and ASan/UBSan failure observations agree (180 bytes),
including original release/allocation/free ordering. The native null-data value
is heap-constructed with copy elision and deliberately retained; no post-invalid
consumer, null destructor, sanitizer failure or ordinary OS OOM is claimed.

Decision: preserve null pointer transfer and the original ordering. Add no
invented empty-string fallback, std::bad_alloc translation or allocation repair.

## CALC-047: Static initialized-name lookup retains an uninitialized acquisition

Status: reproduced with a deliberately uninitialized canonical reference through
full unchanged native SAL/CPPU owners. Ordinary producer reachability, expected
static-initializer preconditions and an actual consumer leak remain unverified.

Pinned `cppu/source/typelib/static_types.cxx::igetTypeByName` acquires a reference
through `typelib_typedescriptionreference_getByName`. It returns that reference
only when both its description and canonical weak prefix are initialized. On the
other path it returns null without releasing the acquired reference. The caller
then constructs/registers a new description and receives the canonical reference,
while the earlier acquisition remains counted. No RAII owner releases the raw
local reference.

Evidence: `scripts/uno-static-types-native-probe.mjs` uninitialized mode first calls
the actual static type initializer for an enum name and then the actual static
enum initializer for the same name. Complete normal and ASan/UBSan streams agree
(772 bytes), including the retained acquisition, canonical transfer, static/live
counts and every initialized owned-name/description field. The adjacent public
portable replay matches the full captured stream. Leak detection is disabled for
original retained registry/static owners; no leak-detector verdict is claimed.

Decision: retain the original acquisition and registration ordering. Add no extra
release, lookup repair, synthesized exception or normalization. Valid ordinary
service producers and native shutdown behavior require separate consumer evidence.

## CALC-048: Type compatibility permits same-width signed/unsigned transitions

Status: reproduced as type-predicate/table behavior through complete unchanged
native SAL/CPPU owners. Actual value conversion, bit preservation, range checks,
ordinary consumer effects and upstream intent remain unverified.

Pinned `include/typelib/typedescription.h` describes isAssignableFrom as widening
conversion without data loss. Actual `cppu/source/typelib/typelib.cxx` defines
`s_aAssignableFromTab` with mutual signed/unsigned compatibility for short, long
and hyper widths. The public reference predicate returns true for each direction
between the actual corresponding original basic type references. A type-only
predicate checks no source value or range. This appears broader than the header's
widening/no-data-loss wording; it does not prove that the downstream converter
loses information or that the table is erroneous.

Evidence: `scripts/uno-assignability-native-probe.mjs` matrix mode observes all121
entries of the actual native constant and all1681 prepared reference pairs,
including these six directions. Complete normal and ASan/UBSan streams agree
(606448 bytes). The portable replay compares both the full table and actual public
predicate/description-wrapper outputs, with initialized owned names/counts and no
handwritten native type factory or expected numeric algorithm.

Decision: preserve the original table and predicate. Add no unsigned range gate,
value check, conversion repair or adjusted compatibility result. Actual original
value conversion and valid consumer evidence require a separate observation.


## CALC-049: Indexed width lookup retains a duplicate row before checking its flag

Status: reproduced through unchanged original lookup classes and width getters.
Upstream intent and complete transliteration service effects remain unverified.

Pinned `i18nutil/source/utility/widthfolding_data.h` contains two half2full rows
for U+0022: U+FF02 with flag1 and U+201D with flag2; U+0027 similarly selects
U+FF07 or U+2019. Original `oneToOneMappingWithFlag::makeIndex` stores the last
row for each key without considering the owner's flag. Indexed `find` checks
only that stored row's flag. The normal half2full getter therefore preserves
U+0022/U+0027, while the JIS getter returns U+201D/U+2019. The earlier normal
rows remain in the original table but do not participate in indexed selection.

Evidence: `scripts/casefolding-iterator-native-probe.mjs` tables mode captures
all original tables, six getters and every BMP key; lookup mode also captures
binary and indexed selection for both complete tables and eleven masks.
Normal and ASan/UBSan streams match (3420032 and 27525324 bytes). Portable replay
compares every captured result and actual borrowed row mutation/identity.

Decision: preserve table order, duplicates, index assignment and flag checking.
Do not prefilter rows, choose an earlier matching row or repair quote conversion.

## CALC-050: Case iterator resets a pending expansion at the logical input end

Status: reproduced through unchanged original getNextChar and initialized caller
histories. Complete original consumer QA and upstream intent remain unverified.

Pinned `i18nutil/source/utility/casefolding.cxx` checks idx>=len and resets the
MappingElement before testing pending map entries. With FullFolding and
IGNORE_CASE, terminal U+00DF yields one U+0073 followed by zero, although the
first Mapping has nmap2/current1. Terminal U+FB03 likewise yields only its first
U+0066 from a three-unit expansion. Adding U+0041 after either character allows
the pending expansion to drain before the final character is folded.
Original `i18npool/source/transliteration/transliteration_caseignore.cxx` has
NOT_END_OF_STR checks including current<nmap, so its caller can request those
pending units; this is source inspection, not an executed service verdict.

Evidence: `scripts/casefolding-iterator-native-probe.mjs` histories mode captures
all14 result/state/error/identity fields per call, including these four inputs.
Its complete 10787896-byte normal and ASan/UBSan streams agree. Portable replay
matches every observation. Native uninitialized map cells after reset are masked
and are not claimed to have zero defaults.

Decision: preserve early end checking, reset ordering and returned units. Add no
pending-tail drain or adjusted logical length.

## CALC-051: Boolean scalar copy normalizes bytes that sequence copy preserves

Status: reproduced through unchanged original CPPu/SAL owners with initialized
unsigned-byte inputs. Ordinary producer reachability, consumer effects and
upstream intent remain unverified.

Pinned `include/sal/types.h` defines sal_Bool as unsigned char. The BOOLEAN
branches of `cppu/source/uno/copy.hxx` explicitly apply bool(source) when copying
a scalar into data or Any. Inputs 2 and 255 become 1. Original
`cppu/source/uno/sequence.cxx::icopyConstructFromElements` instead uses memcpy
for BOOLEAN elements and retains 2 and 255 across its copied sequence histories.
These paths therefore preserve different representations for initialized nonzero
unsigned-byte values. This bounded difference does not establish an application
bug or that supported ordinary boolean producers emit such values.

Evidence: `scripts/uno-copy-native-probe.mjs` and its existing complete portable
replay retain scalar normalization. `scripts/uno-sequence-native-probe.mjs`
lifecycle mode executes the complete unchanged original sequence/data/any units
and genuine dependencies, including both values across construction, COW, resize
and assignment histories. Complete normal and ASan/UBSan streams match
(2089840 lifecycle bytes); the portable replay matches every captured byte.
Shared observers keep their default strict scalar boolean contract and opt into
unsigned-byte observations only for the original sequence corpus.

Decision: preserve both original paths. Add no sequence normalization or scalar
raw-byte preservation. Do not infer binary ABI or full downstream behavior parity.

## CALC-052: Signed scalar comparison reinterprets an unsigned-hyper source

Status: reproduced through complete unchanged original numeric equality and
initialized supported scalar types. Ordinary consumer effects and upstream intent
remain unverified.

Pinned `cppu/source/uno/eq.hxx::_equalData` reads an UNSIGNED_HYPER source
as sal_Int64 in the BYTE, SHORT, LONG and HYPER destination branches. Those
branches then call std::cmp_equal with that signed value. For example, BYTE -1
compared to UNSIGNED_HYPER 18446744073709551615 returns true. Reversing those
operands reaches the UNSIGNED_HYPER destination branch, which reads the unsigned
value correctly, and returns false. The equality result is therefore asymmetric
for this initialized pair. This is a bounded source comparison observation; it
does not establish that an ordinary Calc producer relies on the result or that
the cast is unintended.

Evidence: `scripts/uno-equality-native-probe.mjs` numeric mode records all declared
operand labels, typed value bits and original internal/reference/full-description
comparison results. Complete normal and ASan/UBSan streams match (2112864 bytes).
Both directions above are present and all three APIs agree per direction. The
portable replay matches the entire stream and retains the explicit signed reads.
Original out-of-range floating-to-unsigned casts are excluded from this corpus
and do not participate in this observation.

Decision: preserve the source destination/source switches and signed reads.
Add no mathematical equality repair, symmetric dispatch or numeric coercion gate.

## CALC-053: Interface assignment takes a base member address through null

Status: reproduced in complete unchanged original assignment with real registered
interface types. Normal build observations are bounded; native undefined behavior
and ordinary application reachability remain unverified.

Pinned `cppu/source/uno/assign.hxx::_assignData` walks a supplied interface
description's first-base chain using `&pBaseTypeDescription->aBase`. When a
nonmatching chain reaches the root interface, its base is null. The original
expression takes the common-prefix member address through that null pointer.
In the tested normal LP64 build, the resulting pointer becomes null and assignment
continues to queryInterface. UBSan rejects this expression at assign.hxx422 with
"member access within null pointer"; the process aborts under the existing halt
configuration. The types come from the real original interface factory; no fake
provider or substitute type descriptor participates.

Evidence: `scripts/uno-assignment-native-probe.mjs` separates `interface-chain`
from the five defined modes. Its normal capture is 24896 bytes; its sanitized
capture terminates with SIGABRT and the exact original null-member diagnostic.
The other five modes have identical complete normal/ASan/UBSan streams. This
observes a source expression and a compiler configuration, without claiming
stable native undefined behavior or a Calc consumer bug.

Decision: preserve the original normal control flow using the existing common
record identity. Add no rejection or alternate interface conversion. Record the
sanitizer result separately; do not label this path defined or sanitizer parity.

## CALC-054: Flattened Any address alias bypasses assignment type compatibility

Status: reproduced with original Any construction and initialized caller addresses.
Supported ordinary producer reachability and upstream intent remain unverified.

Pinned `cppu/source/uno/assign.hxx::_assignData` checks type equality when the
initial destination and source addresses are identical. After flattening a source
Any, it instead returns true immediately if the destination address matches the
flattened data address. It does not repeat the type check. In the bounded caller,
an original CHAR Any holds 0xd800 and the destination names SHORT while pointing
to that Any's actual data. Assignment returns true without a value write; ordinary
CHAR-to-SHORT assignment otherwise returns false. Only the actual initialized
CHAR value is observed, with no reinterpretation claim for a SHORT object.

Evidence: the native assignment `diagnostics` mode includes this real constructor
and alias shortcut. Complete normal/ASan/UBSan streams match (180 bytes), including
original result, Any type/name/count and CHAR observations. Unsupported initialized
compound metadata in the same diagnostic mode certifies no ordinary producer.

Decision: retain the flattened address shortcut and its lack of a second type
check. Add no compatibility repair or extra value conversion.

## CALC-055: Any move construction leaves a non-null moved-from VOID address

Status: reproduced and explicitly documented as intentional in upstream. This
looks like a dangling pointer, but no incorrect ordinary consumer result is proven.

Pinned `include/com/sun/star/uno/Any.hxx::Any(Any&&)` first constructs an empty
Any, swaps pType/pData/pReserved, then repairs only the destination's inline
reserved-data address. The moved-from object becomes VOID while its pData points
to the new Any's original empty-data address. That address can later dangle.
Upstream explicitly says only non-nullness is relevant: assignment treats a null
source as a request for default construction. Native VOID operations do not read
a value through this pointer. Move assignment has different behavior: it swaps
both existing values and repairs both inline aliases.

Evidence: `scripts/uno-any-ownership-native-probe.mjs` histories mode records all
initialized supported type pairs, move/copy/clear/setValue operations, actual
borrowed Type/name/description/ref/value fields and ordered virtual callbacks.
The complete 5871200-byte normal/ASan/UBSan histories agree. It directly observes
the moved-from VOID type and pData equal to the new Any's empty address, remaining
non-null. Empty/moved VOID reserved contents and dangling-pointer dereferences are
not observed or certified; physical/native uninitialized byte semantics remain
unverified.

Decision: preserve both original move variants and the moved-from non-null
address. Add no source reset, null normalization or dangling-pointer dereference.


## CALC-056: Distinct interface pointers can compare equal after invalid root replies

Status: reproduced only with diagnostic callers that violate the XInterface root
query contract. No incorrect result from a valid UNO producer is established.

Pinned `include/com/sun/star/uno/Reference.hxx::BaseReference::operator ==` first
checks raw pointer identity, then compares the pointers returned by two root
XInterface queries. It catches RuntimeException but does not reject a null query
result. Two distinct diagnostic callers returning VOID, STRING or a null interface
therefore yield two null roots and can compare equal. The original root query
contract requires the proper canonical interface identity; these replies violate
that producer requirement. This is a noteworthy defensive behavior, not a proven
upstream defect for ordinary valid interfaces.

Evidence: complete `identity` capture in
`scripts/uno-reference-query-native-probe.mjs`, including ordered actual virtual
callbacks, both queried owners, all initialized type/name/ref/count fields and
exception destruction. The complete 5189724-byte normal/ASan/UBSan streams match,
and the portable replay matches every byte. No null dereference or uninitialized
reserved contents are observed.

Decision: preserve original comparison and exception selection. Add no extra
null-result rejection or substitute identity provider.

## CALC-057: queryInterface omits arities15 and16 between14 and17

Status: reproduced compile-time contract gap; no incorrect runtime result or
valid consumer failure is established.

Pinned `include/cppuhelper/queryinterface.hxx` declares ordered template overloads
for1..14 and17..19 interface pointers. The source jumps directly from14 to17,
with no15/16 declarations. Both ordinary calls fail overload resolution. This
may be intentional legacy coverage rather than an implementation defect; the
absence alone does not prove a bug. Existing overloads still compare declared
static types in order and return the first acquired interface Any, including
a matching typed NULL.

Evidence: Task50 first genuine caller compilation against the complete unchanged
header fails with “no matching function for call to queryInterface” beginning
with15 pointers. Compiler notes show14 requires15 total arguments (including
rType), while17 requires18. Full failed compiler diagnostics are retained in
`output/playwright/task50-checks/native-write.log` and the native build manifest.
Dedicated repeatable compile-only15/16 witnesses in the final native probe
both exit1 with complete original diagnostics and source/diagnostic hashes.
Final --write/--check reproduces them; no rejected body is executed.

Decision: preserve the actual1..14/17..19 family and restrict the erased declared
argument-list arities accordingly. Add no missing overload or runtime fallback.


## CALC-058: internal WeakReference<XWeak> duplicates assignment signatures

Status: reproduced original compiler rejection; no valid runtime consumer failure
is established.

Pinned `include/cppuhelper/weakref.hxx` declares both a typed
`operator=(Reference<interface_type> const&)` and a `LIBO_INTERNAL_ONLY` overload
for `Reference<XWeak> const&`. Instantiating `WeakReference<XWeak>` in this
configuration gives the same signature twice and the original compiler rejects
the class. The public helper's separate XWeak constructor/assignment overloads
remain valid; other typed wrappers are usable. This may be an intentionally
unsupported specialization rather than an upstream defect.

Evidence: Task53 complete unchanged original `weak.cxx` builds successfully,
but the first genuine full caller fails when instantiating this specialization.
Original diagnostic is “multiple overloads of 'operator=' instantiate to the
same signature”. Complete failed compiler diagnostics and source/configuration
hashes remain in `output/playwright/task53-checks/native-write-first.log` and
`native-first-failed-manifest.json`. An isolated genuine syntax-only compiler witness now reproduces exit1 with complete source, argv, diagnostics and header hash in the native fixture/probe. No rejected specialization body executes.

Decision: preserve the restriction at the erased compiler specialization binding.
Retain the usable XWeak helper overloads and valid XInterface/XAdapter wrappers.
Do not invent a missing overload, discard an original declaration or change the
source/configuration to make the rejected class run.

## CALC-059: clear retains the helper pointer after disposal throws

Status: source-inspected suspicious failure state; allocator leakage and a valid
ordinary consumer failure have not been independently established.

Pinned `cppuhelper/source/weak.cxx::WeakReferenceHelper::clear` disposes its listener,
releases it and resets `m_pImpl` inside one try block. If listener disposal throws
RuntimeException, the catch only diagnoses it; release/reset are not reached.
The listener already cleared its adapter member before calling `removeReference`,
so `get()` can return an empty reference while the helper still owns its listener.
A later successful clear releases it. Nonempty assignment calls clear and then
replaces `m_pImpl`, which appears capable of losing the retained pointer if that
clear fails. This is a failure-state ownership concern, not a proven allocation
leak or general invalidity of the normal API.

Evidence: complete pinned `OWeakRefListener::dispose`,
`WeakReferenceHelper::clear` and both hard-reference assignment bodies. Task53's
whole original `errors` stream includes a concrete adapter throwing RuntimeException
from removal and a subsequent clear; the portable stream preserves the original
callback/state/ownership observations. The pointer-overwrite allocation concern
above is an inference from source order, not a separate native leak certificate.

Decision: preserve the exact catch boundary, pointer publication and assignment
order. Add no unconditional reset, retry or cleanup rule to repair this concern.

## CALC-060: normal generated enum getter rejects internal scoped enums

Status: confirmed original compiler restriction for a configuration combination;
not an established defect in the upstream library build.

Original `codemaker/source/cppumaker/cpputype.cxx::EnumType::dumpNormalGetCppuType`
passes its first generated enum constant directly to the `sal_Int32` default-value
parameter of `typelib_static_enum_type_init`. With `LIBO_INTERNAL_ONLY`, the
original generated declaration is an enum class, so that implicit conversion is
rejected. A genuine default-mode cppumaker InteractionClassification header and
an unchanged syntax-only caller reproduce the error. No rejected body executes.

Evidence: task55 full failure at both InteractionClassification and IOErrorCode
in `native-write-semantic-idl.log`; failed manifest retains complete original and
generated hashes. The isolated original witness in
`output/playwright/task55-checks/enum-normal/manifest.json` retains the complete
caller, real generation/compiler argv, exit1, full diagnostics and both generated
header hashes. Its complete headers are retained in the adjacent generated folder.
Original `EnumType::dumpComprehensiveGetCppuType` emits an explicit integer cast.

Decision: preserve original generated behavior. Actual `cppuhelper/Library_cppuhelper.mk`
and the selected bridge use internal comprehensive API; task55 uses original
cppumaker `-C` accordingly. Do not patch the normal getter, remove scoped enums
or infer that the supported comprehensive library configuration is broken.

## CALC-061: descriptor type name treats embedded NUL differently by delimiter branch

Status: confirmed original branch-dependent string boundary; not an established
defect for supported/loadable environment names.

In cppu/source/uno/EnvDcp.cxx, uno_EnvDcp_getTypeName searches for the first colon
over the descriptor's explicit length. With a colon, it constructs that bounded
prefix. Without a colon, it calls rtl_uString_newFromStr on terminated input.
A real OUString can retain embedded NUL, so UTF16 units [103,0,99] produce a
one-unit type name [103]; [103,0,99,58,112] produce the three-unit prefix
[103,0,99]. Whether such names denote a supported environment is not certified.
The purpose path retains its leading colon and entire explicit-length suffix.

Evidence: task57 genuine --write/--check builds the complete original descriptor
source/header and every dependency owner normal-ASan/UBSan. Whole functions24684,
aliases16572 and wrappers11944-byte observations match the portable shared
owners. output/playwright/task57-checks/decoded-functions.json consumes both
complete original C streams, preserving every initialized string/refcount/
identity observation. Input indices8/9 reproduce the branch difference.

Decision: preserve the original bounded-versus-terminated calls and all output
ownership. Do not normalize with a single native JS split/slice rule, discard
NUL units uniformly, add descriptor validation or repair upstream behavior.

## CALC-062: ObjectEntry type lookup ignores secondary interface bases

Status: confirmed original lookup difference; full environment consumers and a user-visible defect are unverified.

At pinned9bc445578031fecf56086729d8e4940c77e14d65, cppu/source/uno/lbenv.cxx ObjectEntry::find walks only pBaseTypeDescription. cppu/source/typelib/typelib.cxx initializes this compatibility field from ppBaseTypes[0]. A genuine interface entry.Child deriving from entry.Multi(entry.A, entry.B) is assignable to entry.B according to the original typelib_typedescriptionreference_isAssignableFrom, but an ObjectEntry storing only entry.Child returns null for entry.B. Adding a separate entry.B record makes the lookup succeed. Root XInterface returns the first record directly. Distinct actual descriptors named entry.A still match through td_equals.

Evidence: scripts/uno-object-entry-native-probe.mjs builds all101 original desktop dependencies and includes the whole unchanged lbenv.cxx in a pure caller; normal-ASan/UBSan find836-byte streams match all initialized portable observations in lbenv.test.ts. output/playwright/task60-checks/decoded-find-prefix.json records the exact initial query rows: entry.B misses while assignability is true. The full stream remains in native-object-entry-cases.json and normal/asan caller.find outputs. This is a direct internal lookup experiment, not a complete environment or consumer QA port.

Decision: preserve the primary-base chain and first-record root shortcut. Do not replace it with a traversal of every ppBaseTypes entry or a JS inheritance shortcut.

## CALC-063: mdds block swap copies two values even when moves are available

Status: confirmed original copy-based swap; not an established defect. Copy-only ValueT requirements may explain the choice.

Pinned mdds3.2.1 types.hpp element_block::swap_values declares ValueT v1=*it1, v2=*it2, then copy-assigns both references. An instrumented movable noexcept ValueT therefore has two copy constructions, two copy assignments and two temporary destructions for each pair, including the same reference. Direct std::iter_swap over the same real storage uses one move temporary and two move assignments. This may create additional transient string references, but no complete Calc consumer defect or performance regression is demonstrated.

Evidence: task65 scripts/mdds-object-value-native-probe.mjs includes whole unchanged verified original headers and captures full normal-only owned streams in native-object-value-cases.json. swap_d/swap_f/swap_self retain the two copies; reverse_d/reverse_f witness the separate std::iter_swap path. Actual SharedString/CellTextAttr full source owners are also compiled unchanged.

Decision: retain the original two-copy block algorithm. Do not replace it with std::swap, pointer/reference exchange or a JS destructuring swap for owned values. The selected native iterator swap remains a separate language binding.

## CALC-064: range write skips overwrite_values for a different partial last block

Status: confirmed source asymmetry; a managed-pointee or Calc consumer defect is not established.

Pinned mdds3.2.1 soa/main_def.inl set_cells_to_multi_blocks_block1_non_empty extends a first block of the incoming category. If the range ends inside a nonempty last block of a different category, it calls block_funcs::erase for that last block without a preceding overwrite_values. The corresponding set_cells_to_multi_blocks_block1_non_equal path calls overwrite_values before erase. This is suspicious for block categories whose overwrite operation owns separate pointee cleanup. Actual Calc pointee registrations and supported consumer reachability are still unported, so no leak or user-visible defect is claimed.

Evidence: task70 scripts/mdds-container-range-native-probe.mjs includes the complete unchanged original SoA/types/macros headers and compares whole normal-only scalar23968-case and owned-value streams. These streams cover the asymmetric category transition and retain its original special-member/event behavior; owned unmanaged values do not prove managed-pointee cleanup. No sanitizer or memory-safety conclusion is inferred.

Decision: preserve the exact original erase call and ordering. Do not insert overwrite_values or normalize the two algorithms. Revisit this suspicion when actual managed Calc cell owners and their consumers are connected.

## CALC-065: failed prefix replacement retains shortened metadata and old payload

Status: confirmed controlled original trait-failure outcome; ordinary Calc failure handling and its recovery behavior are unverified.

Pinned mdds3.2.1 soa/main_def.inl set_cells_to_single_block first shortens the current block metadata when replacing its upper part, then creates and fills a replacement block for the lower values. A creation failure or throwing assign_values_from_block propagates without restoring the original metadata. For a three-row double block and a one-row uint16 prefix, the retained container has logical size3, metadata size2 and old element payload size3. This is suspicious for callers that continue using the container after an exception; no guarantee of such continued use or full Calc consumer defect is established.

Evidence: task70 native-container-range-cases.json scalar stream includes two controlled caller-only trait failures against complete unchanged original headers. The null creation throws the original logic_error text; assignment failure invokes the original unique_ptr deleter on the empty new block before propagation. Both complete retained-state/clear streams match the portable owner. These are explicit fault-injection witnesses, not naturally occurring allocation failures, sanitizer results or a certification of generic exception safety.

Decision: preserve the original metadata-before-allocation order, temporary cleanup and retained partial state. Do not add rollback or normalize the block after failure.

## CALC-066: opcode diagnostic numeric fallback is unreachable

Status: confirmed original unreachable tail; no Calc consumer defect is established.

At pinned9bc445578031fecf56086729d8e4940c77e14d65, include/formula/opcode.hxx OpCodeEnumToString returns a name in every explicit switch case. Its default asserts(false) and returns "???". The following ostringstream conversion of the numeric opcode can therefore never run, including in release builds where assert is disabled. This looks like a leftover fallback; the header explicitly labels the helper as debug-only with unstable output, so this is not a demonstrated spreadsheet defect.

Evidence: task74 scripts/formula-opcode-native-probe.mjs compiles the whole unchanged original header normally with NDEBUG and compares all65536UInt16 diagnostics. Unknown code1 returns "???"; original range-end sentinel values36/49/67/72/84/180/521 also return "???". A separate ordinary debug caller without NDEBUG confirms the original assertion and SIGABRT for code1. No sanitizer or memory-safety inference is involved.

Decision: preserve the actual release switch output. Do not replace "???" with the unreachable numeric conversion or manufacture names for range sentinels. Native debug process termination is recorded as a separate profile; the browser owner claims release behavior only.

## CALC-067: early parameter-count return hides some string-op byte fields

Status: confirmed original control-flow asymmetry; no user-visible Calc defect is established.

At pinned9bc445578031fecf56086729d8e4940c77e14d65, FormulaToken::GetParamCount first returns zero for special opcodes below ocStopDiv unless they belong to its explicit exception list. The later string-token branch nevertheless checks ocBad, ocStringXML, ocStringName and ocDPFieldName and reads their byte count. In particular, a real FormulaStringOpToken(ocStringXML, string) with SetByte(3) returns zero before reaching that branch. The coexistence of the early filter and later explicit cases looks suspicious, but the complete compiler and Calc consumers are not implemented and their intended use is not established.

Evidence: task75 scripts/formula-token-native-probe.mjs compiles whole original token and compiler headers plus complete original selected member definitions over actual SAL, SharedString and Boost owners. Its normal-only values stream observes byte3 through original initialization and a zero parameter count for the actual ocStringXML token. The portable implementation preserves the same early return and reachable string cases; the initial unit-test expectation of three was corrected to the observed zero. The two already-excluded ocBad/ocStringXML comparisons are documented at the original TS branch rather than emitted as unreachable comparisons. A further whole65536-opcode stream checks original GetParamCount for actual FormulaStringOpToken values with bytes0/1/255, including the reachable ocStringName/ocDPFieldName alternatives. No sanitizer or memory-safety conclusion is involved.

Decision: preserve the original early return and later cases. Do not move the string-token branch or derive parameter counts directly from stored bytes. Revisit consumer reachability when the original compiler/input owners are connected.

## CALC-068: hybrid result equality omits the empty-display flag

Status: confirmed original field omission; a Calc consumer defect is not established.

Pinned sc/source/core/tool/token.cxx ScHybridCellToken::operator== compares the base type/opcode, mfDouble, maString and maFormula, but does not compare mbEmptyDisplayedAsString. Two valid zero-valued tokens with an empty shared string and the same formula therefore compare equal even when IsEmptyDisplayedAsString differs. The analogous ScEmptyCellToken equality does compare its display flag. Full consumer behavior is still unported, so this is a suspicious asymmetry, not a demonstrated spreadsheet defect.

Evidence: task76 scripts/sc-result-token-native-probe.mjs compiles complete unchanged original selected class declarations/member definitions over real shared owners. The ordinary NDEBUG hybrid stream includes the valid empty-string flag pair (pattern0) and preserves flag_equal1; other initialized release-only combinations do not claim satisfaction of the native debug assertion.

Decision: retain the original omission and both query results. Do not add the flag to equality. Native debug assertion termination and full ScFormulaResult consumers remain unverified.

## CALC-069: scalar matrix construction accepts a type rejected by matrix queries

Status: confirmed original constructor/query asymmetry in the pinned mdds dependency; a Calc consumer defect is not established.

The original multi_type_matrix mtv_traits registers int8_element_block, while to_mtm_type and get_numeric/numeric do not recognize int8 for std_string_traits. Its scalar constructor delegates directly to the vector without matrix type validation. A fully initialized 1x1 matrix filled with int8_t(4) therefore constructs successfully, but get_numeric and numeric throw the original unknown-element-type diagnostic. The range constructor explicitly validates its first block and rejects an int8 range during construction. This may be intentional legacy/internal support; actual Calc consumers use their own UInt16/UInt8 integer aliases, which are recognized.

Evidence: task78 scripts/calc-matrix-native-probe.mjs compiles the full unchanged mdds3.2.1 multi_type_matrix/vector headers from the pinned LibreOffice download.lst archive and patch, over genuine dependencies. The ordinary scalar stream captures rangeerror, numericerror and allnumericerror from initialized actual int8 matrices. No invalid lifetime, sanitizer or memory-safety inference is involved.

Decision: preserve registration and the different validation points. Do not silently promote int8 to the configured integer type or add a scalar-constructor check. Revisit consumer reachability when the original ScMatrix owner is connected.

## CALC-070: matrix geometry dispatch omits its supported integer element type

Status: confirmed original dependency dispatch omission; a user-visible Calc defect is not established.

Pinned mdds3.2.1 multi_type_matrix recognizes its configured integer block as element_integer for typed queries and input-range copy. The matrix-to-matrix copy and transpose switches handle numeric, boolean, string and empty, but omit element_integer. Their default throws the original unknown-element-type diagnostic. Resize constructs a temporary and calls matrix copy, so it also throws when copying a nonempty integer section. A zero dimension bypasses copying and clears successfully.

Evidence: task79 scripts/calc-matrix-geometry-native-probe.mjs compiles full unchanged original matrix/vector headers over genuine dependencies. Its ordinary initialized streams observe the omission for std_string_traits int32, original Calc matrix_traits UInt16 and matrix_flag_traits UInt8. An earlier string section is retained in the destination when matrix copy later encounters an integer; failed transpose and resize preserve the source and release temporary strings. Input-range integer copy succeeds. Original ScMatrixImpl::MatCopy/MatTrans/Resize source paths use these operations, but their complete consumers and document behavior are not yet implemented or certified.

Decision: preserve the missing switch alternatives, partial destination updates and exception/lifetime behavior. Do not add integer branches or make copy transactional. Revisit actual consumer reachability when ScMatrix and its flag operations are connected.

## CALC-071: inclusive matrix walk endpoint accepts the row count

Status: confirmed original range validation asymmetry in the pinned mdds dependency; a Calc consumer defect is not established.

Original ranged multi_type_matrix::walk rejects an endpoint only when end.row is greater than the row count, although the endpoint is inclusive. A fully initialized 2x2 matrix containing one numeric block therefore accepts start(0,0), end(2,0) and calls the visitor with three elements: the third belongs to the next column in the underlying column-major store. This observation uses an existing initialized third element, not an invalid iterator or an out-of-storage read. The parallel ranged overload has the same strict greater-than validation; its corresponding boundary behavior has not yet been separately certified.

Evidence: task80 scripts/calc-matrix-walk-native-probe.mjs compiles whole unchanged original matrix/vector headers with verified pinned dependency sources. Its ordinary scalar stream records one numeric section of size3 for the initialized 2x2 spill caller. The portable full-stream replay matches the same section. Original ScMatrix/input consumers and user-visible reachability remain unimplemented.

Decision: preserve the original validation and inclusive traversal. Do not change greater-than to greater-than-or-equal or clamp the section to a column. Do not use this initialized case to claim safety for endpoints at the final column or invalid store positions.


## CALC-072: matrix resize overloads use different error initializers and may preserve prior cell data

Status: confirmed original fallback asymmetry and storage behavior; a user-visible defect is not established.

In pinned sc/source/core/tool/scmatrix.cxx, invalid-size constructors and the unfilled ScMatrixImpl::Resize initialize a1x1 matrix with FormulaError::MatrixSize. The filled Resize overload instead uses FormulaError::StackOverflow. The underlying mdds resize constructs a filled temporary and copies existing cells into it, so an existing cell can overwrite that fallback error. Starting from a zero-sized matrix preserves the selected error; resizing an already initialized1x1 matrix to an invalid one-zero shape may retain its old cell instead.

Evidence: task84 ordinary unchanged original constructor/Resize/geometry definitions over genuine mdds/SAL/SVL. Complete native and portable streams cover both overloads, empty-before-invalid fallback and initialized-cell preservation; no invalid memory access, sanitizer or large allocation is required.

Decision: preserve the two error choices and the existing-cell copy behavior. Do not force the new error into retained cells or normalize the filled overload to MatrixSize. Revisit actual interpreter/UI consumer reachability when those owners are implemented.


## CALC-073: PutError omits coordinate validation and can write into the next column

Status: confirmed original coordinate-write asymmetry; a user-visible defect is not established.

ScMatrixImpl::PutError calls maMat.set directly, whereas coordinate number/string/boolean/empty/path writes first check ValidColRow. In a2x2 matrix, PutError(StackOverflow,0,3) therefore writes the encoded error at flat offset3, corresponding to column1,row1, despite row3 being outside the declared rows. A column9,row0 write instead exceeds the underlying storage and throws its normal bounds exception. Other scalar writes with invalid coordinates do nothing.

Evidence: task85 ordinary unchanged original coordinate definitions over genuine mdds/SAL/SVL/formula dependencies. Complete original/portable streams compare this initialized in-storage write and a normal bounds exception, alongside coordinate Get/predicate observations. No out-of-storage read, sanitizer or fake interpreter is needed.

Decision: preserve the missing guard, column-major mapping and native exception behavior. Do not clamp coordinates or normalize PutError to other scalar writes. Actual interpreter/UI consumer reachability remains future work.


## CALC-074: ScCellValue self move assignment empties the cell

Status: confirmed original logical behavior for scalar families; no claim that self move must retain the old value.

ScCellValue::operator=(ScCellValue&&) first clears the destination, then moves rCell.maData and resets the source. When destination and source are the same cell, the first clear already makes the source empty. Self move assignment therefore loses a prior numeric or string value and leaves CELLTYPE_NONE. This is defined scalar behavior in the selected source, not a pointer lifetime or allocator experiment.

Evidence: task86 complete ordinary original scalar stream compares number/string self move, normal move source emptiness, scalar setters and swaps; only actual empty/number/SharedString alternatives are instantiated. No fake formula/rich-text object or sanitizer is used.

Decision: preserve the clearing order and source reset. Do not insert a self-move early return to retain the value. Document/cell-store/UI consumer reachability remains future work.

## CALC-075: matrix formula Assign overloads differ in numeric upper-left cloning

Status: confirmed original overload/alias asymmetry; a user-visible defect is not established.

ScMatrixFormulaCellToken::Assign(const ScMatrixCellResultToken&) calls base Assign then CloneUpperLeftIfNecessary. The generic Assign(const FormulaToken&) identifies a matrix-result argument and calls only base Assign, retaining its numeric upper-left reference. SetUpperLeftDouble on that generic target therefore also changes the source transport result and the original shared numeric token; the typed target keeps its independent original numeric value. Typed self-assignment clones its numeric upper-left; generic self-assignment returns immediately. A call through the nonvirtual ScMatrixCellResultToken base likewise shares the upper-left.

Evidence: task88 scripts/calc-matrix-token-native-probe.mjs compiles complete unchanged original matrix-result token classes/member scopes with real formula tokens and verified real matrix constructor/storage dependencies, normally only. The full stream observes typed/generic assignments, source/target mutations, self-assignment and qualified base assignment. No pointer address, native ownership counter or sanitizer experiment is needed.

Decision: preserve both overloads and their aliases. Use the actual FormulaToken type witness for the generic overload and qualified prototype calls for native nonvirtual base selection. Do not silently add numeric cloning to the generic branch. Real formula-cell/interpreter/UI reachability remains future work.

## CALC-076: numeric matrix formula copies compare unequal to their source

Status: confirmed surprising original clone/equality interaction; a user-visible defect is not established.

ScMatrixFormulaCellToken copy construction clones a double upper-left via CloneUpperLeftIfNecessary. Its equality delegates to ScMatrixCellResultToken, which compares upper-left pointer identity. Thus a numeric matrix formula token compares unequal to its own copy/Clone despite equal values, matrix identity and dimensions. Null and shared nonnumeric upper-left tokens can compare equal after copying.

Evidence: task88 complete original normal matrix-result token stream records formula_equal for null, double, string, unknown and error upper-left tokens, including original constructors and virtual Clone/equality bodies. Portable replay preserves every result. No native ownership count or memory-management experiment is required.

Decision: preserve identity comparison and numeric cloning. Do not substitute upper-left value equality or share the mutable numeric token to make copies compare equal. Actual formula-cell/UI effects remain unverified.

## CALC-077: formula multiline cache survives an external string-token mutation

Status: confirmed original cache/alias behavior; a user-visible defect is not established.

ScFormulaResult stores ordinary string-token identity and caches IsMultiline. If a caller retains the genuine mutable FormulaStringToken and changes its string after that query, subsequent GetString/GetResult expose the new text but keep the prior multiline flag. Calling SetToken again resets the cache and rescans. A string changing from A to A-LF-B can therefore retain false until the result setter runs.

Evidence: task89 full unchanged ScFormulaResult/header/source over genuine token/matrix/string dependencies, normal native public histories and complete portable replay. The caller retains an actual token and uses original SetString; no private-state or lifetime violation is forced.

Decision: preserve cache and reset responsibilities. Do not rescan on every query or invent an observer binding to mutate the result flag. Actual formula-cell/UI reachability remains unverified.

## CALC-078: GetErrorOrDouble retains caller error output

Status: confirmed original output-reference behavior; caller requirements and user-visible defects remain unverified.

The cached-value fast path assigns rVal but does not clear rErr. Later paths likewise test the caller's existing rErr before numeric classification and may return true without writing rVal, even for string/unknown values. An initialized caller error can therefore survive a successful numeric query; fresh NONE is observably different. Internal SetResultError controls the result's own error and does not reset caller storage.

Evidence: task89 complete unchanged native result class/source histories query each state with initialized NONE and DivisionByZero out errors and a fixed initialized numeric output. Portable replay preserves all return values and untouched fields without changing thresholds or forcing private state.

Decision: preserve original output writes and precedence. Do not automatically clear caller error or numeric storage. Audit actual original consumer initialization when those owners are ported.

## CALC-079: token removal skips adjacent duplicate RPN references

Status: confirmed original traversal asymmetry; a user-visible defect is not established.

FormulaTokenArray::RemoveToken shifts remaining RPN entries down after a match, then the outer forward loop increments its index. An adjacent equal reference shifted into the current slot is skipped. Removing code token x from RPN x,x,x,y leaves one x reference and y, despite removal from active code. Nonadjacent duplicates can both be removed.

Evidence: task90 complete unchanged selected normal array functions and initialized pointer ranges over genuine tokens. The caller retains genuine token references, so the leftover RPN identity is live; no freed-pointer or sanitizer experiment is used. Complete portable replay preserves active RPN contents and lengths.

Decision: preserve original forward-index traversal and leftover identity. Do not decrement the scan index, deduplicate or clean all matches. Audit actual compiler/document consumer effects when those owners are ported.

## CALC-080: moved token array retains finalized source flag

Status: confirmed original moved-source metadata behavior; a defect is not established.

FormulaTokenArray::Move transfers buffers and zeros source nLen/nRPN but leaves source flags/error/recalc state. Moving a finalized code array therefore leaves an empty source that still rejects appending a new token. Clear restores the ordinary editable default. Copying nonempty code also finalizes its copied buffer, irrespective of the source's prior flag.

Evidence: task90 unchanged original constructor/Assign/Move/Finalize/Add functions, initialized normal source/copy/move histories and explicit moved-source append observation. Portable replay matches all flags, lengths, identities and rejection.

Decision: preserve moved-source flags and original finalization/rejection. Do not silently reset or reopen the moved-from array. User-visible consumer effects remain unverified.

## CALC-081: mutable shared default calculation opcode set

Status: confirmed original cross-instance value alias; a user-visible defect is not established.

ScCalcConfig::setOpenCLConfigToDefault assigns a static shared_ptr to a mutable sorted_vector. Changing a default configuration's set also changes later default constructions and reset results; reset reassigns that same set rather than rebuilding its contents. The partial default operation also leaves maOpenCLDevice and document-specific settings untouched, whereas full reset clears those value fields.

Evidence: task92 unchanged original full headers and instance methods with genuine o3tl::sorted_vector and OUString, normal mode only. An initialized caller inserts ocOffset into the shared default, observes a later construction and reset, then removes it to restore the original set. Portable replay retains the exact alias/contents and ordered uniqueness. No memory/sanitizer experiment or actual document consumer defect claim.

Decision: preserve original mutable default identity and partial-reset field behavior. Do not freeze, clone or reconstruct the static set. Audit actual configuration consumers when those owners are ported.

## CALC-082: unspecified grammar convention extraction leaves enum range

Status: source-confirmed unsupported sentinel conversion; a user-visible defect is not established.

FormulaGrammar::extractRefConvention clears the English bit, performs signed right shift and subtracts kConventionOffset, then casts to AddressConvention. For GRAM_UNSPECIFIED=-1 the integer expression computes-259, outside the original AddressConvention enum range. Calling convention-dependent OOXML/Excel predicates on this sentinel therefore cannot serve as valid initialized native enum evidence.

Evidence: unchanged pinned grammar.hxx expression, original enum declarations and task93 ordinary full grammar caller. The preliminary observer was corrected before acceptance: negative grammar states retain valid English/language/support observations, while native convention/ref/Excel fields explicitly say excluded. No sanitizer or invalid-enum process behavior is certified. Portable code preserves the original signed arithmetic; no sentinel fallback or invented validation is added.

Decision: retain upstream arithmetic and audit original caller preconditions when document/compiler owners are ported. Do not infer user-visible damage from this source expression alone.

## CALC-083: document option equality omits ignore-line-breaks flag

Status: source-inspected comparator omission; rationale and user-visible consequences are unverified.

ScDocOptions declares bIgnoreLineBreaks, resets it to false, and exposes IsIgnoreLineBreaks/SetIgnoreLineBreaks. Its inline operator== explicitly compares the other option fields but never reads bIgnoreLineBreaks. The flag is therefore absent from the original equality expression.

Evidence: pinned sc/inc/docoptio.hxx member/accessors/inline equality and sc/source/core/tool/docoptio.cxx reset body, inspected during task94 dependency analysis. No native ScDocOptions instance or document consumer has been reproduced: its genuine locale/configuration/formatter peers are still pending. This is source evidence only, not an executed document comparison or proven defect.

Decision: preserve the original equality expression when the actual owner is ported and audit downstream change/save detection. Do not silently add the flag to comparison or supply fake peers to manufacture native evidence.

## CALC-084: reference text equality depends on receiver sheet limits

Status: confirmed original initialized comparison asymmetry with different bounds; a user-visible defect is not established.

ScSingleRefToken/ScDoubleRefToken::TextEqual passes its own mrSheetLimits to checkTextEqual. Both references are converted at the origin using only those limits. A single token at(4,4,0) with maximum column/row1 and another at(5,5,0) with maxima20/30 therefore compare text-equal in the first direction (both coordinates collapse to invalid), but not in reverse (both are distinct valid coordinates). Raw token equality remains false. Copies and clones retain the receiver limits and the same result.

Evidence: task95 complete original class/helper/member definitions over genuine reference/address/limit headers, initialized normal-only bounds/copybounds/clonebounds observations, and matching portable replay. Intended same-document/bounds caller preconditions and real sorting consumers remain unverified; no unsupported staticcast, overflow, memory or full document experiment.

Decision: preserve receiver-limit selection and original invalid-coordinate normalization. Audit real compiler/document/sort callers before attributing user-visible impact; do not silently symmetrize the comparison.

## CALC-085: reference-list tokens compare collection identity

Status: confirmed original initialized equality behavior; rationale and user-visible consequences are unverified.

ScRefListToken::operator== compares the address of its own aRefList vector with the other token's GetRefList() before comparing mbArrayResult. Distinct copies/clones have independent vector objects and therefore compare unequal even when all copied ranges and the array-result flag match. Self comparison succeeds. ScTableRefToken copies clone an area token; a list-token area consequently makes a table copy compare unequal under the original area-payload comparator.

Evidence: task96 complete unchanged original list/table class declarations and members over genuine shared/reference dependencies, initialized normal-only self/copy/Clone/list/table-area observations and full portable replay. Native getters and constructors permit this initialized list-area input; whether real document consumers use it remains unverified. No private-state forcing, fake type peers or memory/count experiment.

Decision: preserve collection-object equality and area Clone semantics. Audit original union/structured-reference consumers before identifying a defect; do not substitute deep list equality.

## CALC-086: external range equality creates a value temporary

Status: source-confirmed implicit right-hand token copy; rationale and user-visible impact are unverified.

ScExternalDoubleRefToken::operator== declares auto rhs = static_cast<const ScExternalDoubleRefToken&>(r). Plain auto drops the reference qualifier, so rhs is a value copy rather than a borrowed reference. The original defaulted token copy constructor copies reference-data fields and the SharedString value before name/range comparison. This is an extra native value temporary on the comparison path.

Evidence: pinned sc/source/core/tool/token.cxx comparison declaration and sc/inc/token.hxx defaulted copy constructor, inspected in task97. The normal complete original method stream confirms equality outcomes, but no count/allocation/performance or concurrency experiment is performed. Whether this is intentional and whether real consumers are affected remain unverified.

Decision: preserve observed synchronous value comparisons. Under the user-authorized JS GC adaptation, do not reproduce incidental native stack copies or reference-count traffic when reading initialized final-class values has the same result; actual string/refdata copy/move constructors remain explicit where their copied/moved state is observable. Do not claim a user-visible defect or silently alter equality.

## CALC-087: matrix-range token equality omits its range

Status: confirmed original initialized equality behavior; intended consumer semantics and user-visible consequences are unverified.

ScMatrixRangeToken adds maRef and true IsMatrixRangeToken but inherits ScMatrixToken::operator== without overriding it. The inherited comparator checks only FormulaToken type/opcode and matrix identity. Two actual matrix-range tokens with different stored coordinate endpoints therefore compare equal when sharing a matrix. It also compares equal with an ordinary ScMatrixToken holding that same matrix; inherited TextEqual follows the same virtual comparison.

Evidence: task98 complete original class/header/member scopes over real matrix peers/full original matrix implementation declaration, normal initialized same-matrix/different-range/base-token/null-matrix comparisons and matching portable replay. Original range members remain distinct value copies. No invalid staticcast/type fabrication or memory/count experiment; original document/interpreter consumer behavior remains unexecuted.

Decision: preserve inherited matrix identity comparison and range-value copying. Audit original interpreter/grouping consumers later, without silently adding coordinates or class-kind checks to equality.

## CALC-088: external range extension has asymmetric result handling

Status: confirmed original initialized token-level outcomes; actual compiler/parser consumer effects are unverified.

The range helper accepts an external-double left operand in its initial kind guard but does not select it as the result double. With a local single on the right it reaches the no-result return and yields null. With a local double on the right it clones that local double, extends its data from the external left operand when 3D guards allow, and returns an ordinary local-double token without the original external file/table metadata. External-single plus local single has a separate branch that creates an external-double result and retains file/table identity.

Evidence: task99 full unchanged original extendRangeReference/class/reference-data scopes with real initialized peers, clone-path normal complete result/input stream including external/local kind and flag combinations, and matching portable replay. Cases use the actual resulting type/file id, no invalid casts or fake metadata provider. Parser/compile preconditions, whether these combinations occur in normal documents and user-visible harm remain unverified; unique native reuse optimization is a separate explicitly documented GC boundary.

Decision: preserve original acceptance/rejection/result kinds and metadata behavior. Audit real original parser/range consumers later; do not silently externalize results or extend rejected combinations.

## CALC-089: merge span copying and equality handle Which differently

Status: confirmed original source behavior; caller consequences and whether this is intentional are unverified.

ScMergeAttr explicit copy construction initializes SfxPoolItem with fixed ATTR_MERGE144, so copying and Clone reset a source whose Which was changed. Its assignment operator copies only the two spans and leaves the recipient base identity unchanged. Same-type equality delegates to SfxPoolItem::operator==, which asserts matching ItemType and returns true without comparing Which, then compares the spans. Thus equal spans in the same item type compare equal despite different Which values. ScMergeFlagAttr uses a defaulted copy constructor instead, retaining the base identity.

Evidence: complete original declarations and bodies in sc/inc/attrib.hxx, sc/source/core/data/attrib.cxx and svl/source/items/poolitem.cxx at the repository pin; task103 source-backed copy/Clone/assignment/equality tests over real shared items. No compiled-native differential, invalid-type assertion or complete document QA claim. Normal Calc callers may always retain the fixed attribute id, making this a deliberate type-specific contract rather than a defect.

Decision: preserve fixed-id copying, payload-only assignment and same-type Which-independent equality. Do not normalize equality or copy the base id in ScMergeAttr; audit real document callers later.

Task104 source follow-up for CALC-089: ScProtectionAttr also explicitly initializes its fixed ATTR_PROTECTION149 in the copy constructor, copies only payload in assignment and ignores Which in same-type equality. Preserve the same pattern; intended fixed-id caller constraints remain unverified.

## CALC-090: configuration node copying drops description

Status: source-confirmed omission; intended schema/consumer semantics and user-visible impact are unverified.

Node copy construction initializes only layer and finalized metadata. Its OUString description member is default-constructed empty. GroupNode clone invokes that base copy constructor, so both clone modes lose the group description; cloned child groups lose their descriptions too, although child templates are retained through clone(true). This may intentionally strip schema metadata.

Evidence: pinned configmgr/source/node.hxx and node.cxx plus groupnode.cxx, reviewed in task105. Source-backed tests use real initialized GroupNode trees and verify empty cloned descriptions while originals retain theirs. No compiled-native differential or complete configuration-service QA claim.

Decision: preserve omission without silently copying descriptions. Audit real schema/configuration consumers before calling it a defect.

## CALC-091: unsigned configuration type classification uses type compatibility rather than range

Status: source-confirmed initialized type-level behavior; intended schema/parser constraints and user-visible impact are unverified.

configmgr getDynamicType selects a signed schema type for unsigned short/long/hyper when Any.has of the corresponding signed type succeeds. That predicate delegates through isExtractableTo and uno_type_isAssignableFromData to the original typelib primitive compatibility table. The table accepts each same-width signed/unsigned pair regardless of the stored numeric value. Thus even maximum unsigned values classify as TYPE_SHORT/TYPE_INT/TYPE_LONG; the wider/error false alternatives cannot be reached through ordinary initialized primitive Any values. This is not a numeric fit test.

Evidence: pinned configmgr/source/type.cxx, include/com/sun/star/uno/Any.hxx, cppu/source/uno/data.cxx and cppu/source/typelib/typelib.cxx, inspected in task106. Source-backed tests use actual Any/UnoType values, including maximum unsigned boundaries. No fake has result or value-provider subclass, compiled differential, native memory or full configuration-service QA claim. False alternatives remain source-reviewed only; raw TypeScript coverage does not certify their reachability.

Decision: retain the original assignability call and classification. Boolean-indexed result alternatives preserve the original selection in JS without inventing range checks or unreachable producer states. Audit real configuration/parser consumers before labeling it a defect.

## CALC-092: modification removal can recurse to an empty forbidden path

Status: source-confirmed recursion into a failed precondition; native release outcome and real consumer reachability are unverified.

Modifications::remove asserts that its path is nonempty. After removing the addressed child, it recursively calls remove on the parent path whenever the immediate parent has no children. If deleting the last root subtree, that parent path is empty. A native debug assertion can therefore fail; with assertions disabled the next path iterator dereference is outside the valid domain, so no particular no-op, crash or return value is promised.

Evidence: complete pinned configmgr/source/modifications.hxx and modifications.cxx, reviewed in task107. Valid removal histories retain another root sibling and verify recursive parent pruning without entering the invalid domain. No invalid native execution, sanitizer/memory experiment, compiled differential or complete configuration-service QA claim.

Decision: preserve the recursive algorithm without silently adding a root-stop guard. Document the invalid-domain boundary and audit actual callers before identifying a user-visible defect.

## CALC-093: malformed configuration suffix validation depends on node existence

Status: source-confirmed early-return behavior; real consumer expectations and user-visible impact are unverified.

Data::resolvePathRepresentation returns null as soon as the current node is missing, before validating the separator or parsing remaining segments. For example, a bare quoted first component followed by junk is resolved to a component key before checking the trailing separator. When that component exists, the method throws bad path; when absent, it returns null without rejecting the same malformed suffix. Canonical/finalized outputs remain unassigned, while the path vector may contain a successfully traversed prefix. This may deliberately prioritize missing-node lookup over full syntax validation.

Evidence: complete pinned configmgr/source/data.hxx/cxx, reviewed in task108, with source-backed real Data/Group tests comparing the same malformed suffix for an existing and absent component. No fake node/provider, compiled differential, native invalid-domain experiment or full configuration-service QA claim.

Decision: retain early return and partial-output timing. Do not introduce eager whole-path validation or transactional outputs without an upstream contract change; audit real consumers before calling it a defect.


## CALC-094: hexadecimal XML references overwrite the numeric value

Status: source-confirmed algorithm; native debug/release difference and consumer impact require care.

XmlReader::handleReference assigns each hex digit to val instead of accumulating it. The terminating semicolon is then passed to convertToHex and replaces val with its uint32 error sentinel0xffffffff before the loop breaks. Native debug asserts isUnicodeCodePoint(val); the source release encoder truncates its four output bytes to FF BF BF BF, which strict UTF8 conversion rejects. The earlier overflow throw inside the loop is unreachable: valid digits0..15 are Unicode code points and all invalid digits break before that test.

Evidence: pinned xmlreader/source/xmlreader.cxx, include/o3tl/numeric.hxx and include/rtl/character.hxx; task110 public Reader byte-output tests and exhaustive256byte native JS classification proof. No compiled-native differential, debug execution or claim that malformed hex input returns a valid scalar.

Decision: preserve the source release byte behavior and conversion failure; omit only the provably unreachable overflow throw. Audit actual configuration consumers before identifying user-visible consequences.

## CALC-095: normalized CDATA can retain markup and duplicate content

Status: source-confirmed flow-boundary behavior; intended semantics and real caller impact unverified.

In normalized text mode, scanCdataSection advances pos beyond the CDATA closing delimiter. If the prior whitespace state is None or Span, handleNormalizedText appends flowBegin through this advanced pos, including the CDATA markup, then appends the CDATA content again through normalizeLineEnds. Thus a<![CDATA[b]]> produces a<![CDATA[b]]>b. Initial CDATA and a preceding whitespace Break use different paths.

Evidence: complete pinned XmlReader::handleNormalizedText and scanCdataSection, with task110 actual reader tests of Start/None/Span/Break cases. No compiled-native differential or full configuration-service QA claim.

Decision: retain source output without moving the flush boundary or normalizing CDATA differently. Audit real consumers later.

## CALC-096: attribute CR normalization consults the global reader position

Status: source-confirmed use of global peek; defined in-range behavior covered, invalid native ranges excluded.

The non-collapsing handleAttributeValue CR branch advances the local pointer but checks peek(), which reads global pos rather than the byte after the CR. For an actual attribute X CR LF Y, text not starting LF yields two spaces; text starting LF yields one space. With attribute X CR Y and following text starting LF, Y is skipped. Values ending CR with that same global LF can violate the native local range invariant; no native release result is promised for those invalid accesses.

Evidence: pinned XmlReader::handleAttributeValue and header peek; task110 actual public reader inputs and attribute queries. No invalid native execution, sanitizer, memory experiment or compiled differential claim.

Decision: preserve global-peek behavior on defined inputs. Browser invalid input offsets retain native DataView RangeError; this is a host boundary, not native undefined-behavior emulation. Audit schema/configuration consumers later.


## CALC-097: boolean cell-attribute Clone resets Which while implicit copy retains it

Status: source-confirmed construction difference; normal pool callers and user-visible consequences remain unverified.

ScShrinkToFitCell, ScVerticalStackCell, ScLineBreakCell and ScHyphenateCell have implicit copy constructors that copy the SfxBoolItem base and retain a changed source Which. Their Clone implementations instead construct a new concrete item from GetValue, restoring that class's fixed attribute identity. Same-type SfxBoolItem equality compares only the payload after the base item-type assertion, so differing Which values do not make otherwise equal bool items unequal.

Evidence: complete pinned attrib.hxx/cxx, scitems.hxx, include/svl/eitem.hxx, cenumitm.cxx and SfxPoolItem::operator== scopes; task112 actual owned-item copy/Clone/equality histories and real shared pool/item-set consumers. No fake provider, native invalid downcast execution, compiled differential, native instance-cache or full document QA claim.

Decision: preserve implicit-copy identity, fixed-id Clone and payload-only same-type equality. Correct shared bool behavior and its previous Which-sensitive test rather than duplicate a Calc-specific workaround. Audit normal document/pool callers before calling this a defect.


## CALC-098: sorted_vector initializer-list construction retains duplicate values

Status: source-confirmed constructor difference; user-visible impact remains unverified.

The original include/o3tl/sorted_vector.hxx initializer-list constructor copies values and calls std::sort without a unique pass. Single insertion rejects comparator-equivalent values. ScCondFormatItem takes that actual vector by const reference or move, so construction and copies must preserve duplicate indices. Its Clone reconstructs from the vector and restores Which154, whereas implicit copy retains the source Which. Preserve this behavior; do not normalize through repeated unique insertions. Task113 tests real shared vector and Calc item histories. No compiled native or full-document QA claim.

## CALC-099: page-scale Any accepts signed16 negative values as unsigned dimensions

Status: source-confirmed typed conversion, not identified as a defect.

ScPageScaleToItem::PutValue extracts sal_uInt16 from an actual Any. Original cppu/source/uno/assign.hxx accepts SHORT and UNSIGNED_SHORT at equal width by reading their bits as unsigned16. Thus a typed signed16 -1 becomes65535, while a LONG is rejected even when its value would fit. Preserve actual shared Any conversion; do not add a value-range policy to the native typed path. The explicit browser scalar transport only accepts unsigned16 numbers. Task113 uses the existing actual CPPU owners; no duplicate conversion engine.


## CALC-100: enum-item equality ignores Which while its hash includes Which

Status: source-confirmed asymmetry; valid pooled-caller impact remains unverified.

SfxEnumItemInterface compares GetEnumValue after the native base type assertion, without comparing Which. SfxEnumItem additionally compares full EnumT payload. Its hashCode returns Which xor GetEnumValue. Consequently same-type equal enum items with different Which values can have different hashes. Calc ScViewObjectModeItem reuses the template for three page-output identities. Keep equality and hashing as written; audit native item-manager key partitioning before identifying a defect. Task114 checks actual shared generic values and Calc copies. No full document/native runtime certification.


## CALC-101: unsigned16 legacy Any input wraps out-of-range signed32 values

Status: explicit upstream compatibility, not identified as a defect.

CntUInt16Item::PutValue first attempts sal_uInt16 extraction, then deliberately accepts sal_Int32 for old callers. It emits warnings for negative or overflowing values but still static_casts to unsigned16, so signed32 65537 becomes1 and -1 becomes65535. CntUInt32Item projects unsigned bits through signed32 Any, accepting the corresponding signed32 extraction. Preserve these paths through actual shared CPPU, without adding a range rejection to typed Any input. Existing checked JS scalar constructor bounds remain a separately documented browser domain.

Unsigned16/32 same-type equality also ignores Which after the original base assertion, while their o3tl hash fold includes Which. This parallels CALC-100; keep the source contracts and inspect native pool key partitioning before declaring a defect. ScIndentItem implicit copy retains Which, but its value-based Clone restores131. Task115 checks these real shared/Calc histories; no compiled native or full-document certification.


## CALC-102: angle values accept signed32 minimum while presentation negates negative signed32

Status: source-level suspicious arithmetic; native runtime consequences unexecuted.

Degree100 is a signed32 hundredths-of-degree value. SdrAngleItem stores that payload without normalization. In svx/source/svdraw/svdattr.cxx GetPresentation copies it into sal_Int32 nValue and performs nValue = -nValue when negative. For INT32_MIN the positive mathematical result does not fit signed32, so this expression appears to enter C++ signed-overflow undefined behavior. No sanitizer/native experiment or invented expected text is added. Preserve valid full-width stored angle values and do not add normalization or a minimum-value rejection. Localized presentation remains pending; resolve its defined-domain adaptation with the real locale/presentation owners.

ScRotateValueItem implicit copy retains Which, while its GetValue-based Clone restores135; SdrAngleItem Clone explicitly retains Which. Task116 tests actual shared/Calc copy histories and degree values, not the suspicious native presentation path.


## CALC-103: alignment setters can return success after failed extraction or ignored member

Status: source-confirmed behavior; consumer-visible impact remains unverified.

SvxVerJustifyItem::PutValue ignores the result of extracting the default long member. Failure leaves the initialized STANDARD value, resets the stored mode to Standard and returns true. Its typed VerticalAlignment member instead returns false without mutation on extraction failure. SvxRotateModeItem also replaces failed long extraction with STANDARD, stores Standard and returns true. SvxHorJustifyItem unknown members succeed without changing state; QueryValue likewise succeeds while leaving the output Any untouched. Preserve all these differences rather than adding uniform rejection.

Vertical querying through MID_HORJUST_ADJUST maps both Standard and Block to VerticalAlignment_TOP, so that member cannot round-trip those modes. The default member uses CellVertJustify2 long values and preserves all five normal modes. These member/type distinctions are tested with actual shared items/Any and generated normal enum types. No full document/native QA or defect certification.


## CALC-104: margin writes enforce only an upper bound before signed16 narrowing

Status: source-confirmed behavior, consumer-visible defect not established.

SvxMarginItem::PutValue extracts sal_Int32 and rejects values greater than SHRT_MAX, or its rounded mm100 equivalent when CONVERT_TWIPS is selected. It does not reject values below SHRT_MIN. Negative values can therefore narrow into positive signed16 margins: raw -32769 becomes32767; converted -60000mm100 rounds to -34016twips and narrows to31520. Preserve the upper-only check and original conversion order using actual shared integral conversion, without adding a lower clamp. QueryValue returns signed32 and converts in the other direction when requested.

SvxOrientationItem matches only exact9000/27000hundredths when not stacked; negative -9000 and45000 remain Standard, while stacked overrides the angle. Keep these constructor rules without modulo normalization. Task118 uses real items/Any/common unit definitions and Writer consumers, not a fake document or compiled native probe.


## CALC-105: Stacked direction has no entry in the frame-direction presentation table

Status: source-level suspicion; no native memory experiment or consumer-visible failure established.

The pinned include/editeng/frmdir.hxx declares Stacked from WritingMode2::STACKED (7). SvxFrameDirectionItem QueryValue and PutValue explicitly handle this direction. In editeng/source/items/frmitems.cxx, getFrmDirResId has seven resource entries (indices0through6), and GetPresentation indexes that table using GetEnumValue without a local bounds check. Stacked and Unknown therefore deserve review if they reach that presentation path. The logical value/UNO mappings retain native behavior. Localized resource presentation remains unported; no fallback label or new clamp has been introduced. Task119 documents this discrepancy without executing invalid native memory access.


## CALC-106: strikeout and emphasis unknown members report success without updating output

Status: source-confirmed behavior; consumer-visible defect not established.

In editeng/source/items/textitem.cxx, SvxCrossedOutItem QueryValue/PutValue and SvxEmphasisMarkItem QueryValue/PutValue return true for unknown member identifiers after removing CONVERT_TWIPS, without modifying the destination or stored value. Strikeout bool member uses common Any2Bool: failed bool and signed32 extraction resets the value to NONE while still succeeding; its numeric member instead fails extraction without mutation. Emphasis invalid numeric input fails, but an unknown stored style maps to NONE on query. PosBelow wins when both position flags are present. Preserve these differences and original typed Any behavior rather than adding validation or normalizing flags. Localized presentation is not exercised; no native memory probe is used. Task121 tests public value histories and reuses the actual common helper for Writer automatic first-line flags.


## CALC-107: unknown font posture is truthy and reverse slants lose their reverse component

Status: source-confirmed behavior; consumer-visible defect not established.

SvxPostureItem GetBoolValue in editeng/source/items/textitem.cxx checks GetValue() >= ITALIC_OBLIQUE, so ITALIC_DONTKNOW also reports true. The former local upper bound incorrectly excluded DONTKNOW and is corrected in task122. VCL ConvertFontSlant maps reverse oblique/italic to ordinary OBLIQUE/NORMAL because the internal enum has no reverse forms; unknown initialized values fall back to DONTKNOW. QueryValue/PutValue unknown members return true with output/state untouched, while bool updates use Any2Bool fallback to NONE. Preserve these source behaviors. Native presentation/diagnostic/assertion paths are excluded; no native memory probe is used. The original SfxEnumItem equality ignoresWhich and is now shared by posture; earlier local identity-sensitive expectations are corrected from source rather than preserved as an intentional deviation.


## CALC-108: font weight uses upper thresholds and falls back to unknown above BLACK

Status: source-confirmed behavior; consumer-visible defect not established.

VCL ConvertFontWeight maps each input float to the first greater-or-equal weight constant. Values above BLACK200 and NaN fall back to WEIGHT_DONTKNOW, rather than clamping to BLACK; native float32 casts affect values just above100or200. The pinned MEDIUM wire weight is105. SvxWeightItem bool failure through Any2Bool resets to NORMAL, while numeric extraction failure leaves state unchanged; unknown members report untouched success. Its legacy signed32 extraction after failed double extraction cannot succeed for actual Any: cppu/source/uno/assign.hxx accepts BYTE/SHORT/UNSIGNED_SHORT/LONG/UNSIGNED_LONG for LONG, and all of those plus FLOAT/DOUBLE for DOUBLE. Both original extraction calls are retained without constructing a fake peer to force an impossible success path. Original threshold/cast/failure ordering is preserved, without adding clamps or native memory probes. Task123 also corrects earlier local Which-sensitive weight equality to the original shared payload comparison.


## CALC-109: ControlToItem delegates in the item-to-control direction

Status: suspicious source direction; original behavior preserved.

Pinned `svtools/source/misc/unitconv.cxx:138` implements `ControlToItem(nIn, eCtrl, eItem)` by returning `ItemToControl(nIn, eItem, eCtrl)`. The called function maps the item unit to the field unit. It does not invert that conversion even though the public function name suggests the opposite direction.

Initialized examples: `ControlToItem(200, FieldUnit::POINT, MapUnit::MapTwip)` gives10, as does `ItemToControl(200, MapUnit::MapTwip, FieldUnit::POINT)`. Converting200points into twips would instead give4000. Native `SvxFontHeightItem::SetHeight` with four arguments also calls this helper; its caller invariants and intended historical behavior have not been established.

The shared implementation retains the exact same-direction delegation. Literal initialized assertions in `apps/office/src/svtools/source/misc/native-unitconv.test.ts` distinguish it from a plausible inverse. Source inspection and ordinary TypeScript tests provide the evidence; no native build, sanitizer, binary/ABI certification or upstream issue publication occurred. An upstream correction would require separate evidence and user direction; this record does not authorize changing behavior.


## CALC-110: Font-height percentages multiply in unsigned32 before division

Status: source-defined arithmetic preserved; caller overflow limits remain unreviewed.

Pinned editeng/source/items/textitem.cxx:1055 and:1071 compute sal_uInt32((nNewHeight*nNewProp)/100) in both SvxFontHeightItem::SetHeight overloads. Height is unsigned32 and property unsigned16: multiplication wraps in unsigned32 before division. Keeping an unbounded product until after division changes the result.

Initialized height4294967295 and prop65535 produce product modulo2^32 equal4294901761 and stored height42949017. The TypeScript value owner casts unsigned32 before integral division and asserts the literal result. Zero height is native-valid; native same-type equality compares height/property/unit and ignoresWhich, correcting the prior local expectation.

The4argument overload also uses the same-direction ControlToItem helper from CALC109: height100, delta2points and coremm100 store123. Native callers may constrain these values; no full caller invariant, native binary execution, sanitizer or upstream issue report is claimed. Original defined behavior is preserved.


## CALC-111: Font-height Any updates have different failure mutation boundaries

Status: original source behavior preserved; complete consumer invariants remain unreviewed.

Pinned editeng/source/items/textitem.cxx:909ff resets property/unit before checking scalar height type/range. A correctly typed FontHeight struct with invalid Height also resets property/unit, while a wrong struct type leaves them untouched. Failed signed-short property extraction returns true without mutation. Difference update reconstructs original height before extracting the new value: a failed update can change height; repeated failures can reconstruct again with old proportion still present.

Initialized example: stored height200, prop125, relative unit, then an invalid bool Any for difference member with CONVERT_TWIPS. The call returns false and height160 with prop125 unchanged; a second failed call leaves height128. Struct Diff is ignored on successful put. Negative point difference stores signed-short bits in unsigned nProp, so querying Diff after putting-1 can return65535. Native real-height relative multiplication also wraps unsigned32 before division and the absolute reconstruction clamps rather than underflows.

Actual Any and source-derived initialized assertions in native-font-height-transport.test.ts preserve these results. No failure is normalized into an atomic update, no fake extraction peer forces unreachable numeric fallbacks, and no native binary/ABI execution or external defect report is claimed.


## CALC-112: Dark-color exception compares the full packed value

Status: source behavior preserved; the explicit exception may be intentional, no confirmed defect.

Pinned tools/source/generic/color.cxx IsDark compares the complete stored value with 0x729fcf. This opaque default shape color takes the integer luminance threshold62: its luminance151 therefore returns false. The same RGB channels with transparency1 bypass that exception and use WCAG luminance83 against threshold87, returning true. Transparency thus changes this brightness predicate even though both luminance methods themselves depend only on RGB.

The initialized color.test.ts assertions retain both cases. No RGB-only normalization or upstream fix is applied. Automatic and transparent constants sharing 0xffffffff are preserved as deliberate role aliases, not classified as an error.


## CALC-113: ComplexColor equality and hashing use different state fields

Status: original field behavior retained; potential equality/hash invariant violation, no upstream defect claim.

Pinned docmodel/source/color/ComplexColor.cxx operator== compares representation, three components, system type, last Color, theme index and transformation sequence. It omits final Color and theme usage. getHash includes final Color, but omits theme index and usage.

Two initialized RGB values with identical components and transformations compare equal after only one final Color is changed, while their field-based hashes can differ. This may conflict with equal-key hash requirements if such states enter the same hashed container. Different theme indices can compare unequal while sharing a hash; that collision alone is valid.

ComplexColor.test.ts preserves these cases, including usage-only equality/hash stability. No fields are added to equality or removed from hashing. Browser logical hashes deliberately reuse the existing scalar binding and do not certify binary std::hash<double>/size_t results; the source field mismatch exists independently of that language adaptation. Native theme/UNO consumers still require further integration review.

## CALC-114: XMLFontAutoStylePool Add returns empty for a new entry

Status: original return behavior retained; no upstream defect claim.

Pinned `xmloff/source/style/XMLFontAutoStylePool.cxx` initializes `sPoolName` to
empty in `XMLFontAutoStylePool::Add`. The existing-entry branch assigns the
stored name. The new-entry branch allocates and registers `sName`, but does not
assign it to `sPoolName` before the final return. Consequently the first Add
returns empty, the next identical Add returns the stored name, and Find can
read that name immediately after insertion. This looks surprising for an API
returning the assigned name, although callers that ignore Add and use Find
are unaffected. Preserve the source behavior and exercise both paths; the
browser property boundary registers then looks up the actual entry.

The same pool deliberately compares symbol encoding separately from all
non-symbol encodings. Full style/family/pitch values participate in its key,
while different non-symbol encodings compare equivalent. Preserve this source
rule and the source encoding export, which writes only `x-symbol`.

## CALC-115: shadow PutValue ignores IsTransparent and most extraction failures

- Upstream: `editeng/source/items/frmitems.cxx`, `SvxShadowItem::PutValue`, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: `QueryValue` publishes both packed Color transparency and IsTransparent. Put reads IsTransparent but commits only Location, ShadowWidth and packed Color, so changing only the flag does not change the stored Color alpha. Non-location member extraction results and full ShadowFormat extraction results do not replace the initial success result; an incompatible Any can therefore return true and commit the queried state. A conversion query narrows width through signed short before conversion back, so even a failed field extraction can change a large stored width.
- Source example: an opaque shadow remains opaque after a successful IsTransparent=true write. Width65535 queried in mm100 becomes115596, narrows to-15476, converts back to-8774twips and stores uint16 value56762 even when the incoming width Any has the wrong type.
- Status: suspicious behavior or legacy contract, not a confirmed upstream bug. Preserve the original path and verify it with actual shared Any values; no corrective normalization.
- Local evidence: `apps/office/src/editeng/source/items/native-shadow-item.test.ts`, `apps/office/src/editeng/source/items/frmitems.shadow.ts`. Native localized presentation, raw boolean bytes and full document integration remain outside this record.

## CALC-116: SvxLineItem style member overlaps the conversion flag

- Upstream: `include/editeng/memberids.h` defines MID_LINE_STYLE0x90; `include/svl/poolitem.hxx` defines CONVERT_TWIPS0x80. `editeng/source/items/frmitems.cxx`, SvxLineItem::PutValue strips the conversion bit before switching on the member, including its MID_LINE_STYLE case. Pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: after byte conversion and removing0x80, the member is at most0x7f. The MID_LINE_STYLE0x90 branch therefore cannot be selected; passing0x90 selects unsupported0x10 and returns false. For a numeric Any, the source allocates a new zero-width border before rejecting the member. An absent-line scalar QueryValue returns true with untouched Any, whereas the same unsupported member on a present line returns false.
- Status: suspicious identifier/control-flow overlap, not a confirmed upstream bug. Preserve the failed style write and the observable allocation. Source-fold the unreachable style mutation instead of introducing a dead branch or fake test provider.
- Local evidence: `apps/office/src/editeng/source/items/native-line-item.test.ts`, `apps/office/src/editeng/source/items/frmitems.line.ts`. Complete BoxItem Any and broad native document behavior remain separately unverified.

## CALC-117: page descriptor name is omitted from copy and equality

- Upstream: `include/svx/pageitem.hxx` and `svx/source/items/pageitem.cxx`, SvxPageItem copy constructor/operator==, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: the class stores descriptor name, numbering type, landscape and usage. The copy constructor copies only the three latter fields, leaving the name default-empty. Equality also ignores the name. Native GetPresentation reads the name, so copying can change later presentation text despite value equality.
- Status: possibly intentional auxiliary presentation state, not a confirmed defect. Preserve omission and do not invent a name getter or copy fix. The existing browser noarg state projection observes the actual fields separately from native typed Any.
- Local evidence: `apps/office/src/svx/source/items/pageitem.test.ts`, `apps/office/src/sc/source/core/data/pageattr.test.ts`; actual shared item-set copy retains the same omission. Native localized presentation is still pending.

## CALC-118: page numbering admission has no matching lower-bound presentation guard

- Upstream: `svx/source/items/pageitem.cxx`, SvxPageItem::PutValue and GetNumberingDescription, same pinned commit.
- Observation: PutValue accepts an extracted signed32 numbering value and casts to the fixed signed16 SvxNumType, including-1. GetNumberingDescription checks only `eNumType <= NUMBER_NONE` before indexing its six-entry classic-name array with that value; it has no explicit nonnegative check.
- Status: source-level suspicious invalid-data path, not a reproduced native runtime failure. Preserve the defined Put/Query behavior; do not execute/simulate undefined native array memory access or assert a specific crash outcome. Localized presentation/numbering services remain unported.
- Local evidence: `apps/office/src/svx/source/items/pageitem.test.ts` verifies negative admission and query only. The native source audit is the evidence for the unported presentation path.

## CALC-119: set-item rvalue constructor copies its named argument

- Upstream: `svl/source/items/sitem.cxx`, `SfxSetItem(sal_uInt16, SfxItemSet&&)`, and `svx/source/items/pageitem.cxx` forwarding constructor, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: the Svx wrapper forwards `std::move(_pSet)`, but the base initializes `maSet(pS)`. A named rvalue-reference parameter is an lvalue expression, so this selects the `SfxItemSet` copy constructor; it does not move or reset the original set. This looks surprising for the rvalue overload and may be intentional or an overlooked copy optimization.
- Status: source-level ownership/copy observation, not a confirmed defect or memory failure. Preserve the actual copy behavior. Both erased argument categories share the same ordinary JS copy path; do not infer a move operation from the signature, port native reference counting, or add a memory manager.
- Local evidence: `apps/office/src/svl/source/items/sitem.ts`, `apps/office/src/svl/source/items/sitem.test.ts`, `apps/office/src/sc/source/core/data/pageattr.test.ts` verify independent copies with retained input pool/parent/states and unchanged source. No native compiler or memory probe is used.

## CALC-120: an all-zero slot package rescans its empty map on every access

- Upstream: `svl/source/items/itempool.cxx`, `ItemInfoPackage::getSlotIDToWhichIDMap`, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: the implementation fills its cache whenever `maSlotIDToWhichIDMap.empty()`, inserting only entries with nonzero SlotID. If every slot is zero, the map remains empty and each later call scans the metadata again. The comment says it will be filled only once, but no separate initialized marker exists. The returned map identity and lookup results remain stable.
- Status: source-level possible redundant-work/cache concern, not a confirmed defect. Preserve repeated reads and the same empty map; do not introduce an initialized flag or change package semantics.
- Local evidence: `apps/office/src/svl/source/items/iteminfo.test.ts` counts actual static-entry reads across empty/nonempty cache calls; `apps/office/src/svl/source/items/itempool.ts` follows the source empty-map condition. No native performance, compiler or memory probe is used.

## CALC-121: namespace QName caches survive table changes and cold/hot unknown outputs differ

- Upstream: `xmloff/source/core/namespacemap.cxx`, assignment/Add/AddIfKnown and GetKeyByQName/GetQNameByKey, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: assignment replaces namespace tables but leaves destination QName caches; Add/AddIfKnown also do not invalidate them. A cached generated QName can retain an old prefix after a new alias becomes canonical. A cached parsed name can retain its old key while its URI output is read from the replacement reverse table. New copy construction starts with empty caches. For an unknown/nonnamespace/xmlns prefix, a cold parsed name leaves a provided URI output untouched; a cache hit assigns the key lookup result, commonly an empty string.
- Status: possibly intentional cache-lifetime assumptions or surprising output contracts, not a confirmed defect. Preserve exact lookup/cache/write paths; do not add invalidation or normalize cold outputs.
- Local evidence: `apps/office/src/xmloff/source/core/namespacemap.test.ts` exercises stale assignment/alias cache values and independent cold/hot output witnesses.

## CALC-122: Add returns requested URI resolution when an existing prefix blocks insertion

- Upstream: same file/commit, `SvXMLNamespaceMap::Add`.
- Observation: the method resolves the requested URI key before testing prefix existence. If the prefix already exists, it leaves that prefix mapping unchanged but returns the resolved key for the requested URI, including UNKNOWN for a new URI; that can differ from GetKeyByPrefix on the same prefix.
- Status: source-level surprising return contract, not a confirmed bug. Preserve the returned key and unchanged tables; do not turn Add into replacement or return the existing-prefix key.
- Local evidence: the shared namespace-map test uses independent existing/new URI witnesses.

## CALC-123: automatic namespace keys can reach reserved marker values

- Upstream: same file/commit, `SvXMLNamespaceMap::Add_`, plus reserved markers in `include/xmloff/namespacemap.hxx`.
- Observation: automatic allocation starts at0x8000 and increments an unsigned16 key until a free reverse-map key is found. It does not skip XMLNS65533/NONE65534/UNKNOWN65535 marker values. Explicit Add rejects NONE, yet auto allocation can produce it.
- Status: source-level capacity/identity concern, not a native memory failure or confirmed defect. Preserve the logical key rule. A bounded JS fixture fills explicit keys0x8000through65533 once, then checks the single automatic scan reaches NONE and subsequent name resolution follows the defined release fallbacks. This checks identifiers, not native allocation or memory management. Full key-space exhaustion and its nonterminating source search are not executed or simulated.
- Local evidence: `apps/office/src/xmloff/source/core/namespacemap.test.ts`; no native compiler, sanitizer, hash-table implementation or memory probe.

## CALC-124: attribute Add4 accepts an unresolved namespace while Set4 rejects it

- Upstream: `xmloff/source/core/SvXMLAttrCollection.cxx` at pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`, four-string AddAttr and SetAt overloads, with namespace-map Add semantics from CALC-122.
- Observation: an existing prefix bound to a different URI can make Add return UNKNOWN. AddAttr still appends an attribute with this key and returns true, so namespace/prefix queries return empty. SetAt explicitly returns false on that same key and preserves the previous attribute.
- Status: surprising source-level asymmetry, not a confirmed upstream defect. Preserve both behaviors; do not silently reject Add or repair/rebind the namespace.
- Local evidence: `apps/office/src/xmloff/source/core/xmlcnimp.test.ts`, conflict and nonmutation witnesses.

## CALC-125: removed XML attributes leave namespace history affecting equality

- Upstream: the same pinned collection file, Remove and operator==.
- Observation: Remove erases only the ordered attribute vector. Namespace-map entries remain, and equality compares that map as well as attributes. Removing all qualified attributes therefore leaves a count-zero collection unequal to a fresh empty one. Adding a same-URI prefix alias also changes the canonical prefix reported for earlier attributes through their stored key.
- Status: observable historical state, possibly deliberate; not a confirmed defect. Preserve unpruned namespace tables, alias semantics and source equality.
- Local evidence: `apps/office/src/xmloff/source/core/xmlcnimp.test.ts`, retained-history/copy and alias witnesses.

## CALC-126: brush100percent transparency retains alpha1

- Upstream: pinned `editeng/source/items/frmitems.cxx`, lcl_PercentToTransparency, TransparencyToPercent and SvxBrushItem color-transparency members.
- Observation: the helper deliberately uses0xfe and documents that0xff must not be returned. Writing100percent produces alpha1, so the fully-transparent member remains false and the non-graphic isUsed test remains true, while reading the percentage returns100.
- Status: surprising reserved-marker behavior, not a confirmed defect. Preserve integer truncation, signed8 conversion and Color alpha assignment rather than changing the scale to255 or rounding differently.
- Local evidence: `apps/office/src/editeng/source/items/native-brush-color.test.ts`, percentage/flag witnesses; no native compiler or memory probe.

## CALC-127: a const brush getter can change hash while equality stays true

- Upstream: pinned `include/editeng/brushitem.hxx` getComplexColor updates final color from GetColor; `editeng/source/items/frmitems.cxx` brush hash includes ComplexColor. See CALC-113 for native ComplexColor equality/hash field differences.
- Observation: two copied color brushes initially compare equal and have identical field hashes. Calling getComplexColor on only one can change its ComplexColor final color and hash, while equality remains true because final color is omitted from that comparison. Calling the getter on both synchronizes their final-color states.
- Status: source-level const/getter/hash invariant concern, not a confirmed upstream defect or claim of portable native binary hash values. Preserve the side effect and original field folds; do not alter shared ComplexColor equality/hash or make copy construction invoke the getter.
- Local evidence: explicit getter/hash regression in `apps/office/src/editeng/source/items/native-brush-color.test.ts`; only logical JS values and source field rules are checked.

## CALC-128: disabling automatic escapement retains a near-marker manual offset

- Upstream: pinned `editeng/source/items/textitem.cxx`, SvxEscapementItem::PutValue MID_AUTO_ESC; `include/editeng/escapementitem.hxx` declares ordinary33/-8, height58 and automatic±14000 markers.
- Observation: enabling automatic mode uses the current offset sign (zero becomes positive) without changing proportional height. Disabling automatic mode changes±14000to±13999 by one unit, preserving height and sign. It does not restore the ordinary33/-8 offset or the mode-setter height58. Non-marker offsets remain unchanged.
- Status: surprising distinction between mode setter and automatic property transition, not a confirmed upstream defect. Preserve source behavior and shared Any2Bool failure fallback; do not substitute font metrics, ordinary script percentages or off0/100 values.
- Local evidence: `apps/office/src/editeng/source/items/native-escapement.test.ts`, automatic/manual transition witness with literal source values; no native compiler or memory probe.

## CALC-129: kerning unit query narrows converted distance back to signed16

- Upstream: pinned `editeng/source/items/textitem.cxx`, SvxKerningItem::QueryValue; original common integral twip-to-mm100 conversion.
- Observation: the stored signed16 twip value is converted to mm100, then explicitly cast back to signed16 before Any insertion. A valid stored32767twips becomes57797mm100 before narrowing, yielding queried-7739; stored-32768twips yields queried7737. Query does not mutate storage, clamp/saturate or widen to a32bit Any. Practical formatting ranges may avoid the boundary.
- Status: surprising source transport overflow, not a confirmed upstream defect. Preserve integral rounding, explicit short narrowing and original16bit transport; do not fix the source by saturating or widening the property.
- Local evidence: `apps/office/src/editeng/source/items/native-text-spacing.test.ts`, literal original boundary/half-rounding queries; no native compiler or memory probe.

## CALC-130: script-hint property accepts values outside its localized label table

- Upstream: pinned `editeng/source/items/textitem.cxx`, SvxScriptHintItem::PutValue/QueryValue/GetValueText; native ScriptHintType has5declared values0..4.
- Observation: the property setter extracts any unsigned16 value and constructs the enum without a0..4range check. For example5or65535is accepted and queried unchanged. GetValueText later indexes a5entry translated-label array with `.at(static_cast<size_t>(eValue))`, so such stored values would reach an out-of-range checked lookup if localized presentation is requested.
- Status: source-level admission/presentation mismatch, not a confirmed upstream defect. Preserve numeric value acceptance and transport; do not silently clamp/reject based on the label table or introduce a fake label fallback. Localized presentation itself is deferred.
- Local evidence: `apps/office/src/editeng/source/items/native-text-modes.test.ts`, arbitrary unsigned16 hint round trip; the native presentation consequence is inspected in source only, not compiled/executed.

## CALC-131: equal line-spacing items can hash differently due to inactive fields

- Upstream: pinned `editeng/source/items/paraitem.cxx`, SvxLineSpacingItem::operator== and hashCode.
- Observation: equality ignores absolute height when the absolute rule is Auto, and ignores inactive proportional/additive values. Hashing folds all five stored fields. Default-height200 and default-height0 items therefore compare equal in Auto/Off state while their logical field hashes differ.
- Status: source equality/hash invariant concern, not a confirmed defect or portable binary hash claim. Preserve active-field comparison and all-field hashing.
- Local evidence: `apps/office/src/editeng/source/items/native-line-spacing.test.ts`, independent default heights and complete copied-state witnesses.

## CALC-132: unknown line-spacing property members can normalize state successfully

- Upstream: the same pinned file, SvxLineSpacingItem::QueryValue and PutValue default member branches.
- Observation: an unknown query member reports a diagnostic but returns true without changing its output. PutValue first projects current state to the two-short descriptor; an unknown member retains successful extraction and applies that descriptor. For example Auto/Off with stored height777 becomes stored height100, even though the input Any was not used.
- Status: surprising successful normalization, not a confirmed defect. Preserve return values, ignored input and state changes; do not replace the native diagnostic branch with false.
- Local evidence: `apps/office/src/editeng/source/items/native-line-spacing.test.ts`, unknown-member query preservation and write normalization.

## CALC-133: negative line-spacing heights convert differently by mode

- Upstream: the same pinned file, SvxLineSpacingItem::PutValue LEADING versus FIX/MINIMUM conversion order.
- Observation: LEADING converts the signed short distance. FIX/MINIMUM first assign the same short into unsigned16 line height and then convert. A descriptor height-1mm100 remains-1twip in LEADING but converts wrapped65535mm100 to37154twips in FIX.
- Status: surprising source cast-order consequence, not a confirmed defect. Preserve signed versus unsigned conversion order and short storage rather than rejecting or saturating negative input.
- Local evidence: `apps/office/src/editeng/source/items/native-line-spacing.test.ts`, real typed descriptor conversion witnesses; no native compiler or memory probe.

## CALC-134: non-ISO Kurdish fallback conditions spell the language krm

- Upstream: pinned `i18nlangtag/source/languagetag/languagetag.cxx`, non-ISO LanguageTag::getFallbackStrings branch.
- Observation: Latin-script legacy ku fallbacks test the language string krm, while the ISO branch and language tables use kmr for Northern Kurdish. Thus these particular extra ku candidates are added for krm-Latn and are absent for the corresponding kmr-Latn input. Other language/country fallbacks still apply.
- Status: suspected transposition, not a confirmed defect. Preserve the source spelling and order instead of silently changing it to kmr.
- Local evidence: `apps/office/src/editeng/source/items/native-tab-values.test.ts`, literal fallback sequences over decomposed source fields; no native compiler or ICU implementation.

## CALC-135: inserting a tab item into itself removes alternating entries

- Upstream: pinned `editeng/source/items/paraitem.cxx`, SvxTabStopItem::Insert(const SvxTabStopItem*).
- Observation: the first pass removes matching target positions while its index and Count both refer to the live source. If source and target are the same item, removing a tab shifts the next tab before the incremented index. Self-insertion of positions1,2,3,4 therefore retains2,4; the second pass cannot restore the erased entries.
- Status: source aliasing concern, not a confirmed defect. Preserve both live passes; do not silently clone the input or turn self-insertion into a no-op.
- Local evidence: `apps/office/src/editeng/source/items/native-tab-item.test.ts`, literal self-merge witness; no native compiler or memory probe.

## CALC-136: tab count narrowing can hide values from equality but retain them in hashing

- Upstream: pinned `include/editeng/tstpitem.hxx` Count and GetPos return unsigned16; `editeng/source/items/paraitem.cxx` equality loops over Count while hashCode iterates the complete vector.
- Observation:65536stored tabs narrow to Count0 and can compare equal to an empty item with the same default distance, while hashes differ. Index65535 also collides with SVX_TAB_NOTFOUND: insertion at that existing position cannot remove it first, so the position-only vector rejects the replacement. Copy construction still copies every stored entry.
- Status: source width/invariant concern, not a confirmed defect or portable binary hash claim. Preserve the original narrowing, sentinel and loop domains instead of clamping size or changing equality.
- Local evidence: `apps/office/src/editeng/source/items/native-tab-item.test.ts`, initialized65536entry vector and actual typed query; no undefined index access, native compiler or memory probe.

## CALC-137: BlockLine paragraph adjustment falls back to Left

- Upstream: pinned `include/editeng/adjustitem.hxx` SetAdjust/GetAdjust and `editeng/source/items/paraitem.cxx` constructor/PutValue.
- Observation: SvxAdjust declares BlockLine4, but SetAdjust assigns six primary bits only for Left,Right,Block,Center,ParaStart,ParaEnd. BlockLine therefore leaves all six false and GetAdjust returns Left. The property setter admits0..6, so4succeeds and queries0. End/other initialized int values also have the direct-setter Left fallback.
- Status: surprising declaration/storage mapping, not a confirmed defect. Preserve source flags/fallback rather than retain a browser-only BlockLine-to-justify implementation.
- Local evidence: `apps/office/src/editeng/source/items/native-adjust-item.test.ts` and real Writer ODT alignment regression, no native compiler/probe.

## CALC-138: failed paragraph spacing property extraction writes minus one successfully

- Upstream: pinned `editeng/source/items/paraitem.cxx`, SvxAdjustItem::PutValue numeric spacing members.
- Observation: every spacing branch initializes a signed short to-1 and ignores the extraction result before calling the setter. A boolean/empty Any therefore returns true while storing65535in unsigned word-spacing fields, or-1in signed letter-spacing/glyph-scaling fields. Query of unsigned word65535 is signed short-1. There is no property range check.
- Status: surprising failed-extraction mutation, not a confirmed defect. Preserve initialization, cast order and successful return rather than reject or keep prior values. Direct setters retain declared-width conversions.
- Local evidence: `apps/office/src/editeng/source/items/native-adjust-item.test.ts`, actual typed Any failures and all seven numeric members.

## CALC-139: default spelling invalid-end marker wraps on insertion

- Upstream: pinned `editeng/source/editeng/edtspell.cxx`, WrongList constructor and TextInserted.
- Observation: default invalid interval is [0, size_t max]. Inserting one unit at position1 follows invalid-end >= position and adds the length without a sentinel check, producing unsigned64 zero for invalid-end while retaining invalid-start0. There are no spelling ranges in this example.
- Status: surprising unsigned sentinel arithmetic, not a confirmed defect. Preserve the original branch and unsigned arithmetic; do not clamp or reinterpret the marker.
- Local evidence: `apps/office/src/editeng/source/editeng/native-wrong-list.test.ts`; source-derived literal assertions without native compiler/probe.

## CALC-140: spelling-range split retains the original insertion loop limit

- Upstream: pinned `editeng/source/editeng/edtspell.cxx`, WrongList::TextInserted.
- Observation: the loop captures the original vector size. Splitting a range inserts before it and increments the index inside the branch as well as at loop end. With [1,7] and [10,12], insertion of3separator units at5 yields [1,5], [6,10], [10,12]; the original trailing range is not shifted because its new index reaches the captured limit. The second split start is position+1, independently of inserted length.
- Status: suspicious captured-bound/split behavior, not a confirmed defect. Preserve both the limit and increments and record the result rather than repairing upstream semantics.
- Local evidence: `apps/office/src/editeng/source/editeng/native-wrong-list.test.ts`.

## CALC-141: replacing an item set from itself clears its direct values

- Upstream: pinned `svl/source/items/itemset.cxx`, SfxItemSet::Set.
- Observation: Set clears the destination before examining the source. When both references identify the same set, its direct values disappear and the operation may return false. The returned flag describes subsequent insertions rather than the initial clear. Inherited SET values may still be copied by the deep path when a parent exists.
- Status: surprising self-assignment and return behavior, not a confirmed defect. Preserve the ordering; do not add a self-assignment shortcut.
- Local evidence: `apps/office/src/svl/source/items/native-itemset-set-holder.test.ts`.

## CALC-142: URL field Name is copied but excluded from equality and hashing

- Upstream: pinned `include/editeng/flditem.hxx` SvxURLField m_Name/GetName/SetName and `editeng/source/items/flditem.cxx` SvxURLField::operator==/hashCode.
- Observation: copy/Clone preserves m_Name (documented as alternative text), but equality compares only format, URL, representation and target frame. Hash uses the same four values. Two fields differing only in Name remain equal; inserting their SvxFieldItem values into the real SfxItemSet can therefore return unchanged and retain the previous Name.
- Status: potentially surprising omitted state, not a confirmed defect. Preserve all copied strings and the literal equality/hash omission; do not add Name to comparison/hash to repair upstream.
- Local evidence: `apps/office/src/editeng/source/items/native-field-values.test.ts`, including independent copies and an actual item-set change-gate assertion. No native compiler/probe or memory test.

## CALC-143: IPAex Mincho search alias is spelled ipaexmimcho

- Upstream: pinned `unotools/source/misc/fontdefs.cxx`, GetEnglishSearchFontName dictionary entry `ipaex\u660E\u671D` maps to `ipaexmimcho`.
- Observation: the English alias differs from the apparent Mincho spelling used by related entries. Native normalization of IPAex明朝 reaches this exact value; correcting the apparent typo would change physical font lookup.
- Status: suspicious spelling, not a confirmed defect. Preserve `ipaexmimcho` exactly; do not change it to a guessed English family.
- Local evidence: complete source dictionary projection and `unotools/source/misc/native-font-names.test.ts`. No native compiler/probe.

## CALC-144: font search dictionary contains conflicting duplicate Chinese keys

- Upstream: pinned `unotools/source/misc/fontdefs.cxx`, static FontNameDictionary initializer in GetEnglishSearchFontName. The literal contains155 rows but153 unique keys.
- Observation: 方正黑体 appears with `fzhei` and later `fzheiti`; 方正楷体 appears with `fzkai` and later `fzkaiti`. A unique-key unordered_map cannot retain both aliases for one search key. Direct native testSingleElement does not cover these conflicts.
- Status: suspicious conflicting initialization, not a confirmed defect. Preserve all literal rows/order in the resource. The browser binding performs sequential unique insertion and retains first values `fzhei`/`fzkai`, without overwriting with later entries or claiming a cross-standard-library constructor-selection guarantee. Other native platform outcomes are not verified; no compiler/probe is introduced to investigate container internals.
- Local evidence: exact source-row audit and `unotools/source/misc/native-font-names.test.ts`, which checks the documented first-insertion choice separately from ordinary dictionary pairs. These two ambiguous mappings do not justify full native-library parity promotion.

## CALC-145: hyphenated font dictionary keys are unreachable after normalization

- Upstream: pinned `unotools/source/misc/fontdefs.cxx`, GetEnglishSearchFontName strips ASCII punctuation except semicolon/parentheses before querying its literal dictionary.
- Observation: literal keys `hg正楷書体-pro` -> `hgseikaishotaipro` and `hg丸ｺﾞｼｯｸ-pro` -> `hgmarugothicmpro` contain ASCII hyphens, which are removed before lookup. Their normalized forms have no dictionary entry, so these inputs return `hg正楷書体pro` and `hg丸ｺﾞｼｯｸpro` instead of the apparent intended English aliases.
- Status: potentially unreachable source entries, not a confirmed defect. Preserve both raw keys and the original preprocessing order. Do not normalize dictionary keys, add aliases or special-case the two inputs.
- Local evidence: complete dictionary/source audit and `unotools/source/misc/native-font-names.test.ts`. No native compiler/probe and no full physical font resolution claim.


## CALC-146: style-index Clear retains the family vectors

- Upstream: pinned `svl/source/items/IndexedStyleSheets.cxx`, IndexedStyleSheets::Clear, Reindex and GetStyleSheetsByFamily; declarations in `include/svl/IndexedStyleSheets.hxx`.
- Observation: Clear invokes the cleanup callback and clears each primary vector slot in insertion order, then clears the primary vector and name map. It does not clear any of the six family vectors. GetNumberOfStyleSheets can therefore return0 while a previously borrowed family vector still contains earlier pointers; adding a new style appends to that stale family vector. Explicit Reindex clears and rebuilds all family vectors.
- Status: suspicious omitted index reset, not a confirmed defect. Preserve the exact omission and explicit rebuild behavior. Observe only styles retained externally, so those native pointers remain valid; do not invent results for dereferencing dangling pointers after actual destruction. JS object references/GC do not recreate native deletion.
- Local evidence: `apps/office/src/svl/source/items/native-indexed-style-sheets.test.ts` and `apps/office/e2e/shared/indexed-style-sheets.spec.ts`, including partial null-slot visibility during callbacks, retained family views and later explicit Reindex. No native compiler/probe or memory-management experiment.

## CALC-147: style search has disabled general visibility filtering

- Upstream: pinned `svl/source/items/style.cxx`, DoesStyleMatchStyleSheetPredicate::Check and SfxStyleSheetIterator constructor/GetSearchMask; flags in `include/svl/style.hxx`.
- Observation: the general bMatchVisibility expression is commented out. A hidden style matching ordinary application flags is still returned. Hidden-only search separately admits IsHidden styles, and any style with the Hidden mask bit also matches. Combining Hidden with Used disables the special Hidden-only term because GetSearchMask restores Used; the remaining mask/usage OR terms apply. AllVisible admits hidden styles as well.
- Status: potentially surprising historical filter behavior, not a confirmed bug. Preserve the exact expression, usage/visibility virtual-call order and AllVisible fast path; do not restore the commented visibility check.
- Local evidence: `apps/office/src/svl/source/items/native-style-iterator.test.ts`, source-derived fixtures over the actual shared index. No native compiler/probe or claim of a native iterator QA port.

## CALC-148: style iterator Find stores a primary index consumed as a family index by Next

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetIterator::Find, operator[] and Next.
- Observation: Find stores the absolute primary-vector position returned by FindPositionsByNameAndPredicate. With the exact All mask and a specific family, Next treats that position as a family-vector index. For primary styles [Char:a, Para:b, Para:c], First/Next returns b/c, but Find(b)/Next returns b/null. The predicate path uses absolute positions consistently and returns c after Find(b).
- Status: suspicious mismatch of index spaces, not a confirmed defect. Preserve Find and Next assignments and path selection; do not translate Find results into family offsets or reset cursors on failed searches.
- Local evidence: `apps/office/src/svl/source/items/native-style-iterator.test.ts` and `apps/office/e2e/shared/style-iterator.spec.ts`. These are source-derived observations; full production stylesheet/pool construction is still pending.

## CALC-149: style iterator fast-path Count narrows through uint16

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetIterator::Count and First; declared Count return type is sal_Int32 in `include/svl/style.hxx`.
- Observation: trivial all-family and exact-All family counts cast collection size to sal_uInt16 before returning it as sal_Int32. The predicate count does not use that narrowing. A real index containing 65536 same-family matching styles therefore produces Count=0 and First=null on either fast path, while a filtered iterator produces Count=65536 and a non-null First.
- Status: potentially unintended historical narrowing, not a confirmed bug or a claim that all document formats allow this many styles. Preserve modulo-65536 conversion only where the source applies it.
- Local evidence: `apps/office/src/svl/source/items/native-style-iterator.test.ts`, with 65536 distinct actual indexed caller identities and OUString names. No native binary, allocator or memory-sanitizer experiment.

## CALC-150: style-pool addition traverses the destination index

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetBasePool::operator+=, AddStyleSheetCallback and the pool copy constructor.
- Observation: operator+= checks that argument r differs from this, but invokes ApplyToAllStyleSheets on this->pImpl->mxIndexedStyleSheets rather than r's collection. Its callback calls this->Add. A newly constructed empty destination therefore visits no styles even when r is nonempty; the copy constructor creates an empty index and delegates to this operation. For a nonempty destination the callback can modify the same collection being traversed, so no defined mutation result is assumed here.
- Status: suspicious source-side destination/argument mismatch, not a confirmed defect. Preserve it when implementing the pool; do not silently change traversal to r or assign a result to invalidated native iterators.
- Local evidence: task171 first recorded the pinned source analysis. Task173 implements actual core pool owners and checks empty-destination copy/assignment in `apps/office/src/svl/source/items/native-style-model.test.ts`. A throwing native virtual copy factory is also checked: the exception exits before an invalidated traversal advances. No normal nonempty-destination iterator result, complete UNO pool implementation or native runtime probe is claimed.

## CALC-151: merged pool ranges remain cached after replacing the secondary chain

- Upstream: pinned `svl/source/items/itempool.cxx`, SfxItemPool::GetMergedIdRanges and SetSecondaryPool; pool-only SfxItemSet construction in `svl/source/items/itemset.cxx`.
- Observation: GetMergedIdRanges computes only while maPoolRanges is empty. SetSecondaryPool changes master/secondary links without clearing this cache. After first computing ranges for pools [10..12]+[1..2], replacing the secondary with [20..22] leaves GetMergedIdRanges and subsequently constructed pool-only item sets at [1..2,10..12]. Default/slot lookup follows the new live chain and can resolve20..22 despite those old ranges.
- Status: potentially surprising cache lifetime/precondition, not a confirmed defect; callers may be expected to freeze chain topology before constructing sets. Preserve the absence of invalidation and ordinary copied range-value semantics. Do not add an automatic cache reset or infer native metadata from browser snapshot defaults.
- Local evidence: `apps/office/src/svl/source/items/native-pool-chain.test.ts` and `apps/office/e2e/shared/pool-chain.spec.ts`, real registered metadata packages, shared pools and item sets. Source-derived cases; no native compiler/probe or new memory manager.

## CALC-152: base style copy retains the source pool pointer when added to another pool

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetBase copy constructor, SfxStyleSheetBasePool::Create(const SfxStyleSheetBase&) and Add.
- Observation: the base copy constructor retains r.m_pPool, and the default copy factory simply constructs that base copy. Add stores the copy in the destination index without rebinding its pool pointer. With actual base pools A/B, B.Add(aStyleFromA) therefore stores a different style whose GetPool still returns A. Subsequent style operations use A for parent/name validation, notifications and lazy item-set creation.
- Status: suspicious cross-pool ownership contract, not a confirmed defect; derived factories may intentionally override it. Preserve the original pointer and default factory rather than silently rebinding to the index owner.
- Local evidence: actual core owners in `apps/office/src/svl/source/items/native-style-model.test.ts`. Full derived style/UNO pool behavior remains unimplemented; no native probe.

## CALC-153: base Make stores a new style without a creation notification

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetBasePool::Make and StoreStyleSheet; descriptive comment in `include/svl/style.hxx`.
- Observation: the header comment promises a StyleSheetCreated notification from Make, but the actual implementation only calls Create and StoreStyleSheet, and StoreStyleSheet only adds to the index. There is no current StyleSheetCreated enum member in hint.hxx. Successful rename does emit StyleSheetModifiedExtended.
- Status: likely stale explanatory comment or intentional silent creation, not a confirmed defect. Preserve silent Make/Insert storage; do not invent a creation hint or substitute another ID.
- Local evidence: actual listener over actual pool creation/rename in `apps/office/src/svl/source/items/native-style-model.test.ts` and `apps/office/e2e/shared/style-model.spec.ts`.

## CALC-154: Add reparents existing children away from the replaced style

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetBasePool::Add, Remove and ChangeParent.
- Observation: Add's comment describes recreating a style and reconnecting its children, but Add first calls Remove. Remove immediately changes matching children's parent to the old style's parent before broadcasting Erased. Add then inserts the replacement and broadcasts Changed without restoring those child links. Replacing a root style therefore leaves its former children with an empty parent, rather than the replacement's name.
- Status: suspicious replacement/description mismatch, not a confirmed defect or a claim about overriding derived factories. Preserve child Modified then old Erased then new Changed order and the resulting core parent values.
- Local evidence: actual target/source core style pools in `apps/office/src/svl/source/items/native-style-model.test.ts`; no fake provider or native runtime experiment.

## CALC-155: style-pool destruction emits Dying before and after clearing

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheetBasePool destructor, and `svl/source/notify/SfxBroadcaster.cxx`, SfxBroadcaster destructor.
- Observation: the pool destructor first broadcasts Dying and quietly clears its index. The inherited broadcaster destructor then broadcasts another Dying before detaching listeners. A retained listener therefore sees the same pool with populated primary index on the first notification and empty primary index on the second.
- Status: potentially surprising duplicate lifecycle notification, not a confirmed defect; derived/base destruction phases may intentionally differ. Preserve both notifications and their index-state order, without adding an idempotent disposed flag or collapsing them.
- Local evidence: actual core pool/listener in `apps/office/src/svl/source/items/native-style-model.test.ts` and `apps/office/e2e/shared/style-model.spec.ts`. Explicit Dispose binds native destructor execution; JS GC owns physical storage and no reference-count lifetime engine is recreated.

## CALC-156: shared style-pool copy factory slices to the base style

- Upstream: pinned `include/svl/style.hxx`, SfxStyleSheetPool uses the base Create overloads and overrides only the field factory; `svl/source/items/style.cxx`, base copy factory and Add.
- Observation: Make on SfxStyleSheetPool creates SfxStyleSheet, but Add uses the inherited Create(const SfxStyleSheetBase&) and constructs SfxStyleSheetBase. The stored replacement therefore lacks listener/broadcaster roles despite living in a derived pool. Explicit SfxStyleSheet copy construction separately copies all three native bases.
- Status: suspicious inherited factory asymmetry, not a confirmed defect; derived consumers may avoid this path or override it. Preserve slicing, and do not assign a supported result to later invalid static parent casts involving the sliced object.
- Local evidence: actual shared pools and styles in `apps/office/src/svl/source/items/native-style-sheet.test.ts`; no fake provider or native probe.

## CALC-157: removing a retained parent can leave the child subscribed to it

- Upstream: pinned `svl/source/items/style.cxx`, base-pool Remove/ChangeParent and SfxStyleSheet::SetParent.
- Observation: Remove erases the parent from the index before calling ChangeParent. The child changes its stored parent through SetParent, but the derived old-parent lookup now finds no object and skips EndListening. If the removed parent is held alive externally, its broadcasts still reach the child despite the cleared parent name. Final parent destruction detaches the remaining subscription.
- Status: potentially surprising retained-parent notification link, not a confirmed defect. Preserve removal/reparent/lookup ordering and the missing-parent guard rather than retaining an invented old lookup pointer.
- Local evidence: actual externally held parent/child owners and forwarded hints in `apps/office/src/svl/source/items/native-style-sheet.test.ts`.

## CALC-158: constructor parent name does not create a subscription

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheet field constructor and SetParent.
- Observation: construction passes the parent name only into the base style fields. It does not StartListening to that parent. A later SetParent with the same name returns early and also does not attach. Changing to another value and back does establish the ordinary notification chain.
- Status: potentially caller-dependent initialization behavior, not a confirmed defect or claim about later Calc overrides. Preserve stored name versus subscription state; do not silently subscribe during construction.
- Local evidence: actual shared factory/parent/style instances in `apps/office/src/svl/source/items/native-style-sheet.test.ts`.

## CALC-159: reentrant pool clearing can precede parent subscription rebinding

- Upstream: pinned `svl/source/items/style.cxx`, SfxStyleSheet::SetParent invokes base SetParent before its old/new parent lookups; the base broadcasts Modified synchronously.
- Observation: a pool listener can Clear the index during that Modified callback while external references keep all styles alive. The base has already stored the new parent name, but both derived lookups can then fail: the old subscription remains and no new subscription is created. No cached parent pointers bridge the callback.
- Status: potentially surprising reentrant ordering, not a confirmed defect. Preserve the broadcast-before-lookups order and both null guards. Do not infer outcomes for invalid cyclic graphs or dead style pointers.
- Local evidence: actual pool Clear callback with retained owners in `apps/office/src/svl/source/items/native-style-sheet.test.ts`; this is a source-derived scenario, not a native memory or sanitizer experiment.

## CALC-160: first user-default construction saves metadata before creating the entry

- Upstream: pinned `svl/source/items/itempool.cxx`, impCreateUserDefault, ItemInfoUser constructor and SetUserDefaultItem.
- Observation: impCreateUserDefault inserts the original ItemInfo into maUserItemInfos before allocating/constructing ItemInfoUser. If the value clone/construction throws, maItemInfos still contains the original entry while override bookkeeping already exists. The replacement path instead constructs a new entry before assigning it and deleting the previous user entry.
- Status: potential first-insertion exception-safety issue, not a confirmed defect. Preserve statement ordering; do not add a rollback absent from upstream. No normal post-first-failure cleanup/lifetime outcome is claimed.
- Local evidence: pinned source audit. `apps/office/src/svl/source/items/native-user-defaults.test.ts` tests the defined replacement-clone failure path, where the previous user metadata/value remains intact; it does not claim a native first-failure cleanup test or run a compiler/memory probe.

## CALC-161 — Duplicate SAX attributes are retained during manifest property export

- Source: `comphelper/source/xml/attributelist.cxx` (`AttributeList::AddAttribute`) and `package/source/manifest/ManifestExport.cxx` (root property scan and file-entry loop), pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: duplicate-name assertion is commented out with an upstream TODO noting test failures. Root scanning stops after a complete path/media/version triplet,but file-entry emission traverses every property. Repeated Version properties can therefore retain the initial document version while emitting duplicate version attributes in the entry.
- Status: suspicious source case,not a confirmed defect for valid native package producers. Preserve original ordered list/events and do not deduplicate or rewrite values. Literal PropertyValue/AttributeList regressions cover this represented behavior;no native compiler or memory probe is used.

## CALC-162 — Level-two manifest entries do not check root validity

- Source: `package/source/manifest/ManifestImport.cxx`, `ManifestImport::startElement` level1/level2 dispatch, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: an unrecognized root marks its scope invalid,but the level-two file-entry branch calls `doFileEntry` without checking the parent validity. A recognized manifest file entry below a different root can still enter the result vector.
- Status: suspicious source behavior,not a confirmed defect for valid package producers. Preserve the original dispatch and test actual PropertyValue output;do not propagate root invalidity as an invented fix. Native reader parse failures and package admission are separate responsibilities.

## CALC-163 — Manifest namespace conversion searches past an unknown inner binding

- Source: `package/source/manifest/ManifestImport.cxx`, `PushNameAndNamespaces`, `ConvertNameWithNamespace` and `ConvertName`, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: a namespace alias bound to an unrecognized URI in an inner scope returns an empty conversion,so lookup continues to a recognized outer binding instead of stopping at the shadowing declaration. The same conversion also applies a recognized default namespace to unprefixed attribute names. Raw original names remain the final fallback.
- Status: compatibility leniency is plausible;the source explicitly mentions accepting inconsistent older documents. Preserve these cases rather than replacing them with standard namespace-resolution behavior. Literal XML/SAX cases exercise the shared importer;no native compiler or memory probe is used.

## CALC-164 — Withdrawn: recursive package-folder consistency overwrite

- Source: `package/source/zippackage/ZipPackageFolder.cxx`, `ZipPackageFolder::LookForUnexpectedODF12Streams`, pinned commit `9bc445578031fecf56086729d8e4940c77e14d65`.
- Correction: the previous observation omitted the trailing `if (bHasUnexpected) break;` inside the loop. Although a child result is assigned directly, traversal stops as soon as it becomes true. A later consistent folder cannot erase an earlier inconsistency. This was an error in the local port and source interpretation, not a suspected upstream defect.
- The local plain catalog traversal now retains the actual recursive assignment and early exit. Real ZIP-catalog tests reject unexpected root/nested streams regardless of whether consistent folders occur before or after them; pre-ODF12 metadata still reports IsInconsistent without adding the later-version rejection. Native unordered-map bucket ordering and full package/storage-service parity are not claimed.

## CALC-165: Size item HEIGHT extraction failure returns success

- Source: `editeng/source/items/frmitems.cxx`, `SvxSizeItem::PutValue`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: failed signed32 WIDTH extraction returns false;the corresponding HEIGHT branch returns true without changing the height. SIZE struct extraction failure returns false. This may be a historical inconsistency.
- Decision: preserve the distinct return values and unchanged payload;source-derived tests exercise all three real Any paths. Do not normalize failure handling.

## CALC-166: Writer size short extraction can silently reset fields

- Source: `sw/source/core/layout/atrfrm.cxx`, `SwFormatFrameSize::PutValue`, same pinned baseline.
- Observation: percentage and percentage-relation members initialize a signed16 temporary to zero and ignore extraction failure. An incompatible Any can therefore reset the field to zero and return success. Width,height,size and sizing-type members instead check extraction. Writer queries also always convert dimensions,whereas PutValue converts only when requested. Unknown query members return true with unchanged output;unknown put members return false.
- Decision: preserve these source branches and native bool-access preconditions without a compatibility fallback or correction. Actual Any regression tests cover the distinctions;broader document consequences remain unverified.

## CALC-167: Terminal zero-span rich-text attribute has no section start

- Source: `editeng/source/editeng/editobj.cxx`, `EditTextObjectImpl::GetAllSections`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: for nonempty text,an attribute whose start/end both equal paragraph length contributes only the existing final border. Section construction has no section starting at that final border. FindBySectionStart then fails;debug asserts and the ordinary source path returns before swapping output. Previously supplied caller output therefore remains unchanged. No upstream engine-producer reachability or document effect is established.
- Decision: preserve release early return and caller output;do not append a fabricated zero-length end section or clear output on failure. Empty paragraphs still have the original0..0section. Source-derived actual ContentInfo/attribute regression covers the distinction.

## CALC-168: Font fill color does not determine its independent transparency flag

- Source: `vcl/source/font/font.cxx`, `Font::SetFillColor`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: only a changed fill color enters the setter body. A changed transparent color sets mbTransparent=true,while a changed opaque color leaves the flag unchanged. Repeating the same transparent color after SetTransparent(false) therefore retains false. These fields are explicitly marked compatibility state in ImplFont;the asymmetry may be intentional.
- Decision: preserve guarded assignment and independent flag state. Do not derive transparency from current fill color,force false for opaque fill,or apply side effects to no-op assignments. Actual shared Font regressions cover all transitions. No wider renderer/document effect is claimed.

## CALC-169: Font IsSameInstance also accepts equal independent values

- Source: `vcl/source/font/font.cxx`, `Font::IsSameInstance`;`include/vcl/font.hxx`, ImplType;`include/o3tl/cow_wrapper.hxx`, operator==;pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Observation: the method name suggests an identity predicate,but its implementation uses the same cow_wrapper operator== as Font equality. That operator returns same_object OR dereferenced value equality. Independently changed handles that arrive at equal values therefore compare true. This is an unexpected naming contract,not an established upstream defect.
- Decision: preserve the exact value result and correct our earlier identity-only implementation/test. Reuse represented Font equality;do not port C++ reference counting or physical COW merely to reproduce this observable predicate. Other full Font fields remain outside current verified scope.

## CALC-170 — SAX numeric success does not require consuming a number

- Source: `sal/rtl/math.cxx` `stringToDouble`, native QA
  `sal/qa/rtl/math/test-rtl-math.cxx` `test_stringToDouble_bad`, and
  `sax/source/tools/converter.cxx` `Converter::convertDouble` read overloads.
- Observation: malformed inputs such as `garbage` or `.` leave the numeric
  result zero and parsed end at the beginning, with conversion status `Ok`.
  SAX returns success based on status alone, and optional rest retains the
  entire input. A numeric prefix followed by junk also succeeds.
- Status: explicitly source-tested RTL behavior; suspicious only when a
  caller assumes success means a complete valid number. No upstream bug or
  reachable Calc import error is established.
- Port: preserve value, status, consumed end and SAX success/rest behavior.
  Consumers must follow their own upstream checks; no stricter shared parser.

## CALC-171 — document-option comparison ignores a setting and observes a cache

- Source: `sc/inc/docoptio.hxx` `ScDocOptions::operator==` and
  `GetFormulaSearchType`,plus setters in `sc/source/core/tool/docoptio.cxx`.
- Observation: equality omits `bIgnoreLineBreaks`,although copy/reset retain
  it. Equality compares `eFormulaSearchType` directly. Calling the const lazy
  mode getter on only one of two equal Unknown-mode values can make them
  unequal without a setting change;normalizing both restores equality.
- Status: source-observable comparison contract;no claim that a reachable
  consumer loses settings or that upstream intends different behavior.
- Port: preserve both effects;test independent copies and lazy normalization.

## CALC-172 — locale measurement text UK maps to US

- Source: `unotools/source/i18n/localedatawrapper.cxx`
  `mapMeasurementStringToEnum`,and shipped LC_CTYPE measurement fields.
- Observation: only ASCII-case-insensitive metric maps to Metric. All other
  strings,including the UK spelling present in two source locale resources,
  map to US. en_GB itself explicitly uses Metric.
- Status: source policy,possibly intentional;not a demonstrated upstream bug.
- Port: preserve mapping and the original resource values without guessing a
  browser Intl/territory-specific measurement policy.

## CALC-173 — empty qualified fallback matches an empty table fallback

- Source: `i18nlangtag/source/isolang/isolang.cxx`
  `MsLangId::Conversion::lookupFallbackLocale`,BCP47 entry search.
- Observation: Locale Language `qlt` with empty Variant matches the first
  empty `mpFallback` in the BCP47 table,so returns `ca-ES-valencia` rather
  than the final en-US fallback. The condition compares fallback text
  without requiring it to be nonempty.
- Status: source-observable boundary only;full LanguageTag/producer
  reachability and upstream intent are not established. No bug claim.
- Port: preserve this exact result;do not add an empty-string guard.

## CALC-174 — English country table has conflicting and mislabeled rows

- Source: `i18nlangtag/source/isolang/isolang.cxx`
  `aImplIsoLangEngEntries` and the Unicode
  `MsLangId::Conversion::convertIsoNamesToLanguage` overload.
- Observation: `KI` (Kiribati) occurs first with LANGUAGE_ENGLISH_UK and later
  with LANGUAGE_ENGLISH_US. The first-match search returns UK for en/KI;
  the later US row cannot win this table search. Another `NG` row carries the
  comment Sierra Leone, while NG denotes Nigeria and Sierra Leone uses SL.
  Normal en/NG lookup is already intercepted by the earlier main ISO table
  and returns its Nigeria-specific raw ID; en/SL is not resolved by this
  Unicode overload. The separate byte overload may attempt LanguageTag and
  is outside this observation.
- Status: suspicious source table duplication/comment mismatch, not proof of
  intended replacement values or a demonstrated downstream document failure.
- Port: preserve all rows and comments' source context, retain first-match and
  ISO-before-English priority, test en/KI, en/NG and en/SL explicitly. Do not
  deduplicate, reorder or silently replace NG with SL.

## CALC-175 — general language parser consumes only the prefix before NUL

- Source: LibreOffice `LanguageTagImpl::canonicalize` passes UTF8 getStr() to
  liblangtag0.6.8 `lt_tag_parse`; `lt_tag_scanner_new` copies with strdup and
  records strlen. The pinned source/data archives are traced in task193.
- Observation: logical input en followed by embedded NUL and -INVALID reaches
  the library as the C-string prefix en, which can parse and canonicalize to
  en. This is a source-derived outcome, not a native binary observation.
- Status: suspicious input-boundary behavior; no claim of a reachable ODF/XML
  document failure or of the intended policy for embedded NUL.
- Port: preserve this specific parser boundary and test the full logical input.
  Do not truncate unrelated OUString values or raw Locale conversions globally.

## CALC-176 — first language variant prefix is a byte-prefix comparison

- Source: liblangtag0.6.8 `lt_tag_parse_state`, STATE_VARIANT, uses case-insensitive
  prefix-length comparison against the canonicalized partial tag. The pinned
  registry's 1901 variant lists Prefix de; den is a registered language with no
  replacement alias in the shipped supplemental metadata.
- Observation: de is also a byte prefix of den, so den-1901 passes this first-
  variant prefix check. The parser does not require a subtag boundary there.
  Later variant combinations have further exact-prefix/duplicate checks.
- Status: suspicious source-derived acceptance edge; no native execution,
  standards-conformance verdict or demonstrated downstream document effect.
- Port: preserve this acceptance and an independent regression vector rather
  than tightening the comparison to a language/subtag equality check.


## CALC-177 — Unicode extension key spelling changes type acceptance

Source: pinned liblangtag0.6.8 `extensions/lt-ext-ldml-u.c`,
`_lt_ext_ldml_u_lookup_key` and `_lt_ext_ldml_u_lookup_type`;raw forwarding in
`liblangtag/lt-extension.c` and `lt-ext-module.c`. The key lookup compares names
case-insensitively and stores the original token. Type lookup then selects XML
keys with case-sensitive `@name = key`,using that stored raw spelling.
Consequently callback tokens `ca,gregory` succeed,whereas `CA,gregory` fail with
`Unknown -u- extension type: gregory`;a clipped `CA` alone is accepted and emits
`ca`. No intervening forwarding owner lowercases the token. Preserve this
behavior. Evidence is source-derived and replayed in the managed actual
callback;outer LanguageTag fast-path/normalization reachability and executed
native library results are not claimed. Task195.

## CALC-178 — Unicode extension discovers transform-only keys

Source: same pinned `_lt_ext_ldml_u_lookup_key`,the native `lt-xml.c` BCP47 group
order/transform merge and `data/common/bcp47/transform.xml`. Unicode key discovery
scans all seven groups and selects every key without filtering `@extension`.
Thus `m0` from the transform group,whose XML declares `extension="t"`,is accepted
by the u callback,and `m0,ungegn` emits `m0-ungegn`. Its type lookup also omits an
extension filter. The t callback explicitly filters `@extension = 't'`.
Preserve the source lookup;do not silently impose a modern extension namespace
filter. This is a source-derived suspicious boundary,not a standards verdict or
proof of outer LibreOffice document reachability/native execution. Task195.

## CALC-179 — Unicode getter sorting changes a later type lookup

Source: same pinned `_lt_ext_ldml_u_get_tag` sorts `d->tags` in place,while
`_lt_ext_ldml_u_lookup_type` uses the last container and the separately retained
`current_type`. Callback tokens `nu,latn,ca` leave the current family calendar
and last container `ca`. Calling get_tag sorts containers into `ca,nu-latn`.
A subsequent `buddhist` token looks up raw key `nu` in calendar data and fails;
it would succeed before the getter call. Preserve this observable callback
state effect;the getter is not replaced with a nonmutating copy sort.
Tests execute the managed callback sequence;actual full-tag incremental API
reachability and native binary execution remain unproven. Task195.


## CALC-180 — transform fields after a language reject a second key

Source: pinned liblangtag0.6.8 `extensions/lt-ext-ldml-t.c`,
`_lt_ext_ldml_t_parse_tag` STATE_FIELD2. Discovery of a new key here happens only
when the nested tag has no language. Thus normal `en-t-m0-ungegn-x0-private`
is accepted,but `en-t-de-m0-ungegn-x0-private` fails at x0 as an invalid field
value. The same first field works with a nested language;the restriction starts
after its first value. Preserve this branch,without extending field discovery
or sorting fields. Evidence is source-derived plus managed normal-parser and
callback regressions;no native execution or outer LanguageTag reachability
claim. Task196.

## CALC-181 — redundant canonical replacement clears private use

Source: same pinned `liblangtag/lt-tag.c`, `_lt_tag_subtract`, `_lt_tag_replace`
and `_lt_tag_canonicalize`. Both helpers test the privateuse pointer,which the
constructor always creates,even when its string is empty. Searching a redundant
prefix for `zh-cmn-x-FOO` finds zh-cmn with preferred cmn. Subtraction clears the
original private value and replacement copies the preferred tag's empty value;
canonical output is cmn. Preserve this behavior,including the mutation of the
actual tag fields. This differs from ordinary en-x-FOO,which retains FOO when
no redundant replacement occurs. Source-derived evidence,not native binary
execution or a standards verdict. Task196.

## CALC-182 — multi-variant parse can leave a duplicated string cache

Source: same pinned `lt_tag_parse_state` second-variant path explicitly frees
and rebuilds the ALL-filter cache for exact prefix comparison before appending
the variant. `_lt_tag_parse` then appends the whole supplied input string to
that nonempty cache at bail. For a single full parse of sl-rozaj-biske,the first
ALL getter returns sl-rozaj-sl-rozaj-biske. Canonicalization changes filters and
rebuilds from actual fields,producing sl-rozaj-biske. Preserve both the transient
cache value and canonical result;do not silently invalidate it after append.
Evidence is source-derived and replayed in managed tag/Chromium/Worker tests;
no executed native oracle or whole LibreOffice UI effect is claimed. Task196.

## CALC-183 — normal private-use parsing accepts a wildcard token

Source: same pinned `lt_tag_parse_state` PRIVATEUSETOKEN/PRIVATEUSETOKEN2 accepts
any scanner token with length<=8. The scanner admits a standalone asterisk and
allow_wildcard=false only disables the separate wildcard-range dispatch,not
this length branch. Therefore normal x-* parses and canonicalizes to x-*.
Preserve the original normal parser result;do not add an alphanumeric check
absent from this branch. Source-derived managed normal-parser/browser evidence,
not a full outer LanguageTag validity or native execution claim. Task196.

## CALC-185 — ODFF numeric overflow becomes a compiler argument error

Source: pinned LibreOffice `9bc445578031fecf56086729d8e4940c77e14d65`,
`sc/source/core/tool/compiler.cxx`, `ScCompiler::ParseValue` ODFF/OOXML branch.
When RTL parsing reports OutOfRange, the compiler sets IllegalArgument (502)
and still creates the numeric token. The source itself asks why infinity is
not instead accepted and diagnosed by the interpreter. Consequently numeric
`1e999` has a compiler error, while arithmetic `1e308*1e308` reaches interpreter
IllegalFPOperation (503). Preserve this distinction; do not normalize both to
a generic numeric error. Source-derived evidence and real document error
regressions in task200; no native execution or defect verdict is claimed.
CALC-184 belongs to the deferred task197 snapshot and is not reused here.

## CALC-186 — a deleted arithmetic reference can still read cell A1

Source: pinned LibreOffice `9bc445578031fecf56086729d8e4940c77e14d65`,
`sc/source/core/tool/interpr4.cxx`, `PopSingleRef` and `GetDouble` single-ref
branches. `GetDouble` initializes its output address to zero. `PopSingleRef`
sets NoRef for an initialized deleted reference and leaves that address
unchanged. `GetDouble` then still reads the cell at that address through
`GetCellValue`, preserving the previous NoRef error. Thus, on sheet zero,
a deleted reference used in arithmetic can evaluate a dirty A1 even though
the expression ultimately reports NoRef. Final direct-reference resolution
has a separate error guard and does not make this read. Preserve both paths;
do not skip the arithmetic read merely because an error already exists.
Task201 tests initialized reference data and actual formula cells. This is
source-derived evidence, not native execution or a claim about imported
malformed formulas, locale coercion or full UI effects.

## CALC-187 — formula number output need not preserve the last binary64 digits

Source: pinned LibreOffice `9bc445578031fecf56086729d8e4940c77e14d65`,
`FormulaCompiler::AppendDouble` and `sal/rtl/strtmpl.hxx` doubleToString.
Formula output requests Automatic/Max, but the shared formatter ordinarily
rounds to15significant decimal digits. For example,1.2345678901234567 is written
as1.23456789012346 and parsing that text changes the binary64 value. Exact
integers below2^53 instead retain their full digits; the top five finite
binary64 values also use the separate17digit overflow-avoidance branch.
Preserve these source distinctions instead of substituting JS shortest text
as the finished formula output. JS shortest conversion is used only for the
decimal decomposition before the native rounding/presentation steps. Task202
has source-derived and managed regression witnesses, not native execution or
a claim that this intentional precision policy is a confirmed upstream bug.

## CALC-188 — horizontal iterator sheet reset retains the old allocation bound

Source: pinned LibreOffice `9bc445578031fecf56086729d8e4940c77e14d65`,
`ScHorizontalCellIterator` constructor and SetTab in `dociter.cxx`, plus
`ScColContainer::operator[]` in `colcontainer.hxx`. Only construction clamps
nEndCol to the first sheet's allocated columns. SetTab retains that bound
and directly indexes columns on the next sheet without a fresh allocation
check. Thus a shorter second sheet is outside the visibly safe source domain;
whether all native callers enforce that precondition remains unverified.
Preserve the original bound and native valid-domain cursor behavior. The JS
implementation explicitly rejects a missing sheet or a retained nonempty
column range that the next sheet has not allocated;it neither creates columns
nor silently re-clamps. Task203 covers supported resets and the rejected
precondition. This is source-derived,not native execution,physical memory
emulation or a claim of a confirmed document-level upstream defect.

## CALC-189: Negative F precision can under-allocate the native output buffer

Status: **fixed in upstream LibreOffice master** by
[Caolán McNamara's buffer-sizing change (Gerrit #213227)](https://gerrit.libreoffice.org/c/core/+/213227),
merged as `4fdc6d31ff6c3daf51bb0f6397636690a3474e04`.
The related incorrect zero formatting, including leading grouping separators,
was fixed separately by
[Stephan Bergmann's change (Gerrit #213228)](https://gerrit.libreoffice.org/c/core/+/213228),
merged as `c4ab814db9c3222a5ff015ad3c030a268e0535c5`.
These fixes are confirmed for upstream **master**, not necessarily for any
particular released LibreOffice version. The reproducer and native fixture
below document the **older pinned source** before these changes.

The pinned
[doubleToString allocation estimate](../../vendor/libreoffice-reference/sal/rtl/strtmpl.hxx#L1562)
combines `nDigits`, `nDecPlaces` and an optional grouping allowance before `alloca`. The later
[negative-F integer fill](../../vendor/libreoffice-reference/sal/rtl/strtmpl.hxx#L1661) can write
more units than that estimate permits.

Native call: value `1e14`, format F, decimal places `-15`, decimal separator period, groups
`{1, 0}`, group separator comma, and trailing-zero erasure false. Here `nExp` is 14 and `nDigits`
is 0. The estimate reserves 24 Unicode units; the integer fill executes 14 iterations, each writing
a separator and a zero. The isolated original caller aborts with `SIGABRT` and
`dynamic-stack-buffer-overflow` at `strtmpl.hxx:1667`. This is an observed failure of that input,
not proof that every negative-F call fails or a confirmed upstream issue report.

Evidence: the
[unchanged-source observation caller](../../scripts/rtl-double-format-native-probe.mjs),
[original fixture](../../apps/office/src/sal/rtl/native-double-format-cases.json),
[isolated sanitizer diagnostic](../../.agentplane/tasks/202610182355-2WD4TX/native-isolated-stack-overflow.log)
and [task 25 verification](../../.agentplane/tasks/202610182355-2WD4TX/verification.md). The
separate returned-output matrix compares 122,765 states under full normal/ASanUBSan SAL/CPPU graphs.
A conservative allocation-domain check excludes 1,203 potentially unsafe matrix inputs; that count
does not assert 1,203 individually reproduced failures.

Port decision after the upstream fixes: browser-managed strings have no native `alloca`
or associated stack-buffer overflow, so the native allocation change requires no equivalent
capacity fix in `apps/office/src/sal/rtl/strtmpl.math.ts`. However, the port previously copied
the old malformed zero-emission sequence. It now follows
[Gerrit #213228](https://gerrit.libreoffice.org/c/core/+/213228): when fixed-point negative
precision rounds away every significant digit, emit a single `0` after any sign, without a
leading group separator or extra padded zeroes. Regression tests cover both original overflow
inputs and the independent `100000/-6` and `0/-6` witnesses. The pinned pre-fix native
fixture remains source-provenance evidence, **not a normative expected output** for the now-fixed
zero-rounding cases; the current-port tests require the corrected values. No arbitrary precision
clamping, grouping changes or unrelated formatting normalization are introduced.

## CALC-190: OUStringBuffer setLength does not implement its documented zero fill

Status: source/comment mismatch, with initialized native nonzero-payload observations; complete
caller expectations remain unverified.

The pinned
[setLength documentation and body](../../vendor/libreoffice-reference/include/rtl/ustrbuf.hxx#L447)
say extension appends null characters. The body instead reserves if needed, otherwise writes only
the new terminator, and updates the length. It does not clear all newly exposed cells. The
[reserve implementation](../../vendor/libreoffice-reference/sal/rtl/strtmpl.hxx#L1218) retains the
old logical payload and initializes its logical terminator; native spare allocation is not a promise
of initialized zeroes.

Source-derived initialized example: start with capacity 4 and logical `ABCD`, truncate length to 1,
then restore length 4 without allocation. The first truncation writes zero at index 1; the later
extension preserves the already initialized `C` and `D` at indices 2 and 3. The logical units become
`A, NUL, C, D`. This exact example is a source derivation, not a separately captured native call.

Evidence: the genuine
[OUStringBuffer observation caller](../../scripts/rtl-oustringbuffer-native-probe.mjs),
[original fixture](../../apps/office/src/sal/rtl/native-oustringbuffer-cases.json) and
[task 26 verification](../../.agentplane/tasks/202610190012-CMHQFZ/verification.md). Its
within-capacity length events explicitly initialize spare cells, then observe nonzero `0x4321` units
after extension. The growing case compares initialized prefix/capacity/terminator and fills unknown
new payload before reading; it does not inspect uninitialized native memory or prove those bytes are
zero.

Decision: preserve the body, including the unchanged-length no-op and the
reserve-versus-direct-terminator branch. Do not add zero filling to match the comment. The
[managed owner](../../apps/office/src/sal/inc/rtl/ustrbuf.ts) retains those explicit operations.
Typed-array initialization is a host storage property, not an asserted native guarantee.

## CALC-191: UpperCharToUnicode checks destination exhaustion only before its loop

Status: source-only bounds concern; no native overflow experiment or affected-caller proof has been
performed.

The pinned
[ImplUpperCharToUnicode](../../vendor/libreoffice-reference/sal/textenc/tcvtbyte.cxx#L122) checks
whether the destination is empty once, then loops over the full source, writing and advancing the
destination without another end comparison. The final counters follow that full-source traversal. In
contrast, the nearby public conversion contract accepts a destination capacity, and other conversion
loops check it while writing.

Source-level example: two initialized ASCII source bytes and a destination capacity of one pass the
initial nonempty-destination check; the loop then attempts two writes. Whether every original caller
supplies at least one destination unit per source byte is not established here. Do not claim an
observed sanitizer failure or a defined returned buffer for this hypothetical overrun. A separate
corner is that the initial empty-destination branch reports an error even when the source is empty.

Evidence:
[original implementation](../../vendor/libreoffice-reference/sal/textenc/tcvtbyte.cxx#L122),
[original declaration](../../vendor/libreoffice-reference/sal/textenc/tcvtbyte.hxx#L28), and the
[public conversion declaration](../../vendor/libreoffice-reference/include/rtl/textcvt.h#L109). This
converter is not implemented in the managed kernel at the time of this entry.

Decision: retain the original initial check, loop order, flags and counters when porting this
responsibility. Do not silently add a per-character destination check as an upstream fix. Document
valid caller/storage preconditions and keep undefined memory effects outside native output
certification. The explicitly documented `ASCII_US` import compatibility with MS-1252 in
`textenc.cxx` is intentional source behavior, and is not classified as a defect by this entry.

## CALC-192: reverse replacement table contains an out-of-order registered-sign entry

Status: source/table inconsistency with genuine normal and ASan/UBSan conversion witnesses;
intent and all affected callers remain unverified.

The pinned [replacement string table](../../vendor/libreoffice-reference/sal/textenc/convertsimple.cxx#L370)
places `0x0AE0` with comment `REGISTERED SIGN` between `0x00AB` and `0x00BB`. The expected
registered-sign code point is `0x00AE`; the literal entry also breaks the ordering required by the
following [binary search](../../vendor/libreoffice-reference/sal/textenc/convertsimple.cxx#L416).
This is not merely a mislabeled successful lookup: the out-of-order entry can prevent nearby
replacement rows from being reached.

The [original native caller](../../scripts/rtl-singlebyte-reverse-native-probe.mjs) invokes the unchanged
full converter with actual `ASCII_US` data, destination capacity seven and both replacement flags
(`0x300`). `U+00A9` writes `(c)` and `U+00AB` writes `<<`, with no undefined status. `U+00AE`,
`U+00BB`, `U+00BC` and `U+0AE0` instead write `?`, consume one UTF-16 unit and report undefined
status `8`. The `U+00BB` and `U+00BC` replacement rows are present in the source. Both genuine
native graphs return identical bytes; initialized sentinel storage is retained after the output.

Evidence: [authenticated native observations](../../apps/office/src/sal/textenc/native-singlebyte-reverse-cases.json),
[bounded extracted witnesses](../../.agentplane/tasks/202610191146-5W55E9/evidence/native-suspect-witnesses.json)
and the [managed original owner](../../apps/office/src/sal/textenc/convertsimple.ts).

Decision: keep the literal `0x0AE0`, original table order and original binary search. Do not substitute
`0x00AE`, sort the table or add a special registered-sign fallback as a compatibility fix. The current
port does not claim complete caller intent or a native public-codec integration certificate.

## CALC-193: private Unicode byte mapping writes before checking destination capacity

Status: original logical destination-capacity overrun reproduced with initialized oversized backing
storage; no native physical allocation overflow experiment has been performed.

The pinned [undefined-character handler](../../vendor/libreoffice-reference/sal/textenc/handleundefinedunicodetotextchar.cxx#L82)
handles `U+F100..U+F1FF` plus `RTL_UNICODETOTEXT_FLAGS_PRIVATE_MAPTO0` before any destination-end
comparison. It writes the mapped byte, advances both pointers and returns success. The
[reverse converter](../../vendor/libreoffice-reference/sal/textenc/convertsimple.cxx#L580) calls that handler
before its normal temporary-buffer capacity check.

A genuine full native call with `ASCII_US` data, source `U+F100`, logical destination capacity zero
and flag `0x400` writes byte zero into an initialized sentinel backing array. It returns one written
byte, one consumed unit and status zero, despite the advertised capacity being zero. The independently
called handler similarly advances a nonzero initial destination offset beyond its supplied end.
Normal and ASan/UBSan observations agree. This experiment deliberately provides physical backing
storage for the observed write; it does not demonstrate a sanitizer failure for a zero-sized allocation.
Whether all production callers reserve a sufficient byte-per-unit backing allocation remains unproved.

Evidence: [original native probe](../../scripts/rtl-singlebyte-reverse-native-probe.mjs),
[authenticated fixture](../../apps/office/src/sal/textenc/native-singlebyte-reverse-cases.json),
[bounded witness](../../.agentplane/tasks/202610191146-5W55E9/evidence/native-suspect-witnesses.json)
and [managed handler](../../apps/office/src/sal/textenc/handleundefinedunicodetotextchar.ts).

Decision: preserve the original private-mapping order, logical write and returned counters. Do not
insert a destination-capacity guard or clamp the count. Borrowed typed storage binds initialized
native buffer views; its handling of writes outside the physical allocation does not certify native
undefined-memory behavior.

## CALC-194: attribute lookup validates an uninitialized row but trusts a single initialized run

Status: source inspection and managed logical reproduction; no compiled native reproduction has
been performed. Whether callers always satisfy a valid-row precondition remains unproved.

The pinned [ScAttrArray::Search](../../vendor/libreoffice-reference/sc/source/core/data/attarray.cxx#L189)
returns index zero immediately when the array has one entry. It does not inspect the requested row.
[GetPattern](../../vendor/libreoffice-reference/sc/source/core/data/attarray.cxx#L235) and
[GetPatternRange](../../vendor/libreoffice-reference/sc/source/core/data/attarray.cxx#L250) validate
rows only while the array is empty; initialized arrays delegate directly to Search. Consequently an
out-of-range row can return the single canonical run after initialization,where an uninitialized array
returns null. Multiple-run lookup rejects rows beyond its final end through binary search.

Decision: preserve these source branches in the managed
[ScAttrArray](../../apps/office/src/sc/source/core/data/attarray.ts). The
[regression](../../apps/office/src/sc/source/core/data/attarray.test.ts) explicitly distinguishes empty,
single-run and multiple-run results. Normal document/table UI boundaries validate coordinates.
Do not silently normalize this source behavior while implementing font-size UI.

## CALC-195: standard row height narrows before multiplying a font height

Status: pinned source inspection only; no compiled native reproduction or undefined-behavior claim.

[lcl_GetAttribHeight](../../vendor/libreoffice-reference/sc/source/core/data/column2.cxx#L866)
assigns the UInt32 font height to UInt16, then performs `nHeight *= 1.18`. Large font heights
therefore first narrow modulo 65536. A floating result outside the UInt16 range has no certified
conversion in this port. Emphasis and margin additions also store back into UInt16. The current
normal UI sizes use the defined representable range.

Decision: retain source field widths, truncation, emphasis, margins and the 23-twip correction in
[column2.ts](../../apps/office/src/sc/source/core/data/column2.ts). Do not silently widen the
algorithm or certify extreme native floating conversions from managed tests.

## CALC-196: automatic height context accumulates across selected sheets

Status: source inspection and managed logical regression; no compiled native reproduction.
Whether this cross-sheet height policy is intentional remains unproved.

[AdjustBlockHeight](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L151)
constructs one RowHeightContext before walking the selected sheets.
[GetOptimalHeightsInColumn](../../vendor/libreoffice-reference/sc/source/core/data/table1.cxx#L89)
passes its existing array to the column calculation, whose standard path only raises values when
its attribute height is larger. There is no reset between sheets. Consequently a later selected
sheet can retain an earlier sheet's larger calculated row height even when its own fonts are smaller.

Decision: preserve shared context ordering in
[AdjustBlockHeight](../../apps/office/src/sc/source/ui/view/viewfun2.ts) and exercise it with real
selected sheets in [rowheight.test.ts](../../apps/office/src/sc/source/core/data/rowheight.test.ts).
Do not add an independent per-sheet reset as an unrequested upstream fix.

## CALC-197: empty signed numeric input can become a valid minimum font weight

Status: pinned source inspection and managed logical reproduction; no compiled native reproduction.

The signed UTF16 [SAX number converter](../../vendor/libreoffice-reference/sax/source/tools/converter.cxx#L689)
checks complete consumption after an optional minus and digit scan, then clamps the RTL result.
Empty input, whitespace-only input and a bare minus can therefore succeed with the supplied lower
bound. The original [font-weight handler](../../vendor/libreoffice-reference/xmloff/source/style/weighhdl.cxx#L72)
uses bounds 100..900, so these inputs become THIN. Its DONTKNOW weight exports as `0`, which
reimports through the same clamp as THIN rather than DONTKNOW.

Decision: preserve the source parser, clamping and handler map. Managed witnesses are in
[converter-number.test.ts](../../apps/office/src/sax/source/tools/converter-number.test.ts) and
[character-hdl.test.ts](../../apps/office/src/xmloff/source/style/character-hdl.test.ts).
Do not add a digit-presence check or special-case the DONTKNOW roundtrip without an upstream change.

## CALC-198: RGB import validates shape but propagates invalid hex digits as signed bits

Status: pinned source inspection and managed port; compiled native reproduction remains pending.

The [SAX color converter](../../vendor/libreoffice-reference/sax/source/tools/converter.cxx#L640)
requires seven characters and a leading hash, but does not reject invalid hexadecimal digits.
[convertToHex](../../vendor/libreoffice-reference/include/o3tl/numeric.hxx#L27) returns -1 for
an invalid character and combines paired results with signed shifts and bitwise OR. The color
converter similarly combines RGB pairs and returns success. Thus a shape-valid invalid color can
produce negative color bits instead of a failed conversion. Invalid shape leaves its output untouched.

Decision: retain this source behavior in the shared
[converter](../../apps/office/src/sax/source/tools/converter.ts) and consumed signed32
[numeric helper](../../apps/office/src/o3tl/inc/numeric.ts). Both document filters must consume
the same native color handler behavior rather than introduce a format-specific strict regular expression.


## CALC-199: underline variant slots reset line color while the general toggle preserves it

- Status: source behavior retained; no upstream correction inferred.
- Pinned source: `sc/source/ui/view/formatsh.cxx`, `ScFormatShell::ExecuteAttr`, cases `SID_ATTR_CHAR_UNDERLINE` and `SID_ULINE_VAL_SINGLE/DOUBLE/DOTTED` (around lines730–786).
- Observation: the general no-argument underline slot copies the effective `SvxUnderlineItem` before changing its line style. The variant slots construct a fresh item, so selecting or toggling a variant resets color/complex-color state to native item defaults.
- Managed implementation: `sc/source/ui/view/formatsh.ts`, `SetCharacterFormat` and `SetUnderlineStyle`, preserves this distinction. The shared Format menu uses the native Single/Double slots and source numeric identities.
- Evidence: `calc-character-format.test.tsx` tests an actual colored native item, visible menu dispatch, reset alpha, exact style state and undo. These are source-based managed checks, not compiled LibreOffice comparison evidence.


## CALC-200: the initial break-iterator scalar cache treats U+0000 differently

Status: pinned source inspection; compiled source reproduction is still pending in task37.

`BreakIteratorImpl::getScriptClass` in
`i18npool/source/breakiterator/breakiteratorImpl.cxx` initializes its function-static
`lastChar` to zero and `nRet` to WEAK, and recomputes only when the requested character
changes. Therefore an initial U+0000 request returns WEAK without consulting
`i18nutil::GetScriptClass`. After a different character has been requested, a U+0000 request
recomputes through `i18nutil/source/utility/scriptclass.cxx`; its compatibility table maps
BASIC_LATIN to LATIN and does not list U+0000 among the special WEAK characters.
The resulting classification depends on the preceding scalar-cache history.

Decision: preserve the original cache initialization and update logic when porting the
consumed break-iterator script methods. Do not silently initialize a different sentinel or
remove the cache merely to obtain uniform null-character behavior. The source byte identities
are retained in task37's `font-script-source-baseline.json`; this observation is not a claim
of compiled full LibreOffice service parity.

## CALC-201: grouped-sheet script selection does not enumerate every selected sheet

Status: pinned source inspection, retained by the current simple-mark browser binding.

`ScMarkData::FillRangeListWithMarks` in `sc/source/core/data/markdata.cxx` explicitly
contains `TODO: for multiple selected tables enter multiple ranges !!!`. Its simple-mark
branch appends `aMarkRange` once. `ScViewFunc::GetSelectionScriptType` calls this method
without extending the resulting ranges to all grouped sheets, and
`ScDocument::GetRangeScriptType` in `documen6.cxx` reads each range's start sheet.

Consequently, applying a family to grouped sheets can choose script attributes from one
sheet even when another selected sheet contains a different script. Attribute application
still affects the grouped sheets. This can leave a different script's font unchanged there.

Decision: retain the source distinction between script aggregation and grouped attribute
application. Do not silently union every selected sheet's scripts in the browser binding.
This observation does not certify full native multi-mark or formatted-cell cache behavior.

## CALC-202: invalid background color can still apply an opaque transparency property

Status: source-composition candidate; a compiled whole-native-import reproduction is pending.

The cell map in `sc/source/filter/xml/xmlstyle.cxx` maps the same
`fo:background-color` attribute to both `CellBackColor` and
`IsCellBackgroundTransparent`. `XMLColorTransparentPropHdl::importXML` in
`xmloff/source/style/xmlbahdl.cxx` reports a failed RGB conversion for a value such as
`invalid`, whereas `XMLIsTransparentPropHdl::importXML` always succeeds and reports
false for every value other than the exact `transparent` token. The separate bool property
therefore remains admissible even when its accompanying RGB property is rejected.

`sc/inc/CommonProperties.hxx` and `cellsuno.cxx` bind these properties to the real brush's
`MID_BACK_COLOR` and `MID_GRAPHIC_TRANSPARENT`. The latter branch of
`SvxBrushItem::PutValue` sets alpha to 255 for false. Over the transparent-white pool default
in `sc/source/core/data/docpool.cxx`, applying only this successful property yields opaque
white. Task38's consumed mapper reproduces this result with an invalid-color diagnostic.
Native property-list ordering and the complete UNO import transaction still require a
whole-native witness before this is described as a confirmed LibreOffice import bug.

Decision: retain the two independent source handlers and native brush writes. Do not turn
their merged attribute into an atomic browser validator that suppresses the successful bool
property merely because RGB parsing failed. The regression uses independently authored XML
in `ods-native-colors.test.ts`; it does not certify the complete native importer.

## CALC-203: parameterless color commands retain the previous complex-color identity

Status: pinned source inspection and consumed-item regression; complete native theme rendering
has not been reproduced.

In `sc/source/ui/view/formatsh.cxx`, the no-argument `SID_ATTR_CHAR_COLOR` and
`SID_BACKGROUND_COLOR` branches obtain the recent `NamedColor`'s resolved final color,
copy the selected font-color item or brush, and replace only its plain color. The native
setters in `include/editeng/colritem.hxx` and `include/editeng/brushitem.hxx` do not replace
the owned complex-color value. In contrast, the background argument branch explicitly
copies `rNewColorItem.getComplexColor()` as well.

Thus a parameterless background action can apply the RGB value of a recent Accent5 color
while retaining the selected brush's Accent3 identity and transformations. A later theme
re-resolution could therefore behave differently from the argument-bearing action even
when the currently resolved RGB values agree. This is a suspected inconsistency rather
than a claim about the complete native renderer.

Decision: preserve the source branch distinction. Task38's actual native brush/history
regression in `calc-color.test.tsx` checks retained shading/graphic transparency, replacement
of complex metadata on an explicit argument, retention of the old theme identity on a
recent-color action, and restoration through the real attribute undo document.

## CALC-204: an active view overrides the configured automatic-font comparison color

Status: pinned `ScPatternAttr::fillColor` inspection and consumed value regression.

In `sc/source/core/data/patattr.cxx`, the automatic/ignore-font branch computes
`aSysTextColor` from the supplied cached font color or configuration. Its final
`SfxViewShell::Current()` branch nevertheless chooses plain white or black from background
brightness whenever any current view exists. The computed system color is used only when
there is no current view. This also distinguishes Print behavior on a dark background:
with a current view the result is white; without one it is the earlier plain-black print
color. The browser binding supplies actual current-view presence and configuration colors
as borrowed values; it does not emulate those unported services.

Decision: retain the original branch ordering rather than always using configuration or
always forcing black for Print. Literal current-view/no-view and cached configuration cases
are retained in `patattr.test.ts`; full native view-service execution remains unverified.

## CALC-205: font growth can reduce oversized values or wrap below the shrink minimum

Status: pinned `ScFormatShell::ExecuteAttr` expressions and 16 initialized standalone C++
witnesses; complete LibreOffice/VCL execution is not claimed.

In `sc/source/ui/view/formatsh.cxx`, Grow computes unsigned32 `nSize + 40` before taking
`min(..., 19998)`. Therefore growing 22000 twips reduces it to 19998, and growing
`0xffffffff` wraps to 39 twips. The 40-twip minimum belongs only to Shrink. Shrink converts
its unsigned subtraction to signed32 for `std::max<sal_Int32>`; sufficiently large heights
can consequently become 40 twips. These are initialized integer inputs accepted by the
native font-height item, rather than claims about undefined floating-point casts.

Decision: retain the exact conversions and limits. Task89YNKC compiles the original pinned
expressions in an isolated witness and compares all 16 observations with the JavaScript
operation. `calc-font-step.test.tsx` retains ordinary, zero, oversized and wrap cases.

## CALC-206: stepping one script can clear mixed heights of other scripts

Status: pinned selection/item-set/pool-cache path and real Calc pattern/history regression.

The Grow/Shrink branch first copies the complete selected font-height script set, including
INVALID entries of scripts whose values differ between selected cells. It then replaces
only the selected-script items. `ScViewFunc::ApplyUserItemSet` preserves those INVALID entries
with `Put(..., false)`, while `ScItemPoolCache::ApplyTo` uses the default `Put` behavior when
merging the delta into each cell: INVALID clears the existing direct item to default.

For example, Latin12 in both selected cells and Asian15/20 can become Latin14 and default
Asian height after a Latin Grow. Omitting the unselected script entries would avoid the
reset but would differ from the source.

Decision: retain the original full script-set delta and default-clearing application.
`calc-font-step.test.tsx` checks the reset and real Undo/Redo restoration of both prior
Asian heights. This also corrects the previous local pattern application that copied
INVALID into a cell instead of clearing its direct item as the native pool cache does.

## CALC-207: script-set cloning ignores an explicitly requested destination pool

Status: pinned `SvxScriptSetItem::Clone` and real shared-pool regression.

In `editeng/source/items/textitem.cxx`, `SvxScriptSetItem::Clone(SfxItemPool*)` leaves its
parameter unnamed and constructs the new item with the original contained set's pool.
This differs from the target-pool copy facility of the base `SfxSetItem` contract.

Decision: retain original-pool cloning. `native-script-set-item.test.ts` supplies a distinct
real destination pool and verifies that the clone still belongs to the original one,
with independent contained state and retained INVALID entries. No replacement pool or
compatibility wrapper is introduced.

## CALC-208: multi-selection merging can omit unallocated default columns

Status: pinned `ScTable::MergeSelectionPattern` and consumed core selection regression.

In `sc/source/core/data/table2.cxx`, the multi-selection path clamps each marked column
span to allocated columns. It has no default-column merge after that loop. In contrast,
`ScTable::MergePatternArea` explicitly merges `aDefaultColData` when a simple rectangle
extends beyond allocated columns.

An allocated selected cell with height240 and another marked column outside the allocated
prefix can therefore retain a uniform240 selection result instead of becoming mixed with
the default200. The equivalent simple rectangle does become mixed.

Decision: preserve the two source paths. `selection-pattern.test.ts` checks the conditional
unallocated-column example without allocating cells to hide the difference. This is not a
certificate of full native sheet-view or device services.

## CALC-209: repeated identical formatting still records Undo and marks the document modified

Status: pinned `ApplyAttributesOperation.cxx`, base `Operation::canRunTheOperation` and
consumed Calc history regressions.

The view's selection-pattern path invokes `ApplyAttributesToCellOperation` or
`ApplyAttributesWithChangedRangeOperation`. Their ordinary record-enabled branches create
an undo action and call the document modificator without testing whether the resulting
pattern differs. The base operation admission is true; these operation classes do not
replace it with an equality check. A repeated explicit font size, alignment or color can
therefore consume another Undo entry even though the stored attribute values are unchanged.

Decision: preserve the native operation record and modified notification separately from
the browser's boolean indication of whether attributes changed. Tests for FontHeight,
alignment and color retain the repeated entry, the actual bounded undo-stack limit and
Undo/Redo through the unchanged intermediate value. Failed input admission and mixed-script
Grow with no uniform item still leave history untouched.

## CALC-210: whole-sheet font queries clip to data while the formatting path retains the full marks

Status: pinned `viewfunc.cxx` source inspection and consumed view-query regression.

`ScViewFunc::GetSelectionPattern` calls `ShrinkToDataArea` for an exact whole-sheet simple
mark. Its comment says this is consistent with `ApplySelectionPattern`; the pinned file's
only call to that helper is the query call. The current apply path copies the actual marks,
excludes filtered cells and converts them to multi marks before invoking attribute operations.
It does not perform the same clipping at that point. A font state can therefore describe
only occupied data while formatting still receives the original whole-sheet marks.

Decision: preserve the query clipping and keep the actual view selection unchanged. The
port derives bounds from the real typed cell blocks, excludes formatting-only cells and
retains the native clipping function's partially mutated outputs on failure. This source
observation does not certify the unported filtered-cell, alternate sheet-view, operation
allocation or device-layout services.

## CALC-211: mixed line formatting toggles through a fresh factory item and loses independent line color

Status: pinned `SfxBindings::Execute_Impl` and consumed Calc Overline regression.

For a uniform SET/default toggleable enum, bindings clone the current item and flip its
boolean projection, retaining line color and other metadata. For INVALID (mixed) state,
bindings instead create the slot's default item, set its mapped Which and enable it. Thus
selecting differently formatted cells and toggling Overline can reset an existing explicit
line color to the fresh item's `font-color` default while setting SINGLE overline.

Decision: preserve the original factory branch. The shared toggle preparation and actual
Calc selection/history tests check the distinct uniform-color-preserving and mixed-color-
resetting outcomes. This is a source-based consumed contract, not a full native bindings,
UNO dispatch or device-painting certificate.

## CALC-212: strikeout text treats every nonempty non-slash value as X

Status: pinned `XMLCrossedOutTextPropHdl::importXML` and native-handler/Calc XML regressions.

The text handler tests only whether the string is empty and whether its first UTF16 code
unit is `/`. Every other nonempty value, including lowercase x, whitespace, arbitrary
words and a leading surrogate, successfully assigns `FontStrikeout::X`. It does not validate
that the text is the literal uppercase X.

Decision: preserve that conversion exactly in the shared handler and in the real Calc
style importer. Tests include slash suffixes, whitespace, an emoji and arbitrary words;
empty input returns false without changing the accumulated Any.

## CALC-213: strikeout none properties can preserve an already active accumulated style

Status: pinned crossed-out type/style/width handlers and independently authored Calc XML.

When a non-NONE short is already present, the type handler retains it for incoming NONE or
SINGLE; the style handler retains it for both recognized incoming style values. Width NONE
also preserves the existing style. Thus `style=solid,width=bold,type=none` retains BOLD in
actual XML attribute order rather than clearing strikeout. DOUBLE overrides SINGLE/BOLD
but retains SLASH/X; BOLD width upgrades SINGLE but retains DOUBLE/SLASH/X.

Decision: retain original ordered maps, actual SAX order, signed/unsigned Any projections
and no-write behavior. Shared and Calc tests verify the explicit contradictory-property
examples. Native DONTKNOW is not present in the export maps and is not invented as a new
ODF token. No full mapper/service or rich-text device certificate is claimed.

## CALC-214: a negative signed projection can force a SHORT Any writeback

Status: pinned `cdouthdl.cxx` integer declarations/casts and genuine Any tests in managed and
browser/Worker runtimes.

Type and width merge candidates are `sal_uInt16`, while the extracted old value is
`sal_Int16`. Retaining a negative signed projection assigns its unsigned representation to
the candidate. Their subsequent promoted comparison is unequal, so the handler casts back
to `sal_Int16` and writes the Any. For an original UNSIGNED_SHORT Any carrying65535, the
native signed extraction yields-1 and the merge writes SHORT-1. The style handler's direct
preservation path does not perform that assignment and retains the original UNSIGNED_SHORT.

Decision: preserve unsigned candidates, signed comparison and final short writeback. Tests
initialize real unsigned-short Any values65535/32768 and verify their signed projections
and final type identities. LONG-to-SHORT narrowing is not assumed: the existing original
Any extraction rules do not admit LONG. These are initialized native value-contract
witnesses;ordinary valid ODF strikeout tokens do not produce negative enum values.

## CALC-215: outline font paints its central glyph and line rasters white

Status: pinned `vcl/source/outdev/text.cxx`, `OutputDevice::ImplDrawSpecialText`.

After eight one-pixel draws in the original text and line colors, the outline branch sets
text, underline and overline colors to COL_WHITE and draws the central raster. This is
white even when the cell background has another color; it is not a transparent cutout.

Decision: retain the ordered source offsets and white central alpha raster in the shared
browser SVG filter. The actual glyph and independently colored line pixels form the
source graphic once. Browser drawing uses CSS pixels and actual observed layout bounds;
this does not certify native device scaling, font metrics or rich-text painting.

## CALC-216: failed boolean XML conversion still replaces the output Any

Status: pinned `xmloff/source/style/xmlbahdl.cxx`, `XMLBoolPropHdl::importXML`.

The handler initializes false, calls the original strict boolean converter, writes that
boolean into the Any, then returns the converter result. Rejected forms such as `1` and
`TRUE` therefore replace a previous numeric Any with a false bool while returning false.

Decision: preserve this shared value contract. The Calc property mapper honors the false
return and diagnoses the rejected property rather than applying its intermediate Any.
Export extracts an actual bool and leaves the caller's string unchanged on type failure.

## CALC-217: direct-format deletion leaves the unallocated default-column tail unchanged

Status: pinned `ScTable::ApplyPatternArea`, `ScTable::DeleteArea` and `ScTable::DeleteSelection`
in `sc/source/core/data/table2.cxx`.

Applying a pattern through MaxCol updates `aDefaultColData` for unallocated columns.
The deletion paths visit only `aCol`: DeleteArea clamps its last column to the allocated
size, and DeleteSelection loops allocated columns. Neither clears `aDefaultColData`.
Consequently a whole-sheet Clear may remove direct formatting from allocated columns
while the unallocated tail retains the previously applied pattern.

Decision: preserve the source traversal and allocation behavior. Tests apply an actual
full-sheet pattern, allocate the real content column, clear its range and inspect the
unchanged tail through the genuine document owner. No allocation or default-tail reset
is added to disguise the difference. Attribute Undo captures the real source patterns.

## CALC218 — Column metric dialog quantizes the unchanged default and minimum

Pinned `sc/source/ui/miscdlgs/mtrindlg.cxx` initializes normalized twips,converts them
into a two-decimal configured field unit,and reads converted/denormalized twips on OK.
With `STD_COL_WIDTH=1280`,the actual result is1281twips after2.26cm or1282twips after0.89in.
The factory's2twip minimum rounds to a zero display-unit minimum;accepting zero reaches
native DIRECT hiding while retaining the prior stored width. Preserve this behavior.
`sc/source/ui/miscdlgs/mtrindlg.test.ts` covers both unit results,zero and the one-metre maximum.
Native widget/device services and arbitrary decimal precisions are not certified.

## CALC219 — Maximum column width wraps the recorded UInt16 HMM argument

Pinned `cellsh3.cxx` accepts metric twips directly,but constructs a separate recording request
with `static_cast<sal_uInt16>(TwipsToEvenHMM(nVal))`. `global.hxx` rounds127/144 then doubles.
The56693twip maximum records100000HMM narrowed to34464;the live column retains56693twips.
Preserve this order rather than replacing the recording argument with a wider browser value.
`sc/source/ui/view/column-width.test.ts` observes the actual separate completed request.
Macro recorder services and replay through full UNO transformations remain unported.

## CALC220 — Numeric mixed fractions preserve native negative-sign asymmetry

Pinned `vcl/source/control/field.cxx::ToScaledWholeAndDec` removes the numerator sign,
applies the negative marker to the whole part,then adds the unsigned fractional magnitude.
Consequently `-1/2` parses as+0.5 and `-1 1/2` as-0.5. Preserve this source arithmetic.
`vcl/source/control/field.test.ts` checks both original alternatives and division-by-zero failure.
Currency parsing,translated unit catalogs and full native widget services remain unported.

## CALC221 — Native width storage includes one extra terminal column

Pinned `table1.cxx` creates column widths and flags with inclusive `MaxCol()+1` as their
compressed-array limit. Preserve that sentinel while validating public column setters through
`ValidCol`. Browser geometry and ODS clamp runs to the actual `MaxCol` and do not emit an
extra cell/column. `sc/source/core/data/native-column-width.test.ts` pins the sentinel separately
from actual document limits. This observation does not establish an upstream defect.

## CALC222 — Signed ODF column width narrows after HMM conversion

Pinned `XMLMeasurePropHdl::importXML` uses `convertMeasureToCore` with signed32 defaults.
`ScTableColumnsObj::SetOnePropertyValue` converts the HMM integer to twips before the
UInt16 `ScDocFunc::SetWidthOrHeight` argument. Thus `-1cm` becomes-567twips narrowed to64969,
rather than zero. Preserve these source defaults and narrowing;do not add a positive-width clamp.
`sc/source/filter/xml/ods-native-columns.test.ts` supplies independently authored negative XML.
The complete UNO property/service graph and undefined native arithmetic domains are unverified.

## CALC223 — Unicode type cache starts with a NUL/UNASSIGNED fast path

Pinned `unicode::getUnicodeType` initializes its thread-local cached character and type to0.
A first call with NUL returns UNASSIGNED without querying ICU's CONTROL category. After a
different character,NUL receives the normal category. Preserve this cache behavior per JS realm.
The complete native character-type witness includes the original fast path and all1114112 scalars.
`external/icu/source/common/native-character-types.test.ts` compares the unchanged native byte
protocol,then checks the later NUL lookup. Native OS threading and full Unicode utilities remain
unported;this is a bounded shared numeric-field prerequisite.

## CALC224 — Indentation ODF property narrows to signed16 HMM

Pinned `cellsuno.cxx` publishes ATTR_INDENT as signed16 HMM even though ScIndentItem stores
UInt16 twips. XML uses XML_TYPE_MEASURE16 and `fo:margin-left`. Large positive indentation
therefore wraps when exported;negative imported HMM converts to twips then narrows to UInt16.
Preserve this boundary instead of adding a positive clamp or silently widening the ODF property.
`ods-indent-rows.test.ts` independently exercises signed input and native saturation.
The full UNO property-service graph remains unported.

## CALC225 — Fully filtered indentation selection falls back to the cursor

Pinned `ScViewFunc::ChangeIndent` removes filtered rows from copied marks,then converts them
to multi marks. If no multi mark remains,it marks the current cell without rechecking its filter
state. Thus a fully filtered selection can still indent the cursor cell. Preserve this original
ordering;`cell-indent-row-height.test.ts` records the resulting attribute change. Protection,
merged cells and alternate sheet views remain outside the represented operation.

## CALC226 — Text-output cache refresh drops right indentation

Pinned `output2.cxx` initializes its string-output cache indentation for Left or Right alignment,
but its later pattern refresh only retains Left indentation. `DrawEditParam::calcMargins`
independently includes indentation on the actual aligned side. This appears to make the native
string path depend on cache refresh ordering. Do not invent a corrected native cache here:
the full string-output/device/cache machinery remains unported. The browser projects current
native margin/indent items using the represented margin arithmetic;full native paint/cache parity
is explicitly unverified.

## CALC227 — Rectangular frame redo loses adjacent-border envelopes

Pinned `ScViewFunc::ApplyPatternLines` (`sc/source/ui/view/viewfunc.cxx`) computes
`GetSelectionCover` before recording `ScUndoSelectionAttr`, so Undo restores both the
selected cells and their adjacent borders. `ScUndoSelectionAttr::DoChange(false)`
(`sc/source/ui/undo/undoblk3.cxx`) calls `MarkToMulti`, applies the pattern, then calls
`MarkToSimple` before `ApplySelectionFrame`. For a rectangular mark, `MarkToSimple`
calls `ResetMark`, clearing all four envelope lists (`sc/source/core/data/markdata.cxx`).
`ScDocument::ApplySelectionFrame` consumes these lists without rebuilding them
(`sc/source/core/data/document.cxx`). Thus Redo clears the selected rectangle again
but leaves the adjacent borders restored by Undo. Preserve this source ordering;
do not regenerate envelopes to silently repair it. `border-history.test.ts` verifies
the selected and neighboring edges independently, including retained request-item copies.
Native drawing, merged-cell paint extents and rich-edit history remain unported.

## CALC228 — Mixed frame-style changes bypass attribute undo

Pinned `ScViewFunc::SetSelectionFrameLines` (`sc/source/ui/view/viewfun2.cxx`) sends
uniform outer/diagonal items through `ApplyAttributes`, which records attribute history.
If any of those selected items is INVALID, it instead converts working marks to multi
and calls `ScDocument::ApplySelectionLineStyle` directly. That branch records no undo
operation before marking the document modified. Preserve the branch and existing history;
do not silently add a synthetic undo action. `calc-borders.test.tsx` distinguishes
uniform single-cell history from genuinely different perimeter items in a rectangle.
Protection, rich edit, alternate views and native paint services remain unported.

## CALC229 — Toolbar preset lines bypass Calc's current default line

Pinned `DispatchBorderItem` (`svx/source/tbxctrls/tbcontrl.cxx`) now calls
`GuessLinesWidths` with `SvxBorderLineWidth::Thin` (15twips) for non-diagonal presets.
Calc's `ScFormatShell::ExecuteAttr` (`sc/source/ui/view/formatsh.cxx`) still substitutes
its stored current frame line only for requested lines whose outer width is zero.
Thus toolbar presets apply black solid 0.75pt edges even after changing the current
frame color/style; they do not use the remembered default line. The diagonal presets
independently use Hairline (1twip). Preserve these actual source values and the zero-width
substitution branch. `calc-borders.test.tsx` checks preset widths/colors after a real
style/color workflow. Full UNO argument transformation and native widgets remain unported.

## CALC230 — None line style retains empty diagonal line pointers

Pinned `ScViewFunc::SetSelectionFrameLines` (`sc/source/ui/view/viewfun2.cxx`) clears
outer edge pointers when the requested line is absent. Its diagonal branch instead
calls `UpdateLineAttrs` with that absent source,which returns without changing the
shared temporary line,and then stores the temporary through `SvxLineItem::SetLine`.
For the None request this leaves a present zero-width diagonal rather than a null
pointer. Preserve both the empty value and explicit item state;do not normalize them
to the No Borders preset's null diagonal items. `calc-borders.test.tsx` checks the
actual native diagonal binding after removing outer/diagonal lines with None.
Full native widget,UNO and rendering-service parity remain unverified.

## CALC231 — Border set-cache inheritance collapses independent distances

Pinned `ScItemPoolCache::ApplyTo` (`sc/source/core/data/poolcach.cxx`) merges an
incoming SET border with an existing border item. If the incoming right distance is
zero,it assigns the old right distance to all four sides. Thus an old left distance
of3 and right distance of8 become8 on every side,rather than retaining independent
old distances. Preserve this right-side test and SetAllDistances call. The real
set-cache case in `border-frame.test.ts` checks the resulting left distance;the
single-item cache path remains a different whole-item replacement operation.

## CALC232 — Frame query treats the last allocated column as the selection end

Pinned `ScTable::MergeBlockFrame` (`sc/source/core/data/table2.cxx`) clamps the end
column to allocated columns before calculating each column's right-edge distance.
A selection extending into unallocated columns can therefore report the right border
of its last allocated column as the outer right border. Preserve the clamp and the
resulting validity/color/style query behavior;do not substitute the logical selection
end or synthesize allocated cells. `border-frame.test.ts` checks an extended actual
selection whose reported right line still comes from the last allocated column.
Full merged/device/alternate-view paint parity remains unverified.

### CALC233 — diagonal width-only XML properties remain active without diagonal shorthand

- Pinned source: `sc/source/filter/xml/xmlstyli.cxx`, `ScXMLCellImportPropertyMapper::finished`; `sc/source/filter/xml/xmlstyle.cxx`, `aXMLScCellStylesProperties`; `editeng/source/items/frmitems.cxx`, `SvxLineItem::PutValue`.
- Observation: outer per-side width properties are disabled independently of whether a border shorthand exists. Diagonal old/new width properties are disabled only inside the branch requiring a diagonal shorthand. A width-only diagonal declaration therefore remains an active property for the original line item. New-spelling preference applies inside the shorthand merge branch; otherwise original SAX property order remains observable.
- Impact: a diagonal width-only declaration can create a solid line even though the same component widths supplied without an outer border do not create outer lines. This asymmetry looks accidental but is retained.
- Local preservation: the Calc border property importer retains this original branch and the existing actual SvxLineItem conversion. Independent ODF fixtures assert the resulting width-only diagonal. Full native UNO property services remain outside the consumed slice.

### CALC234 — compound border width parsing ignores trailing tokens

- Pinned source: `xmloff/source/style/bordrhdl.cxx`, `XMLBorderWidthHdl::importXML`.
- Observation: the shared original handler reads exactly three measures and never checks for a fourth token. Additional trailing text is accepted while only inner width, distance and outer width are assigned.
- Impact: malformed compound width declarations can be imported without rejection. The browser port formerly rejected them, which differed from the pinned source.
- Local preservation: the shared handler now consumes the original first three measures. An independent Calc ODF fixture includes a trailing token and verifies the original resulting component widths. Writer uses the same handler.

### CALC235 — XML text shadow accepts every value except exact none

- Pinned source: `xmloff/source/style/shdwdhdl.cxx`, `XMLShadowedPropHdl::importXML`.
- Observation: the original handler does not parse a shadow color or displacement. It writes true for every string other than the exact token `none`,including empty text,whitespace,uppercase variants and malformed declarations,and always returns success.
- Impact: malformed or differently spaced ODF shadow values enable the shadow effect;export subsequently canonicalizes them to `1pt 1pt`.
- Local preservation: the shared actual-Any handler retains the exact comparison and fixed export spelling. Literal lexical tests cover these inputs;no browser normalization is added.

### CALC236 — XML constants handler returns success without output for out-of-range values

- Pinned source: `xmloff/source/style/XMLConstantsPropertyHandler.cxx`, `XMLConstantsPropertyHandler::exportXML`.
- Observation: after successful enum/integer extraction,the original handler checks the0..65535 range. The out-of-range branch emits a diagnostic but leaves the success bool true and the caller's existing output unchanged. An in-range unmapped constant instead returns false and assigns empty output when no default token exists.
- Impact: callers can receive success together with stale XML text for invalid numeric input.
- Local preservation: the common handler retains both original return/output branches. Actual Any tests independently assert negative,oversized and unmapped values.

### CALC237 — no-argument Wrap Text completes API requests while typed arguments do not

- Pinned source: `sc/source/ui/view/formatsh.cxx`, `ScFormatShell::ExecuteAttr`, `SID_ATTR_ALIGN_LINEBREAK` branches.
- Observation: the no-argument toggle reads the actual selection pattern,applies its negated boolean and unconditionally calls `rReq.Done(aNewSet)` with the resulting cell item. The argument-present branch applies the mapped item and reaches the ordinary final completion guard,which does not complete API requests.
- Impact: otherwise equivalent API operations have different completion and argument-recording states. This asymmetry may be intentional recording behavior;it is preserved rather than normalized by the browser adapter.
- Local preservation: actual SfxRequest tests independently assert the unconditional API toggle completion,recorded Which139 value and unfinished typed API request,alongside normal typed completion and existing completed requests. Full native macro/UNO recording remains unported.

### CALC238 — cached script setter checks logical column validity but assumes allocated storage

- Pinned source: `sc/source/core/data/table1.cxx`, `ScTable::SetScriptType`; `sc/inc/colcontainer.hxx`, `ScColContainer::operator[]`; `sc/source/core/data/column2.cxx`, `ScColumn::SetScriptType`.
- Observation: the table setter only checks ValidCol before directly indexing aCol. The container operator does not grow or allocate its vector. The column setter updates only an already-present CellTextAttr slot. The const table getter instead checks IsColValid before indexing.
- Impact: a logically valid but unallocated column is not admitted by the setter's storage precondition;calling it can access outside the native vector. This may be a deliberate populated-cell caller assumption,not a defect in normal callers.
- Local preservation: cached reads return NONE for unallocated columns;setters do not allocate columns or metadata. Existing-column writes retain UNKNOWN/default/reset semantics. The browser's underlying absent-column access throws instead of inventing storage;native undefined accesses and their failure representation are not executed or claimed as parity. Grouped-formula cache discard remains unported and no grouped-formula context is owned by this slice.

### CALC239 — Calc/EditEngine formatting transfer has asymmetric table and alignment ownership

- Pinned source: `sc/source/core/data/patattr.cxx`, `ScPatternAttr::FillToEditItemSet`, `GetFromEditItemSet`, `FillEditParaItems`.
- Observation: table-style family,height,weight and color participate in transfer,but posture,underline,overline and language ignore table styles. Script spacing is always forced off,even when the cell item is true. Format Cells shows the script spacing and hanging punctuation controls but leaves them insensitive: the Calc item pool registers neither paragraph slot and the cell-format set excludes the EditEngine Which IDs resolved through any drawing secondary pool. Only the forbidden-character slot maps into the cell set. All three flags are exposed by the Calc UNO cell style and ranges property maps and the ODF paragraph mapper. Forward automatic color clears a direct EditEngine color item. Reverse Left/default adjustment omits a cell alignment write,so an existing Right alignment survives.
- Impact: the transfer is not a general inverse operation;table-style bold and italic can have different transfer precedence. Reverse left alignment may retain pre-existing cell alignment. Source comments explain automatic color,script spacing and the default text/number alignment distinction;the table-style asymmetry may be deliberate or incomplete.
- Local preservation: retain these exact source rules and test absent/default/SET states separately. Do not normalize table-style behavior or clear cell alignment to force round-trip symmetry. Native render/number/hash caches remain absent in the existing data slice;no dummy InvalidateCaches service is added.

### CALC240 — style detachment and rename distinguish pointer ownership from stored names

- Pinned source: `sc/source/core/data/patattr.cxx`, `ScPatternAttr::SetStyleSheet`, `StyleToName`, `CellAttributeHelper::RenameCellStyle`, `CellStyleDeleted`, `AllStylesToNames`; `sc/inc/patattr.hxx` defaults.
- Observation: SetStyleSheet(null) clears the borrowed style and parent but leaves an existing stored name intact. Default attachment clears only direct fields whose style state is SET,including inherited SET. Rename removes exact matching style pointers from name groups,ignores SetName's boolean return and reinserts using the actual resulting name. Single-style deletion visits registered patterns but not the separately owned default;all-to-name teardown explicitly forces and visits the default.
- Impact: a nonempty style name does not prove an attached style pointer. Failed rename does not imply the requested name entered the registry. Direct formatting/default-state behavior is not a wholesale reset. These may be intentional ownership/lifecycle rules rather than defects.
- Local preservation: retain null/name and SET/default distinctions,exact pointer matching,actual-name re-insertion after failed rename and default-pattern separation. Native style resolution and absent derived caches are not emulated.

### CALC241 — builtin/API style aliases are ordered and pool page defaults differ from style setup

- Pinned source: `sc/source/core/tool/stylehelper.cxx`, ordered ScDisplayNameMap and ScStyleNameConversion; `sc/source/core/data/docpool.cxx` static defaults; `sc/source/core/data/stlsheet.cxx`, page GetItemSet setup.
- Observation: builtin `Heading 1` precedes compatibility programmatic alias `Heading1`. Programmatic `Heading1` resolves to display `Heading 1`,whose display-to-programmatic conversion then chooses `Heading 1`;a custom display `Heading1` is escaped with ` (user)`. Decoding removes one exact suffix before considering family or map. Pool ScaleToPages is1 and paper size is zero;document-backed page-style setup later installs scale-to-pages0 and configured paper size.
- Impact: alias round trips need not retain the old programmatic spelling,and pool defaults must not be mistaken for configured page style values. Source comments describe the compatibility and escaping intent;these are not asserted defects.
- Local preservation: keep initializer order,sentinel iteration,case-sensitive UTF16 suffix and one-suffix removal. Do not sort/deduplicate aliases,normalize spelling,replace pool values with style configuration or invent unavailable rich header/footer defaults.

## CALC242: Feature tag ASCII_US decoding retains upper-byte Windows-1252 mappings

Status: source-confirmed compatibility behavior whose relevance to malformed
font-axis tags is uncertain;preserved,not classified as a confirmed defect.

Pinned `vcl/source/font/Feature.cxx::featureCodeAsString` constructs a terminated
four-byte string and calls OStringToOUString with RTL_TEXTENCODING_ASCII_US.
The original `sal/textenc/textenc.cxx::aImplUSASCIIByteCvtData` explicitly uses
`aImplMS1252ToUniTab` for bytes0x80..0xff. Thus initialized tag0x807fff41 produces
Euro,U+007F,U+00FF,A rather than strict ASCII rejection or bytewise Unicode.
An embedded zero truncates the intermediate C string. The axis parser separately
accepts only ASCII letters,digits and spaces;this concerns direct aggregate tags.

Evidence: actual native table and converter plus literal expected-value tests in
`apps/office/src/vcl/source/font/FontVariation.test.ts`. The first test expectation
incorrectly assumed private-use mapping;source inspection corrected that
expectation while leaving the implementation and native descriptor unchanged.
Decision: retain original table selection,terminator behavior and float output;
do not introduce a host decoder or normalize malformed aggregate tags.

## CALC243: Numbering validity depends on SetLevel overload and conversion

Status: source-confirmed asymmetry;consumer consequences remain to be reviewed.

Pinned `editeng/source/items/numitem.cxx::SvxNumRule::SetLevel` reference overload
replaces a format only when the old slot is invalid or the new format differs.
Calling SetLevel(i,equalFormat,false) on an already valid slot therefore keeps
it valid. The pointer overload sets validity before calling the reference
overload;it can expose an equal previously invalid physical value without a
replacement. Get returns only valid formats;GetLevel ignores the validity bit.
`SvxConvertNumRule` uses GetLevel and writes every overlapping level with the
default true validity,so invalid physical source values become valid destination
values. Null source slots use source-kind fallbacks during this conversion.

Evidence: the original bodies and literal storage/identity/value assertions in
`apps/office/src/editeng/source/items/native-num-rule.test.ts`.
Decision: retain all three behaviors and the original overload ordering.
Do not normalize the validity bit or convert through the valid-only getter.

## CALC244: English EditEngine Asian defaults use the interface-font fallback

Status: source-confirmed default selection whose rationale is uncertain;preserved.

Pinned `editeng/source/items/textitem.cxx::GetDefaultFonts` requests CJK_TEXT with
LANGUAGE_ENGLISH_US. The shipped English DefaultFonts node in
`officecfg/registry/data/org/openoffice/VCL.xcu` has no CJK_TEXT property.
`DefaultFontConfiguration::getDefaultFont` therefore returns empty and
`vcl/source/outdev/font.cxx::OutputDevice::GetDefaultFont` calls
getUserInterfaceFont. Its configured UI_SANS lookup succeeds,so the no-device
OnlyOne branch uses the first configured interface font token,Segoe UI.
This is logical metadata;actual device substitution and glyph fallback can differ.

Evidence: original role/language array,config node and VCL fallback,plus literal
three-family assertions in `native-default-fonts.test.ts`. The prior shared helper
threw an invented exception for missing configured roles;the first new two tests
exposed that mismatch and their failing raw report is retained. The implementation
now follows the original fallback. Unknown enum roles also retain this release
fallback instead of that exception. No CJK family was hardcoded into production.
Decision: preserve these defaults and separate actual device font selection.

## CALC245: Rich-text style changes and field updates preserve different cache rules

Pinned `editeng/source/editeng/editobj.cxx` implements `SetStyleSheet` without
clearing portion info. `ChangeStyleSheetName` delegates to `ImpChangeStyleSheets`
without clearing it either. `ChangeStyleSheets`, however, clears it whenever
a paragraph matches, even when the requested name and family already equal the
previous values. This asymmetry may depend on the callers' layout responsibilities;
it is preserved rather than normalized.

Pinned `editeng/source/editeng/fieldupdater.cxx` passes every `EE_FEATURE_FIELD`
item to `UpdatePageRelativeURLs`, including table and unspecified fields. The
callback owns semantic selection. Neither it nor `updateTableFields` clears
portion info. Task57 tests actual field holders and cache identity through these
operations. These are source observations, not confirmed upstream defects.

## CALC246: Default header/footer areas are null but the XML diagnostic dereferences them

Pinned `sc/source/core/data/attrib.cxx` constructs ScPageHFItem with three empty
unique_ptr areas. Its `dumpAsXml` calls GetLeftArea/GetCenterArea/GetRightArea
and dereferences each result without a null guard. The separate successful UNO
PutValue path materializes missing areas through a real ScEditEngineDefaulter.
A caller may guarantee initialized areas before requesting diagnostics;that
precondition has not been established here,so this is a suspected issue rather
than a confirmed upstream defect. Task58 preserves default null areas and their
distinction from a real empty text value. The diagnostic and UNO content paths
remain unported;no normalization or replacement engine is added.

## CALC-247: Data-area clamping precedes retain-old and only-down modifiers

Status: source behavior retained;possible contract inconsistency.

In `sc/source/core/data/table1.cxx:940`,the comments say `bIncludeOld` retains
at least the initial area and `bOnlyDown` modifies only the final row. The method
nevertheless clamps both input column references to `aCol.size()-1` before either
modifier is considered. With the native initial one allocated column,an input
E9:E9 becomes A9:A9 even with include-old=true or only-down=true.
The complete native consumer/configuration intent is unverified. The port retains
this clamp and tests it with genuine initial column storage;no coordinate repair
or eager allocation is added. Task `202610210052-FZA8S9` records the evidence.

## CALC-248: IllegalArgumentException unknown-position documentation and generated zero default

Status: source-confirmed documentation/default discrepancy; not a confirmed defect.

Pinned `udkapi/com/sun/star/lang/IllegalArgumentException.idl` documents -1 when
ArgumentPosition is unknown. The original comprehensive cppumaker default
constructor nevertheless initializes the sal_Int16 member to zero, as prescribed
by the generator's scalar default rules. A default-constructed exception therefore
carries the first argument's index without the caller supplying a position.
Whether callers must explicitly assign -1 for unknown arguments is not specified
by the constructor contract. Task `202610210335-7QBK8C` retains native zero and
checks default/member/copy/move/assignment plus signed16 boundary values against
original generated C++ over unchanged libraries. Do not normalize the default to
-1 in browser code or replace the actual generated exception with a JS Error.

## CALC-249: approximate Kahan cancellation can discard an integer remainder

Status: suspicious numerical consequence; original portable native output reproduced.

In the pinned `sc/inc/kahan.hxx`, `KahanSum::get()` returns zero when the delayed
term and the compensated total have opposite signs and `rtl::math::approxEqual`
considers them equal in magnitude. This test precedes adding the delayed term.
The consumed non-SSE2 path consequently returns zero after adding
`1e16`, `1`, `-1e16` to a default accumulator, although their exact mathematical
sum is one. Reversing those three input terms produces the same result. This
may be intentional cancellation policy; the intended numerical contract and
upstream history have not been established.

Evidence: `scripts/calc-kahan-native-probe.mjs --check` compiles the unchanged
complete original header with verified full SAL dependencies. Cases zero and
one in `apps/office/src/sc/inc/native-kahan-cases.json` contain both initialized
input orders and bit-exact zero outputs from matching normal and ASan/UBSan
runs. `apps/office/src/sc/inc/kahan.test.ts` compares the actual local owner
against those original observations. The document aggregate test also retains
`=SUM(1E16;1;-1E16)` as zero, following the native reverse argument traversal.
The local accumulator preserves this source behavior; no numerical correction
is authorized by this observation. SSE2 and long-double paths remain outside
this native observation profile.

## CALC-250: full-sheet area teardown stops before the last slot

Status: suspicious source condition; exact boundary retained locally.

The optimized whole-sheet branch in `sc/source/core/data/bcaslot.cxx`,
`ScBroadcastAreaSlotMachine::EndListeningArea`, sets `pStop = ppSlots + nEnd`
and iterates with `++pp < pStop`. With the inclusive final offset
`nEnd == mnBcaSlots - 1`, this visits offsets zero through `nEnd - 1`.
The general range branch uses `nOff <= nEnd` instead. The corresponding
optimized deletion/update branches use the same ending bound.

The default native logarithmic distribution has 172032 slots per sheet, so
the optimized end-listening traversal ends at offset 172030. The initialized
geometry witness in `sc/source/core/data/bcaslot.test.ts` retains that exact
bound. This is source-derived evidence, not a compiled full-native area
lifecycle observation. Whether higher-level invariants guarantee an empty
last slot in these calls has not been established. The local ordinary area
machine preserves the source ending bound.

## CALC-251: nested area iteration resets the erased-entry shortcut

Status: source-derived reentrant edge; intent not established.

Both `ScBroadcastAreaSlot::AreaBroadcast` overloads set
`mbHasErasedArea = false` when beginning an iteration, including a nested
iteration of the same slot. Entries already marked for deferred erasure are
skipped only when this shortcut is true. A nested iteration after the last
listeners have been removed can therefore visit those marked entries and
report a broadcast attempt through their empty Svt broadcasters. Physical
erasure still waits for the outer iteration to finish.

The reentrant case in `sc/source/core/data/bcaslot.test.ts` retains this
source behavior: the nested call returns true while no extra listener callback
runs. Full compiled native area-object observations are not claimed. The
local code keeps the original reset and deferred-erasure order.

## CALC-252: mixed encoded NaN error payloads vary between native builds

Status: original complete native header observations differ across normal
and ASan/UBSan builds; no sanitizer error was reported.

`sc/inc/arraysumfunctor.hxx` intentionally sends non-NoValue NaNs back through
compensated floating arithmetic when rescanning an array containing encoded
empty values. Its source comment already questions the intended error
propagation. Multiple distinct encoded NaN errors can then compete through
ordinary arithmetic. An observation with encoded NoValue, encoded
DivisionByZero and 42 produces different NaN payloads on the second mutating
Kahan getter between the normal and instrumented native callers.

Evidence is retained in the task73 numeric observation archive, including
`ambiguous-driver.cpp` and both `ambiguous-*-caller.values` streams. The caller
uses unchanged complete original `arraysumfunctor.hxx`/`kahan.hxx` and verified
original SAL objects. The accepted bit-exact array fixture separately uses
4096 finite/NoValue-empty and isolated infinity profiles with identical normal/instrumented output.
Mixed error-NaN payload attribution is not certified by that fixture.

The local implementation retains source arithmetic and rescan ordering.
Mutable local double references use Float64Array backing so JavaScript packed
number-array canonicalization does not erase the only encoded NoValue payload
before the native rescan can recognize it. This storage adaptation preserves
native scalar bits; it does not resolve the upstream mixed-payload ambiguity.


## CALC-253: AutoSum adjacency checks only the scan axis

Pinned source: `sc/source/core/tool/token.cxx`,
`ScTokenArray::GetAdjacentExtendOfOuterFuncRefs`.

The four directional branches compare only the referenced row or column with
its neighboring scan coordinate. They do not require the other coordinate or
sheet to match the formula position. For example, a formula at A4 containing
`SUM(B1:B3)` reports a top-adjacent reference with extent row0,despite referring
to column B. The AutoSum classification in `sc/source/ui/view/viewfun2.cxx`
consumes this outcome when deciding whether to sum existing aggregates.

This is a source-derived suspicion rather than a certified whole-application
failure. Preserve the original axis-only checks;adding a same-column/same-row
filter would change the upstream contract. The actual-token witness is in
`sc/source/ui/view/native-autosum.test.ts`.

## CALC-254: a table area retained in RPN can be skipped by both traversal paths

Pinned source: `sc/source/core/tool/token.cxx`, anonymous `TokenPointers`,
`ScTokenArray::AdjustReferenceOnCopy` and `ScTokenArray::AdjustAbsoluteRefs`.

When a source-order `ScTableRefToken` retains the very same area token that
also appears in RPN, that area has at least two native owning references.
`getHandledToken` therefore returns the table token instead of its area,
with a comment that the area is handled in RPN. However, `skipToken` skips
an RPN token whose reference count exceeds one. Under this ownership graph,
neither adjustment loop visits the area reference.

This is a conditional source-derived suspicion. It does not establish that
the compiler produces this graph for an ordinary table formula, nor that
the full application exposes a user-visible failure. Keep the original
skip/projection rules. The actual retained-area/RPN identity vector is in
`sc/source/core/tool/token-copy.test.ts`;it checks the skipped outcome rather
than silently changing traversal to visit the area.

## CALC-255: a fixed-end group listener can notify a nonoverlapping member

Pinned source: `sc/source/core/tool/grouparealistener.cxx`,
`FormulaGroupAreaListener::collectFormulaCells(SCROW,SCROW,...)`.

When the start row is relative and the end row is fixed, the method first
checks the changed span against the top member's range. Its subsequent loop
uses `nRefRow1 <= nRefRow2`, where the second value is the fixed reference end;
it does not stop at the changed span's last row.

For a valid three-cell group referencing row ranges [2,4], [3,4], [4,4],
a change confined to row3 selects all three formulas. The final member's
range does not overlap the changed row. This appears to cause excess dirty
notification rather than an incorrect value by itself. Preserve the original
loop bound;the actual grouped-cell/column witness is in
`sc/source/core/tool/group-area-listener.test.ts`. This is source-derived
evidence,not a whole-application native differential.

## CALC-256: direct area deletion can leave a pending grouped-area pointer

Pinned source: `sc/source/core/data/bcaslot.cxx`,
`ScBroadcastAreaSlot::DelBroadcastAreasInRange`, `EraseArea`,
and `ScBroadcastAreaSlotMachine::BulkBroadcastGroupAreas`.

When direct range deletion removes an area's last slot membership during a
bulk broadcast, `DelBroadcastAreasInRange` removes it from the ordinary
`aBulkBroadcastAreas` set and deletes it. It does not remove the area from
`m_BulkGroupAreas`. In contrast, the last-membership path in `EraseArea`
explicitly calls `RemoveBulkGroupArea`. If a grouped area was already queued
when direct deletion frees it, the grouped map may retain a dangling pointer
until its later flush.

This is a conditional ownership suspicion. No native use-after-free execution
or reachable whole-application failure has been established. Retain the
distinct source removal points. JavaScript GC replaces physical deletion;
do not manufacture native dangling-memory behavior or silently add the missing
group-map removal to the direct-deletion path.

## CALC-257: failed column cursor initialization remains cached

Reference: `sc/source/core/data/mtvelements.cxx`,
`ColumnBlockPositionSet::getBlockPosition`, pinned LibreOffice source
`9bc445578031fecf56086729d8e4940c77e14d65`.

The first lookup inserts a `ColumnBlockPosition` before calling
`InitColumnBlockPosition`. If initialization fails, the method returns null
without erasing the inserted entry. A second lookup for the same sheet and
column returns that retained entry directly, without another initialization.
Thus a missing-sheet lookup can return null first and an uninitialized cursor
on repetition.

This is a conditional caller-contract suspicion; no whole-application native
failure is established. Preserve insertion, lookup and failure ordering.
The source-bound context test observes the cached owner through public lookup
without consuming its uninitialized iterators. Managed allocation does not
simulate native allocator failure or physical mutex behavior.

The integration replay reached this case through `ScColumn::DeleteBeforeCopyFromClip`
in `sc/source/core/data/column4.cxx`. The first call targeted a column with no
destination sheet and returned early. After the sheet was inserted, calling
again with the same paste context and content deletion enabled reached cell
storage with an uninitialized cursor. The TypeScript replay threw while
converting an undefined cursor offset to `BigInt`. The test clears the
operation cache after inserting the sheet so the separate flag boundary uses
an initialized cursor. This reproducer concerns reuse of a paste context
across a sheet topology change. Native execution of that sequence remains unverified.

## CALC-258: unspecified parameter classifications stop returning Value after slot six

Reference: `sc/source/core/tool/parclass.cxx`, the assumptions above `pRawData`
and `ScParameterClassification::GetParameterType`, pinned LibreOffice source
`9bc445578031fecf56086729d8e4940c77e14d65`.

The introductory comment says unspecified opcodes accept only Value parameters,
without a parameter-count check or Bounds result. The executable lookup instead
returns Value for the seven zero-initialized parameter slots, but Bounds for
indices seven and above when the opcode has no repeated-parameter definition.
For example, `ocAbs` is absent from the static table; its parameter six resolves
to Value and parameter seven resolves to Bounds. The return-type sentinel still
resolves to Value.

This is a source-comment/lookup-contract discrepancy, not an established valid
formula regression: ABS itself does not accept eight arguments. Preserve the
runtime lookup, including UInt16 narrowing and the distinct return sentinel.
Independent source vectors cover the boundary;no whole-native class execution
or user-visible LibreOffice failure is claimed.

## CALC-259: the first Ctrl-click includes the old active cell

Status: surprising behavior; explicitly described as an intentional upstream
workaround, not a confirmed defect.

Pinned `sc/source/ui/view/select.cxx`, `ScViewFunctionSet::SetCursorAtCell`,
lines 793–811, handles a Ctrl-click with no previous marks by initializing a
block at the old cursor before initializing the clicked cell. The source
comment labels this `#i3875# *Hack*` and explicitly requires both old and new
cells to be highlighted. Its same-cell case retains one marked cell.

Example: with A1 active and no marked range, Ctrl-click D4 selects A1 and D4;
it does not select D4 alone. The normal subsequent Ctrl-click branch can
subtract already marked cells through native negative block conversion.

Evidence: the pinned source and the actual owner vector in
[mouse-block.test.ts](../../apps/office/src/sc/source/ui/view/mouse-block.test.ts)
(`keeps original function-set anchors and the first-Ctrl-click old cursor
inclusion`). Full historical issue context and the upstream selection engine's
other modes have not been audited. Decision: preserve this branch and its
original defaults without replacing it with a browser-only selection rule.

## CALC-260: updated global names normalize the sheet only on insertion

Status: surprising contract asymmetry; not a confirmed upstream defect.

Pinned `sc/source/core/data/refupdatecontext.cxx`, lines 18–65,
`UpdatedRangeNames::setUpdatedName`, maps every sheet index below -1 to -1.
The three readers `isNameUpdated`, `getUpdatedNames` and `isEmpty` perform
literal key lookups without applying that normalization.

After `setUpdatedName(-8, 4)`, querying sheet -1 reports the updated name,
whereas querying sheet -8 reports absence. Callers must use the canonical
global-name index when reading. The local owner preserves the asymmetry;
it does not normalize every public method for convenience.

Evidence: the pinned methods and the actual value-owner scenario in
[clipboard-reference.test.ts](../../apps/office/src/sc/source/core/data/clipboard-reference.test.ts)
(`retains original sparse column output and insertion-only global-name normalization`).
No claim is made that a defined upstream caller passes a noncanonical index
to the readers. Decision: retain the original insertion and lookup behavior.

## CALC-261: filtered block copying adds the no-row sentinel to its count

Status: reachable in the native row-oriented multi-source paste path.

Pinned `sc/source/core/data/FilterData.cxx`, `firstNonFilteredRow`, returns
`std::numeric_limits<SCROW>::max()` when no eligible row is found. Pinned
`sc/source/core/data/document.cxx`, `CopyNonFilteredFromClip`, lines 2893–2920,
adds the difference between that result and the old source row to its
filtered-row count before checking whether the result exceeds the source end.
It also publishes that sentinel through the source-row output.

For a source cursor of 1 and an entirely filtered range ending at row 5,
the helper returns 2147483646 and advances the cursor to 2147483647. It does
not return the five filtered rows in the requested interval. The row-oriented multi-source paste subtracts this count from the
source block height. A filtered last row can therefore displace later
selected blocks outside the worksheet. The filtered transpose route
counts the visible rows separately.

Evidence: [packed paste applies the filtered count](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3229), the pinned helpers,
[disjoint source paste regression](../../apps/office/src/sc/browser/presentation/calc-disjoint-copy.test.tsx) and
[clipboard-block.test.ts](../../apps/office/src/sc/source/core/data/clipboard-block.test.ts)
(`retains signed SCROW-max sentinel and its original filtered-row count accumulation`).
Decision: preserve the original accumulator and output instead of clamping them.

## CALC-262: empty selected Undo initialization retains one null sheet slot

Status: surprising diagnostic fallback; not a confirmed defect in a defined UI call.

Pinned `sc/source/core/data/markdata.cxx`, `ScMarkData::GetLastSelected`,
lines 194–200, reports a diagnostic and returns 0 when no sheet is selected.
Pinned `sc/source/core/data/document.cxx`, `ScDocument::InitUndoSelected`,
lines 2076–2105, loops inclusively through that result and appends a null slot
for every unselected sheet. Thus an empty selection leaves the Undo document
with a table-vector size of 1 and `FetchTable(0) == nullptr`.

Evidence: the pinned methods and
[clipboard-undo-init.test.ts](../../apps/office/src/sc/source/core/data/clipboard-undo-init.test.ts)
(`replaces previous Undo content with exactly selected sparse sheets and independent option defaults`).
Whether ordinary upstream UI callers can supply an empty selection has not
been established. Decision: preserve the slot and original diagnostic fallback,
without replacing the result with an empty vector.

## CALC-263: single-row paste changes the manual-size bit only on its first destination row

Status: surprising propagation asymmetry; not a confirmed upstream defect.

Pinned `sc/source/core/data/table7.cxx`, `ScTable::CopyOneCellFromClip`,
lines 149–160, copies the source height to the entire destination row range
when the destination spans all columns. Its following manual-size flag update
uses the single-row overload `OrValue(nRow1, ...)` or `AndValue(nRow1, ...)`.
The other destination rows retain their previous manual-size flags.

For destination rows 2–4 with initially automatic flags, copying a manually
sized source row sets all three heights but leaves manual flags true,false,false.
Copying an automatic source onto initially manual destination rows leaves
false,true,true. Hidden source rows still supply their original nonzero height.

Evidence: the pinned method and
[clipboard-single-row.test.ts](../../apps/office/src/sc/source/core/data/clipboard-single-row.test.ts)
(`copies whole-row heights but updates only the first destination row's manual-size flag`).
Decision: preserve both the full-range height update and the first-row-only
flag update without extending that flag mutation for consistency.


### CALC-264 — End-listening output rows describe different visited objects

- Pinned source: `sc/source/core/data/column4.cxx`, `EndListeningFormulaCellsHandler` and `ScColumn::EndListeningFormulaCells`.
- The handler assigns its start row at every visited formula block and can backtrack it to a shared top. It assigns the end row only when it visits a shared top;singletons never update that field.
- A singleton-only interval therefore returns its row as start and `-1` as end. A later singleton block can leave start greater than the end of an earlier visited shared group. With no formulas anywhere in the column,the wrapper leaves both caller outputs untouched;with formulas elsewhere but none in the requested interval,it writes `-1` into both outputs.
- Impact: these outputs are not a normalized covering interval. Consumers must preserve the original sentinel and assignment contract;the port intentionally retains it. This may be intentional metadata rather than a defect.
- Evidence: `apps/office/src/sc/source/core/data/delayed-copy-listening.test.ts` uses real separated shared groups and a singleton to observe all four cases.


### CALC-265 — Column Undo forwards a mark flag without the mark data

- Pinned source: `sc/source/core/data/column.cxx`, `ScColumn::UndoToColumn` and `ScColumn::CopyToColumn`;`sc/inc/column.hxx` supplies the null mark-data default.
- `UndoToColumn` forwards `bMarked` for the edited rows but never supplies a `ScMarkData` pointer. Its own source comment asks `TODO: bMarked ????`. `CopyToColumn` enters its marked branch only to require non-null multi-mark data;with the default null pointer it copies no edited cells.
- Formula-only copies before and after the edited rows explicitly pass false and still run. Consequently,`bMarked=true` can update outside formulas while leaving the selected payload unchanged.
- This may be an unused caller profile rather than an active UI defect. The port preserves the exact flag/default interaction and does not synthesize selection data or force the argument false.
- Evidence: `apps/office/src/sc/source/core/data/native-table-undo.test.ts` uses real compiled Undo snapshots and destination formula dependencies to verify both branches.


### CALC-266 — Range-list reconstruction appends a default range after extraction fails

- Pinned source: `sc/source/core/tool/reftokenhelper.cxx`, `ScRefTokenHelper::getRangeListFromTokens` and `getRangeFromToken`.
- The loop creates a default `ScRange`,ignores the boolean result of `getRangeFromToken`,and appends that range unconditionally. Its call also leaves `bExternal` at the original false default.
- A scalar/non-reference token therefore appends A1 rather than being dropped. An external-reference token is rejected by the default internal-family extraction and also appends A1. Existing output ranges remain in the list.
- Callers may rely on an internal-reference-only invariant;this observation is not a claim of an active UI defect. The port retains the default-range append and the original external-flag default.
- Evidence: `apps/office/src/sc/source/core/tool/reftokenhelper.test.ts` uses real scalar,internal and external tokens and observes their output ranges.

### CALC-267 — External reference intersection filters file IDs but not table names

- Pinned source: `sc/source/core/tool/reftokenhelper.cxx`, `ScRefTokenHelper::intersects`.
- After checking internal/external families,the function compares external file IDs and numeric range coordinates. It never compares the external tokens' table-name strings. The separate joining helper in the same file does compare those strings.
- Two real external tokens with the same file ID and intersecting numeric sheet/row/column spans can therefore intersect even when their table names differ. This may reflect a caller-specific sheet-coordinate invariant rather than a defect.
- The port preserves the original comparison order and does not add a table-name filter. `reftokenhelper.test.ts` verifies both different-file rejection and the different-name/same-file result using actual external reference owners.

### CALC-268 — Active Timer.SetTimeout retains the original task timestamp

- Pinned source: `vcl/source/app/timer.cxx`, `Timer::SetTimeout`, `Timer::UpdateMinPeriod`; `vcl/source/app/scheduler.cxx`, `Task::Start`.
- The comment says an active timeout change renews the clock, but `SetTimeout` changes the duration and requests a system-timer wakeup without changing the task record's `mnUpdateTime`. Readiness still uses the original record timestamp plus the new duration.
- For a timer started at tick1000 with timeout100, changing the timeout to20 at tick1010 leaves its task deadline at1020. An independent scheduler wakeup observes the remaining10 ticks; it does not establish a new deadline at1030.
- This may be intentional elapsed-time behavior with an imprecise comment, rather than a defect. The port preserves the source timestamp and earlier-wakeup selection. `apps/office/src/vcl/source/app/native-scheduler.test.ts` verifies actual native owners through the browser system-timer boundary.

### CALC-269 — Marked column-copy recursion resets clone flags

- Pinned source: `sc/source/core/data/column.cxx`, `ScColumn::CopyToColumn`;`sc/inc/column.hxx` supplies the default `ScCloneFlags::Default` argument.
- The marked branch forwards the context,clipped rows,copy flags,destination,mark pointer and link policy to its recursive unmarked call,but omits `nCloneFlags`. An explicit nondefault clone policy therefore becomes Default for actual marked spans.
- The port preserves this omission instead of forwarding the outer policy. Nondefault unmarked clone services remain an explicit unsupported boundary of the represented local-reference profile.

### CALC-270 — Table geometry copy positions width iterators before replacing their array data

- Pinned source: `sc/source/core/data/table2.cxx`, `ScTable::CopyToTable`;`sc/inc/compressedarray.hxx`, `ScCompressedArray::Iterator`.
- Both width iterators are positioned before destination `CopyFrom`. Iterator dereference subsequently uses the live array at the retained compressed-entry index,while increment advances the retained logical region. CopyFrom can replace the destination run partition.
- The later width-change comparison therefore does not compare a stable snapshot of pre-copy widths. This may depend on caller/run-partition invariants;it is not established as an active UI defect.
- The port uses the genuine compressed-array iterator owners in the same order;it does not replace them with fresh point lookups or pre-copy width snapshots.

### CALC-271 — Number-format locale cache retains four entries for its size-three constant

- Pinned source: `i18npool/source/numberformatcode/numberformatcode.cxx`, `NumberFormatCodeMapper::getFormats`.
- On a cache miss,the code defines `FORMATELEMENTCACHE_SIZE = 3`,pops the oldest entry only when the current size is strictly greater than that constant,and then appends the new locale. The fourth distinct locale grows the cache from three to four entries;later misses retain four entries by popping before appending.
- This may be an intentional soft limit or an imprecise constant name rather than an active defect. Preserve the strict `>` comparison and insertion order when this native mapper owner is ported;do not change it to `>=`.
- The mapper port preserves the strict comparison and FIFO order. `apps/office/src/i18npool/source/numberformatcode/numberformatcode.test.ts` observes actual Locale/OUString ownership:four distinct locale values remain retained,a hit does not refresh their order,and a fifth locale releases the first cached value while an already returned format code remains valid. The separate locale resource-field binding has no fabricated cache.

### CALC-272 — Default adjustment leaves multiple medium defaults enabled

- Pinned source: `svl/source/numbers/zforlist.cxx`, `SvNFFormatData::ImpAdjustFormatCodeDefault`.
- The comment promises one default for a format-code group. The MEDIUM arm records the latest index but does not clear earlier medium defaults;the final assignment enables the latest default without disabling its predecessors. Duplicate-medium input therefore retains multiple defaults.
- Optional locale-data diagnostics report duplicate defaults but do not repair them. This may rely on valid source locale catalogs rather than cause a current UI defect. Preserve the original algorithm and test duplicate-medium input instead of silently normalizing it.

### CALC-273 — Additional-format insertion range guard cannot reject a uint32 position

- Pinned source: `svl/source/numbers/zforlist.cxx`, `SvNFFormatData::ImpInsertFormat`.
- The additional-format branch computes `nCLOffset = nPos - (nPos % SV_COUNTRY_LANGUAGE_OFFSET)` and subsequently checks `nPos - nCLOffset >= SV_COUNTRY_LANGUAGE_OFFSET`. For every uint32 `nPos`,the difference is exactly its remainder modulo10000 and is therefore between0 and9999. The guard cannot report "too many format codes" for a valid argument.
- The caller's additional-format loop has a separate block-capacity check;this observation does not establish an active UI defect. The port preserves the same selection/insertion results and documents the unreachable guard proof instead of inventing an input outside the unsigned argument domain or changing the offset calculation.

### CALC-274 — Ethiopian Tigrinya locale falls back to US English despite an Eritrean data service

- Pinned source: `i18npool/source/localedata/localedata.cxx`, `aLibTable`, `lcl_LookupTableHelper::getFunctionSymbolByName`, `LocaleDataImpl::getFallbackLocaleServiceNames` and `getFunctionSymbol`;`i18nlangtag/source/isolang/isolang.cxx`, native Tigrinya language-country entries.
- The data-service table registers `ti_ER` but not `ti_ET`. An ordinary `ti_ET` request tries its exact service and then language-only `ti`. The latter resolves through the native first Tigrinya fallback entry `ti_ET`,which is also absent,so the final `en_US` service is selected. The existing `ti_ET.xml` file alone does not register a service.
- This may be an intentional registration/default choice;no active UI defect is established. Preserve the service-table and fallback order instead of choosing `ti_ER` because it looks linguistically closer. The loaded-identity tests retain `[en,US,empty]` for this request.

### CALC-275 — BCE date normalization advances overflow days toward earlier months

- Pinned source: `comphelper/source/misc/date.cxx`, `comphelper::date::normalize`.
- For a negative year,day overflow subtracts the current month length and decrements the month,or decrements the year and selects December. For example,`32/01/-2` becomes `01/12/-3`;the positive-year branch instead advances to the following month.
- This may reflect historical packed-date conventions rather than an intended chronological normalization rule. Preserve the original branch direction,including the minimum-year clamp;do not replace it with JavaScript Date or a generic forward-month algorithm.

### CALC-276 — Month normalization can wrap the signed16 year instead of saturating

- Pinned source: `comphelper/source/misc/date.cxx`, `comphelper::date::normalize`, `sal_Int16` year assignments.
- Month overflow performs `rYear += rMonth / 12`;month zero performs `--rYear`. On the represented two's-complement signed16 narrowing profile,`01/13/32767` becomes `01/01/-32768`,and `01/00/-32768` becomes `01/12/32767`. The separate day-overflow branches explicitly clamp year endpoints instead.
- These are boundary inputs and no active UI defect is established. Preserve native-width assignments and the source's distinct month/day policies;do not silently saturate month-induced year changes.

### CALC-277 — Zero suppression leaves the output color pointer unchanged

- Pinned source: `svl/source/numbers/zforlist.cxx`, numeric `SvNFEngine::GetOutputString`.
- When `GetNoZero()` is true and the number equals zero,the function clears the output text and returns before resetting or assigning `ppColor`. A caller-provided previous color therefore remains present. Regular General output clears the pointer through the parsed entry.
- A higher-level caller may initialize its pointer for every request,so this is not established as an active cell-rendering defect. Preserve the early-return order and the retained pointer in direct engine/formatter tests.

### CALC-278 — String-output documentation promises empty text but General preserves input

- Pinned source: `include/svl/numformat.hxx`, string `GetOutputString` comment;`svl/source/numbers/zforlist.cxx`, string `SvNFEngine::GetOutputString`.
- The header says a format without text type or a fourth subformat yields an empty output string. The implementation instead resets the color pointer and copies the input string when both conditions are absent. General therefore preserves ordinary text,including input/output aliasing.
- This appears to be stale documentation rather than a runtime defect. Preserve the actual copied-input behavior;do not clear General text to follow the contradictory comment.

### CALC-279 — Single-row fast-path reference delta uses the post-loop source column

- Pinned source: `sc/source/core/data/document10.cxx`, `ScDocument::CopyOneCellFromClip`, source-column preparation and following `RefUpdateContext`.
- The preparation loop increments `aSrcPos` after every source column,including the final one. The subsequent `mnColDelta = nCol1 - aSrcPos.Col()` therefore uses the first column after the source range rather than its starting column. For a one-column source at column0 pasted at column2,the recorded delta is1 rather than2.
- The existing clone path already relocates relative references,and no active incorrect result is established by the admitted local-sheet scenarios. Preserve the exact post-loop position and delta calculation;do not silently change it to the initial source coordinate.

### CALC-280 — Single-row paste traverses unselected sheets inside the selected envelope

- Pinned source: `sc/source/core/data/document10.cxx`, `ScDocument::CopyOneCellFromClip`;`sc/source/core/data/document.cxx`, `getMarkedTableRange` and `CopyFromClip`.
- The context stores the first and last populated selected sheets. The single-row fast path then copies to every sheet in that interval without checking `ScMarkData::GetTableSelect`,while pre-deletion and generic block copying do check the marks. With sheets0 and2 selected,a one-row source also overwrites sheet1.
- The actual native control flow is preserved and covered with genuine documents and sparse marks. Do not silently restrict the fast path to selected sheets;the upstream inconsistency needs a separate reviewed decision.

### CALC-281 — Single-row paste fast path does not consult source filtering

- Pinned source: `sc/source/core/data/document.cxx`, `CopyFromClip`;`sc/source/core/data/document10.cxx`, `CopyOneCellFromClip`.
- `CopyFromClip` computes source dimensions with `bIncludeFiltered`,but attempts the single-row fast path before the filtered/generic branch. That fast path has no include-filtered parameter or row-filter guard. A fully filtered one-row source therefore still copies with `bIncludeFiltered=false` in the represented direct core call.
- Preserve the actual dispatch order and copied result. Higher UI layers may avoid this call for an entirely filtered source;no broader UI defect is asserted here.

### CALC-282 — UndoToDocument overloads disable auto-calculation on different documents

- Pinned source: `sc/source/core/data/document.cxx`, coordinate and range `ScDocument::UndoToDocument` overloads.
- The coordinate overload constructs `AutoCalcSwitch(rDestDoc,false)`,while the range overload constructs `AutoCalcSwitch(*this,false)`. The latter therefore disables calculation on the source Undo document rather than directly on the destination;its paired-sheet traversal and tail sentinel also differ from the coordinate overload.
- No active incorrect result is established by the represented restoration scenarios. Preserve both actual receivers,guards and tail ranges;do not normalize the overloads into one supposedly equivalent implementation.


### CALC-283 — FitToUnfilteredRows fits the whole sheet tail rather than the requested row count

Pinned `sc/source/ui/view/viewutil.cxx:257` sets the range end to `LastNonFilteredRow(start, MaxRow)` and compares the entire tail's nonfiltered count with the requested count. On an otherwise unfiltered sheet, requesting two rows from row5 returns false but expands the end to MaxRow. A multi-sheet input still mutates its first-sheet end before returning false. Preserve this behavior;tests use real compressed filter runs and check mutation on both success and failure.

### CALC-284 — Filtered merged cursor can replace MULTI mark type in GetSimpleArea

Pinned `sc/source/ui/view/viewdata.cxx:1142` assigns MULTI for disconnected marks,then resolves the cursor's merged rectangle. If that rectangle contains a filtered row,the later branch replaces MULTI with SIMPLE_FILTERED. The actual marks stay disconnected. Preserve this ordering and resulting fill/paste admission rather than retaining MULTI artificially.

### CALC-300 — OOXML content-type helper searches extension defaults before full-part overrides

- Source: pinned `comphelper/source/xml/ofopxmlhelper.cxx`, `OFOPXMLHelper::GetContentTypeByName`.
- Observation: the helper searches the extension key in Overrides and Defaults before searching the full part key. Given default `xml = application/xml` and override `/xl/workbook.xml = document-main`, it returns `application/xml`. This is surprising relative to OPC override precedence. The separate `ZipPackage::parseContentType` applies defaults then overrides; no incorrect desktop document result or reachable consumer defect is established here.
- Preservation: retain exact search order, case-sensitive matching and first duplicate. `apps/office/src/comphelper/source/xml/ofopxmlhelper.test.ts` pins this result. Main-part selection uses the native office-document relationship path rather than changing this helper to infer a format from an extension. Shared finding also appears in the other application's issue ledger.

### CALC-301 — shared fast serializer preserves assumed existing x-escape prefixes

- Source: pinned `sax/source/tools/fastserializer.cxx`, `FastSaxSerializer::write`.
- Observation: `_x005F_xHHHH_` is treated as already escaped and emitted unchanged; `_x0020_` is deliberately left unchanged too. The original code assumes an earlier failure to unescape such values. A literal input with that spelling can consequently change when a consumer decodes it as an OOXML basic string. Spreadsheet reachability and desktop impact remain unverified.
- Preservation: retain the original predicates and adjacent-pattern suppression in the shared DOCX/XLSX export serializer. Tests verify emitted bytes; no broader desktop defect is claimed.

### CALC-302 — sorted fast-serializer marks can omit initial unknown-token output

- Source: pinned `sax/source/tools/fastserializer.hxx`, `ForSort`; `fastserializer.cxx`, `setCurrentElement`, `append` and `sort`.
- Observation: output initially belongs to bucket zero. A token absent from the supplied order does not change the current bucket, and sorting emits only listed buckets. Initial output can therefore disappear, later unknown elements remain with the preceding recognized element, and duplicate order entries duplicate output. Reachability from supported Calc exports and desktop impact remain unverified.
- Preservation: retain native zero initialization, sticky bucket selection, supplied-order iteration and sorted PREPEND-to-APPEND behavior. Shared tests assert emitted bytes without adding an unknown bucket or normalizing the order.

### CALC-303 — shared SAX cache forwards a sequence backed by its reused buffer

- Source: pinned `sax/source/tools/CachedOutputStream.hxx`, `flush`/`writeBytes`; `include/com/sun/star/uno/Sequence.hxx`, `toUnoSequence`.
- Observation: flush forwards a UNO reinterpretation of its cache sequence and then reuses raw storage on later writes. A native output stream retaining a Sequence copy could observe subsequent mutations, including length changes. Copy-on-write/retention behavior and a user-visible Calc defect remain unverified; this is a source-level suspicion.
- Preservation: retain original buffer reuse and flush sequencing. The host stream binding consumes borrowed byte views synchronously, and the actual ZIP stream copies immediately. Native allocator, ABI and retained-sequence semantics are not simulated or certified.

- The native byte-owner connection now has a local witness using genuine SAL ByteSequence/toUnoSequence and retained UNO Sequence copies: overwriting the cache changes the earlier value, and a later flush changes its observed length. The port deliberately retains this mutation and adds no COW repair. This is not a compiled upstream ABI witness or evidence of an application-visible defect. Actual ZIP output consumes the native sequence synchronously and copies at the archive transport boundary.

### CALC-304 — initial fast-serializer mark failure can retain an inconsistent empty flag

- Source: pinned `sax/source/tools/fastserializer.cxx`, `mark`, `mergeTopMarks` and element starts.
- Observation: mark pushes before a fallible cache destination switch and sets its independent empty flag afterwards. A flush failure can therefore leave a nonempty stack with an empty flag. Merge follows the flag and returns; starts bypass mark-element flushing, while the end invariant is no longer satisfied. Supported Calc export reachability and desktop impact remain unverified.
- Preservation: retain flag defaults, update order and release-build guard. Shared tests use a genuinely closed ZIP stream; no stack rollback or flag normalization is added.

### CALC-305 — full-list VML attribute prefix bypasses all XML escaping

- Source: pinned `sax/source/tools/fastserializer.cxx`, `FastSaxSerializer::writeFastAttributeList`.
- Observation: the prefix exception for `#_x0000_t` or `_x0000_t` disables the entire escape path, including quotes and ampersands, rather than only OOXML x-escaping. A matching value containing XML punctuation can therefore produce malformed attribute syntax. Desktop reachability is unverified. Native duplicate attributes are also emitted in release builds; their check is debug-only.
- Preservation: retain prefix checks and raw emission, duplicate ordering and the independent queued token/value vector. Exact byte tests cover both prefixes and ordinary escaped attributes without introducing a sanitizer.

### CALC-306 — configured font lower_bound does not select a shorter prefix entry

- Source: pinned `unotools/source/config/fontcfg.cxx`, `StrictStringSort` and `FontSubstConfiguration::getSubstInfo`.
- Observation: the source comment discusses matching a longer search name with a shorter configured prefix. Strict Unicode `lower_bound` already excludes such a shorter prefix because it sorts before the longer search. The subsequent length/prefix guards therefore admit exact names but do not implement that described prefix fallback. A search for `liberationsansblack` misses the configured `liberationsans` entry. Desktop font-export impact remains unverified.
- Preservation: keep native lower_bound direction and both guards, with no predecessor/longest-prefix fallback. Tests over the shipped VCL data retain exact matching and the missed prefix behavior.

### CALC-285 — CSV import and export give token 6 different meanings

Pinned `sc/source/ui/dbgui/asciiopt.cxx` writes token 6 as `bQuotedFieldAsText`, while `sc/source/ui/dbgui/imoptdlg.cxx` reads that same token as `bQuoteAllText` when an imported CSV is later exported. Selecting quoted fields as text during import can therefore cause every text cell to be quoted on export, even though the two options express different user choices. This may be a deliberate compatibility concession for the shared persistent filter string; no confirmed upstream defect is claimed. Preserve the token mapping in both Calc option owners instead of silently translating one meaning into the other.

### CALC-286 — CSV import strips a terminal line feed from quoted data

Pinned `sc/source/ui/docshell/impex.cxx`, `ScImportExport::ExtText2Doc`, removes one trailing `\n` from every field returned by `ScanNextFieldFromString`. A quoted field whose intended content ends in a line feed, such as `"A\n",2`, therefore imports as `A` rather than `A\n`. The comment attributes this to broken CSV generators, but the rule also affects valid quoted data. Preserve the one-character trim in our importer; a source change would need separate upstream review.

### CALC-287 — CSV trailing empty field depends on the pass-start range width

Pinned `sc/source/ui/docshell/impex.cxx`, `ScImportExport::ExtText2Doc`, captures `const nLastCol = nEndCol` once at the start of each pass, outside the row loop. It sets `bIsLastColEmpty` after a field only when the next destination column equals that captured value. Although `nEndCol` grows after each row, `nLastCol` does not change until another pass starts. With the whole-document constructor, `bUndo` is false and the sole pass starts at column zero: neither row of `A,\nB,` clears a pre-existing second cell, even with skip-empty disabled. An Undo range-determination pass can give the subsequent writing pass a different captured width. If the trailing-empty flag is set and the source column has `SC_COL_SKIP`, it remains set until a non-skipped column clears it. Preserve the pass boundary, range-width condition and skip handling. The earlier local description and tests incorrectly treated the captured width as changing after each row; they have been corrected against the source loop.

### CALC-288 — Fixed-width quoted CSV admits one character past its cell limit

Pinned `sc/source/ui/docshell/impex.cxx`, `lcl_GetFixed`, tests `nSpace - nStart - 3 <= nArbitraryCellLengthLimit` for a quoted field, but the accepted copy length is `nSpace - nStart - 2`. With the limit at 65,535, a quoted field containing 65,536 characters is copied intact without setting `bOverflowCell`; one more character takes the truncating overflow branch. Preserve this boundary and overflow flag rather than normalizing it to the unquoted-field check.

### CALC-289 — Embedded NUL fills the input scanner's fragment capacity

Pinned `svl/source/numbers/zforfind.cxx`, `NextNumberStringSymbol` stops at the first NUL without advancing its pointer, while `NumberStringDivision` continues until the pointer reaches the `OUString` length or twenty fragment slots have been filled. For `1\0A`, the scanner records `1` followed by nineteen empty nonnumeric fragments; downstream classification rejects the input at the capacity check. Preserve the source cursor and slot behavior rather than skipping or truncating the NUL.

### CALC-290 — UTF-16BE line reader swaps the compacted index after a NUL

Pinned `tools/source/stream/stream.cxx`, `SvStream::ReadUniStringLine`, swaps `buf[n]` before reading `c = buf[j]`. The two indices diverge after an embedded NUL because `n` counts retained code units while `j` counts source units. With a UTF-16BE BOM and code units `A`, NUL, LF, CR, `B`, CR, the LF and CR are read from their unswapped slots, are not recognized as line breaks, and the returned line contains `A\u0A00\u0D00\u4200\u0D00`. This differs from the apparent intent to skip NUL and split lines. The consumed local `SvStream` path preserves the original swap/compaction order, with a literal byte witness in `apps/office/src/tools/source/stream/stream.test.ts`. Source inspection and the ported test support this observation; a compiled native differential run remains outstanding.

### CALC-291 — Fixed-width CSV omits the final empty column's padding

Pinned `sc/source/ui/docshell/docsh.cxx`, `ScDocShell::AsciiSave`, writes fixed-width padding for an empty column only while its index is less than `nEndCol`. A populated cell at `nEndCol` writes its own width, but an empty final column contributes no width on a sparse or entirely empty row. For cells `A1=A` and `C3=C` at five-character widths, the first two exported rows contain only ten characters before their line feeds, while the third contains fifteen. An entirely empty sheet exports only a line feed. The asymmetry may be unintended, but complete caller expectations are not established. Preserve the source loop bounds and row terminators; the local CSV export tests cover both cases.

### CALC-292 — Indian grouping accepts either group width at each separator

Pinned `svl/source/numbers/zforfind.cxx`, `ImpSvNumberInputScan::GetThousandSep`, checks the following numeric fragment against both the current width and `DigitGroupingIterator::advance()` width. With the `{3,2,0}` grouping used for India and Bhutan, a separator followed by either two or three digits passes at this stage. The source FIXME notes that the method does not track separator positions and can therefore accept mixed widths. Later classification may reject some complete strings; no end-to-end acceptance claim is made. Preserve this predicate and its short-circuit order, with local scanner tests for both widths.

### CALC-293 — Stream line limit skips one character after truncation

Pinned `tools/source/stream/stream.cxx`, `SvStream::ReadLine` and `SvStream::ReadUniStringLine`, clamp `nTotalLen` to the caller's maximum and then advance the seek position by one byte or UTF-16 code unit whenever the buffered read moved beyond that position. This correctly consumes a line terminator when the limit coincides with it, but on a longer line it discards the first character beyond the limit. For `ABCDE\n` with a limit of three bytes, consecutive reads return `ABC` and `E`; `D` is lost. Preserve the original seek behavior in the consumed `SvStream` path. CSV passes its own large source line limit, so this observation concerns oversized input rather than ordinary CSV rows.

### CALC-294 — Digit grouping depends only on country for India and Bhutan

Pinned `unotools/source/i18n/localedatawrapper.cxx`, `LocaleDataWrapper::loadDigitGrouping`, assigns `{3,2,0}` for every locale whose LC_INFO country is `IN` or `BT`, and `{3,0,0}` everywhere else. Its own TODO says this is simplified and that free-form grouping would require a new locale-data element and API. Consequently the grouping sequence cannot reflect a language-specific pattern within one country or another country's non-three-digit grouping convention. Whether any shipped locale currently needs a different sequence is unverified. Preserve this source country test and both arrays; do not infer grouping from format codes or host Intl data.

### CALC-295 — CSV date-name setup changes the first transliterator to English

Pinned `sc/source/ui/docshell/impex.cxx`, `ScImportExport::ExtText2Doc`, creates and loads `aTransliteration` for `eDocLang`. When the language is not US English, it creates `pEnglishTransliteration` but calls `aTransliteration.loadModuleIfNeeded(LANGUAGE_ENGLISH_US)` again instead of loading the new wrapper. Later `lcl_PutString` uses `aTransliteration` for local month names and `pEnglishTransliteration` for English fallback. The first comparison therefore uses an English-loaded module while the fallback wrapper first loads its default language on demand. Whether this affects a given locale depends on case-mapping behavior, but the owner selection looks accidental. Preserve that call order and receiver when the date-name CSV path is represented; do not silently correct it in the port.

### CALC-296 — CSV import retains a previously detected BOM across streams

Pinned `sc/source/ui/docshell/impex.cxx`, `ScImportExport::ExtText2Doc`, sets `mbIncludeBOM` to true when `SvStream::StartReadingUnicodeText` consumes a BOM, but does not clear it when a later call on the same `ScImportExport` instance reads a stream without one. The flag therefore still reports a BOM after a BOM-bearing stream followed by a BOM-free stream. This may be harmless if callers create one importer per stream; the object contract does not make that invariant clear. Preserve the source's conditional assignment rather than resetting the flag. The local `impex.test.ts` exercises both imports through one instance.

### CALC-297 — ISO date-time timezone adjustment counts offset minutes twice or cancels them

Pinned `sax/source/tools/converter.cxx`, `lcl_ConvertToUTC`, adds `nOffsetMinutes` to the output minutes before testing the offset sign. Its negative-offset branch adds those minutes again, while its positive-offset branch subtracts them after a comparison against the already increased value. For `2024-01-02T03:04:05-01:30`, `Converter::parseDateTime` therefore produces 05:04:05 UTC; for `+01:30`, it produces 02:04:05 UTC. Ordinary offset arithmetic would give 04:34:05 and 01:34:05. The source order looks accidental. Preserve it in the local `sax::Converter` port; the focused date parser test records both witnesses. The CSV importer's ISO precheck uses only the parser's success flag, so this arithmetic does not by itself establish a wrong CSV cell value. ODS import consumes the shifted clock fields and keeps the original remaining 30 minutes for an input of `05:30:00+05:30`.

### CALC-298 — Scalar document-import setters bypass shared-formula detachment

Pinned `sc/source/core/data/documentimport.cxx` explains in `unshareDoomedCell` that replacing a shared-formula cell directly through the cell store can leave a stale group length or a dead top-cell pointer. Matrix/spill setters call that helper, and the pointer formula setter explicitly unshares its overwritten formula. The numeric, shared-string, edit-object and source-string formula setters instead call `rCells.set` directly without that detachment. This may be harmless for a fresh import document, but these setters also accept existing documents. Preserve the direct writes in the port rather than silently replacing them with normal editing setters. The admitted import path uses fresh documents; no native crash or invalid-pointer execution has been attempted.

### CALC-299 — One-sheet block-position cache retains failed initialization

Pinned `sc/source/core/data/mtvelements.cxx`, `TableColumnBlockPositionSet::getBlockPosition`, inserts a default `ColumnBlockPosition` into its map before calling `ScTable::InitColumnBlockPosition`. If initialization fails, the first call returns null but leaves that entry in the map; the next call for the same column returns its uninitialized position. `ScDocumentImportImpl` validates its column domain before reaching this cache, so ordinary import avoids this case. Preserve the insertion/initialization order and explicit invalidation contract rather than erasing a failed entry automatically.

### CALC-300 — Complex-color resolution ignores the supplied theme

Pinned `docmodel/source/uno/UnoComplexColor.cxx`, `UnoComplexColor::resolveColor`, explicitly ignores the XTheme argument exposed by `offapi/com/sun/star/util/XComplexColor.idl` and returns the stored final color, including transparency, as signed32. A different supplied theme cannot recompute a theme-indexed color through that method. This may be intentional cached-color behavior; no Calc document/UI defect is claimed. Preserve the unused parameter and final-color return rather than adding palette lookup or applying transformations. The shared actual component test supplies a nonnull concrete theme whose virtual methods detect unexpected lookup and checks that the component retains its copied final color after the source value changes. See also WRITER156.

### CALC-301 — Shared SvRef self-move drops its reference

Pinned `include/tools/ref.hxx`, `tools::SvRef::operator=(SvRef&&)`, releases the old object, reads the source pointer and clears the source without a self-move guard. Moving a reference into itself therefore leaves it empty and releases that reference; a separate alias can keep the pointee alive. This may be a permitted moved-from contract rather than a bug, and no Calc document failure is asserted. Preserve the release/read/clear order and empty result. The shared original normal and ASan/UBSan caller traces retain the remaining alias and verify the self-moved pointer is null. See also WRITER160.

### CALC-302 — shared sequence-map overloads reset and merge differently

- Source: pinned `comphelper/source/misc/sequenceashashmap.cxx`, SequenceAsHashMap operator<< overloads.
- Observation: typed NamedValue/PropertyValue sequences clear the map and accept empty names or VOID values. Sequence<Any> instead merges without clearing, skips VOID elements, rejects empty names/values and retains earlier writes if a later element throws. An outer Any accepts only the typed named/property sequences, not Sequence<Any>. These are explicit implementation differences; downstream intent and document impact remain unverified.
- Preservation: keep all overload distinctions, exact IllegalArgumentException messages/position-1 and partial mutation. Actual Any/Sequence tests cover both reset and merge paths and every rejection; do not normalize them to a transactional replace operation.

### CALC-303 — shared map extraction preserves reused PropertyValue metadata

- Source: pinned `comphelper/source/misc/sequenceashashmap.cxx`, SequenceAsHashMap operator>> for Sequence<PropertyValue>.
- Observation: extraction reallocates the destination and assigns only Name and Value. Existing slots retain Handle and State, while a fresh sequence starts with generated default metadata. Equal map contents can therefore yield different output Handle/State depending on destination history. This may intentionally preserve caller metadata; downstream document impact remains unverified.
- Preservation: retain the two-field assignment. The actual Sequence test reuses a slot with Handle123/AMBIGUOUS_VALUE, verifies those fields survive and checks a copied alias retains its original Name through native copy-on-write. Do not rebuild every output slot from a fresh PropertyValue.
### CALC-300 — Scientific input range failure returns before applying its leading sign

Pinned `svl/source/numbers/zforfind.cxx`, `ImpSvNumberInputScan::IsNumberFormat`, handles RTL scientific-conversion `OutOfRange` by immediately returning success with type Text and either positive `DBL_MAX` or positive zero, depending on the exponent sign. The later `nStringScanSign` and `nSign` application is skipped. Consequently the output value for `-1E9999` is positive `DBL_MAX`, and `-1E-9999` yields positive zero. The retained Text type may make the numeric output irrelevant to many callers, but the sign differs from the ordinary conversion path. Preserve the early return, unchanged scanned-category/sign state and output values; the local numeric-result tests exercise the actual scanner and RTL converter. This result fragment is not yet the public formatter or CSV auto-input path.

### CALC-301 — ICU subnormal negative time can produce a negative millis-in-day

Pinned ICU78.3 `source/i18n/gregoimp.cpp`, `ClockMath::floorDivide(double,int32_t,int32_t*)`, floors the quotient after division but floors the numerator separately when computing the remainder. For `-DBL_TRUE_MIN` milliseconds divided by 86400000, binary64 division underflows to negative zero while flooring the numerator yields -1. Consequently `Grego::timeToFields` returns 1970-01-01 with millis-in-day -1 and success. The unchanged native source reproduces this result, and the local test preserves it without clamping or adjusting the day. Normal LibreOffice calendar entrypoints can round or constrain their input before this helper, so incorrect CSV date values are not established by this witness.

### CALC-302 — ICU byte-weekday negation can admit the invalid value -128

Pinned ICU78.3 `source/i18n/simpletz.cpp`, `SimpleTimeZone::decodeStartRule` and `decodeEndRule`, negate a negative encoded weekday and narrow it back to `int8_t`. With -128, the native compiler used by the witness narrows 128 back to -128. The subsequent validation checks only whether the decoded weekday exceeds Saturday, so -128 passes. A rule pair with March day14/weekday-128 and November day-7/weekday-128 constructs successfully and enables DST. The normal encoded weekday domain is -7 through7; accepting this value appears unintended. Preserve the signed-byte narrowing and upper-bound-only validation. The unchanged native comparison and local test cover the witness; no shipped IANA rule or incorrect CSV cell is established by this input.

### CALC-303 — ICU documents negative day-of-month rules that its decoder rejects

Pinned ICU78.3 `source/i18n/unicode/simpletz.h`, the `setStartRule` documentation, describes a negative day with weekday zero as counting backward from the end of the month. In `source/i18n/simpletz.cpp`, weekday zero instead selects `DOM_MODE`, and both rule decoders reject days below one. Thus a start rule for March day-2/weekday0 returns `U_ILLEGAL_ARGUMENT_ERROR` rather than selecting the next-to-last day. The setter has already stored the new fields and updated the active-rule flag before the error. Preserve the source rejection and partial mutation; do not introduce end-of-month interpretation or rollback. The native comparison and local rule test cover this documentation/implementation mismatch.

### CALC-304 — ICU negative-DST overlaps reverse former/latter offset choices

Pinned ICU78.3 `source/i18n/unicode/simpletz.h` explicitly allows negative DST savings. In `source/i18n/simpletz.cpp`, `SimpleTimeZone::getOffsetFromLocal` nevertheless separates its adjustment cases using `savingsDST > 0`. For a raw-zero zone with savings -3600000 and a second-Sunday-in-March 02:00 wall start, the clock moves backward from 02:00 to 01:00 on 2024-03-10. Local 01:30 therefore occurs first at UTC01:30 with offset0 and later at UTC02:30 with offset-3600000. The unchanged native method returns offset-3600000 for `UCAL_TZ_LOCAL_FORMER` and offset0 for `UCAL_TZ_LOCAL_LATTER`, reversing these two interpretations. Preserve the branch and its subtraction of negative savings. The native rule comparison and local regression cover both outputs; effects through other ICU zone implementations or CSV date input are not established.

### CALC-305 — ICU transition assignment dereferences empty source rules

Pinned ICU78.3 `source/i18n/tztrans.cpp`, `TimeZoneTransition` default construction leaves both rule pointers null, and copy construction checks each pointer before cloning. Assignment instead passes `*right.fFrom` and `*right.fTo` unconditionally to the rule setters. Assigning a distinct default-constructed source therefore dereferences null, although copying that source is supported. Preserve the assignment structure and its initialized-source requirement; do not silently make it a nullable copy. The local tests exercise empty copy construction and initialized assignment. No native null dereference was executed or crash outcome certified.

### CALC-306 — ICU annual-rule equality omits name and offset state

Pinned ICU78.3 `source/i18n/tzrule.cpp`, `AnnualTimeZoneRule::operator==`, compares dynamic type, date rule and year range without calling `TimeZoneRule::operator==`. Consequently two annual rules with equal dates/ranges but different names, raw offsets and DST savings compare equal. The same pair can return false from `isEquivalentTo`, which does include the base numeric state. This is surprising for an equality relation and affects virtual rule comparison inside transitions. Preserve both original methods. The unchanged native comparison checks equal dates with names a/b and offsets/savings 0/3600000 versus 3600000/0.

### CALC-307 — ICU next-transition first-result assignment has no early return

Pinned ICU78.3 `source/i18n/simpletz.cpp`, `SimpleTimeZone::getNextTransition`, copies the cached first transition into the output when the base precedes it, then continues to the annual-rule selection. Normally this overwrites the copied initial-rule source with an annual-rule source. If standard and DST starts tie, both subsequent strict comparisons fail: the method returns false after changing the output to the cached first transition. An omitted early return appears possible, but equal-rule policy is not established. Preserve the assignment, comparison order and return value. Native and local tests cover equal UTC March1 starts and a base in the preceding year.

### CALC-308 — ICU timezone assignment clears existing cache pointers without deleting them

Pinned ICU78.3 `source/i18n/simpletz.cpp`, `SimpleTimeZone::operator=`, ends by calling `clearTransitionRules`. That helper nulls all four cache pointers; it does not delete their owned objects. `deleteTransitionRules`, used by normal reinitialization and destruction, performs the deletion before clearing. Assigning into a zone whose transition cache was already initialized therefore appears to lose the old native allocations. Preserve the source cache reset order in the browser value projection. This is an ownership finding from source review; native leak instrumentation and allocator/ABI parity are not claimed.

The same clear-without-delete pattern occurs in `source/i18n/olsontz.cpp`, `OlsonTimeZone::operator=`: the previous transition/rule cache is reset after cloning the replacement final zone. Preserve that reset boundary as well; native leak instrumentation is not claimed for either owner.

### CALC-309 — ICU ID-only updates leave cached transition names stale

Pinned ICU78.3 `source/i18n/simpletz.cpp` constructs rule names from the current ID plus `(STD)`/`(DST)` during lazy initialization. The inherited `TimeZone::setID` only replaces the ID and does not invalidate this cache. After querying rules for ID zone and changing it to renamed, the ID query returns renamed while rule names remain zone(STD)/zone(DST). A later rule setter rebuilds the names. Whether cached names are intentionally independent after construction is unverified. Preserve this invalidation boundary; the native borrowed-rule comparison and local test cover both states.

### CALC-310 — ICU February29 rules disagree between offsets and transition queries

Pinned ICU78.3 `source/i18n/simpletz.cpp`, `compareToRule`, clamps a DOM February29 rule to February28 in nonleap years. In `source/i18n/tzrule.cpp`, `AnnualTimeZoneRule::getStartInYear` instead passes DOM February29 to Gregorian day conversion, producing March1; only its DOW_LEQ_DOM case adjusts February29 explicitly. A raw-zero, one-hour-DST zone starting February29 at 02:00 wall and ending October1 at 02:00 therefore has differing offset and transition timelines. With startYear2000, `Calendar` NEXT_VALID input 2023-02-28 02:30 returns UTC2022-10-01 01:00, the earlier annual transition, with success. Preserve both calculations and the previous-transition lookup. The unchanged native witness returns 1664586000000, also asserted locally. The default skipped-time option is LAST; a wrong CSV default result is not established.

### CALC-311 — ICU generic repeated-time debug assertion contradicts its safety window

Pinned ICU78.3 `source/i18n/calendar.cpp`, `Calendar::computeZoneOffset`, says the maximum historical negative offset change is three hours and uses a six-hour lookback. In its non-Basic FIRST-occurrence branch, the debug assertion nevertheless requires `offsetDelta < -6*60*60*1000`. An unchanged zone with delta0, or the documented smaller negative change, fails that assertion. Release logic then separately tests `offsetDelta < 0`. Preserve the release branch and its lookback. Native debug assertions are outside this browser release projection, and no full custom-zone/debug-build result is claimed.

### CALC-312 — ICU indexed string resource lookup can return null with success

Pinned ICU78.3 `source/common/uresbund.cpp`, `ures_getStringByIndex`, passes a non-alias table or array child directly through `ures_getStringWithAlias` to `res_getString`. A nonstring child returns null and resets the length to zero without changing a successful status. By contrast, `ures_getString` on the same child sets `U_RESOURCE_TYPE_MISMATCH`, and non-alias `ures_getStringByKey` sets that error while retaining the incoming length. Alias children use the scalar getter, setting the error and length0 in both paths. For example, index0 of the pinned zoneinfo64 root is the Names array: indexed string lookup returns null, length0 and success. Preserve these distinct behaviors instead of adding a uniform error. The unchanged native resource witness covers every node and keyed child with success, warning and failure input statuses.

### CALC-313 — ICU Olson assignment keeps the recipient ID while replacing its canonical ID and rules

Pinned ICU78.3 `source/i18n/olsontz.cpp`, `OlsonTimeZone::operator=`, copies canonical ID, resource pointers, final-zone state and transition counts without calling the base `TimeZone::operator=`. Assigning Etc/GMT+5 into Etc/GMT+1 therefore retains the requested ID Etc/GMT+1 while its canonical ID and offsets come from Etc/GMT+5. Copy construction first invokes the base copy constructor, so it retains the source ID instead. Preserve this distinction. The unchanged native witness checks warmed-cache assignment, cloned identity, equality/rule comparison and resulting offset; a local regression checks the fixed-zone example.

### CALC-314 — ICU Olson same-rules shortcut accepts two null maps before checking offsets

Pinned ICU78.3 `source/i18n/olsontz.cpp`, `OlsonTimeZone::hasSameRules`, returns true when the two `typeMapData` pointers are equal, before comparing final-zone or numeric offset state. Two fixed historical zones without transitions have null maps. Consequently Etc/GMT+1 and Etc/GMT+5 report the same rules even though their raw offsets are -3600000 and -18000000. Equality still checks their IDs separately. Preserve the early pointer/null comparison and native shared-buffer identity; do not add an offset check ahead of it. The unchanged native witness and local regression verify this result.

### CALC-315 — ICU integer parsing consumes supplementary decimal digits twice

Pinned ICU78.3 `source/common/util_props.cpp`, `ICU_Utility::parseNumber`, obtains a code point through `UnicodeString::char32At(p)` but advances with `++p`. `char32At` combines a surrogate pair from either its lead or trail position. A supplementary decimal digit is therefore processed twice. For example mathematical double-struck digit one U+1D7D9 yields integer11 and position2, while `u_digit` correctly returns1 for the code point. Public `TimeZone::createTimeZone` consequently accepts GMT+𝟙 as GMT+11:00 with raw offset39600000. Preserve the original code-unit advancement, digit/property data and custom-ID parser. The unchanged native utility/public-factory witness and local regression check these outputs.

### CALC-316 — ICU numeric custom zones omit a seconds-only offset from the ID

Pinned ICU78.3 `source/i18n/zonemeta.cpp`, `ZoneMeta::formatCustomID`, appends a sign and offset only when hour or minute is nonzero. Seconds alone are omitted. `ZoneMeta::createCustomTimeZone(30000)` therefore returns ID GMT with raw offset30000. The distinct formatter in `source/i18n/timezone.cpp` includes seconds in its condition, so `TimeZone::createTimeZone` with GMT+00:00:30 returns that full normalized ID for the same raw offset. Preserve the two source formatters and their different conditions. The unchanged native witness and local regression cover the numeric and string paths.

### CALC-317 — ICU canonical lookup can ignore a NUL suffix after its cache is populated

Pinned ICU78.3 `source/i18n/zonemeta.cpp`, `ZoneMeta::getCanonicalCLDRID`, validates and hashes a NUL-terminated UTF16 cache key, whereas system-ID lookup in `source/i18n/timezone.cpp` compares the full counted UnicodeString. After resolving America/New_York, public canonical lookup of America/New_York followed by NUL and trailing returns canonical America/New_York, system=true and success. Creating a zone from the same counted input returns Etc/Unknown. A fresh native process without the prior resolution instead returns an empty canonical output, system=false and `U_ILLEGAL_ARGUMENT_ERROR`. These are malformed IDs, but the cache-dependent difference is observable through the public APIs. Preserve the source counted-string versus C-string/cache behavior; do not trim the factory input or add canonical validation. Separate unchanged native cold/warm queries and a local warmed-cache regression verify the finding.

### CALC-318 — ICU comparison prefix tracking rewinds a different counter from its source pointer

Pinned ICU78.3 `source/common/ustrcase.cpp`, `_cmpFold`, rewinds `s1` when folding a supplementary code point encountered at the second string's trail surrogate, but decrements `m2`. The analogous first-string branch rewinds `s2` and decrements `m2`. This suggests a possible mismatch between the rewound input and its prefix-match counter. The consumed `u_strncasecmp` entrypoint requests no prefix-length outputs, so its comparison result is unaffected; the local port explicitly omits the unused prefix tracking. Native prefix-length behavior and the unported prefix-match API are not certified. If that responsibility is added, retain the original counter updates rather than silently correcting the suspected mismatch.

### CALC-319 — ICU calendar orphaning changes the zone without invalidating computed fields

Pinned ICU78.3 `source/i18n/calendar.cpp`, `Calendar::orphanTimeZone`, replaces `fZone` with a default-zone clone but leaves `fAreFieldsSet` unchanged. After computing UTC0 in Europe/Paris, switching the default to Etc/GMT+5 and orphaning the calendar zone returns the original Paris owner and exposes the new default zone, while the cached ZONE_OFFSET field remains3600000. Calling `setTimeZone` with a clone of the already-current zone then invalidates the fields and yields -18000000 for the same UTC time. Preserve orphaning versus adoption/setter invalidation boundaries; do not add an orphan invalidation. The unchanged native Calendar class and local owned-zone regression verify the stale-field result.

### CALC-320 — ICU legacy variant parsing includes a final POSIX terminator

- Upstream: `external/icu` ICU78.3 `source/common/uloc.cpp`, `_getVariant` separator branch.
- Observation: its historical trailing-separator condition tests any final match of `.@_-`, including POSIX field terminators. Thus the explicit internal view `en_US_FOO.` yields variant `FOO.`, and `en_US_FOO@` yields `FOO@`; adding another byte after the terminator yields only `FOO`.
- Suspected issue: the comment mentions trailing separators, but the same branch includes a trailing charset/keyword marker as variant content. This is an internal legacy parser observation, not a claim that these are valid fully normalized locale IDs.
- Local behavior: preserved verbatim, including consumed-pointer checkpoints and incremental sink output. Covered by the unchanged ICU internal ByteSink witness in `scripts/icu-locale-subtags-native-probe.mjs` and source regression tests. No full Locale/BCP47 conversion behavior is inferred.

### CALC-321 — ICU internal va-posix scan does not update the existing-variant flag

- Upstream: ICU78.3 `source/common/uloc.cpp`, `ulocimp_getSubtags` extension loop.
- Observation: each matched `-va-posix` appends `POSIX` but leaves `hasVariant` unchanged. The raw view `en-u-va-posix-va-posix` therefore yields `POSIXPOSIX`, while a preceding legacy variant causes separators before both additions.
- Suspected issue: repeated extension matches are concatenated according to the original legacy-variant state rather than current sink content. A repeated Unicode key is not a valid BCP47 tag; this finding concerns the exposed internal parser and must not be generalized to the full language-tag conversion pipeline.
- Local behavior: preserve the original append and end-pointer behavior without adding validation or deduplication. Verified against unchanged ICU78.3 by the native subtag probe.

### CALC-322 — ICU keyword count guard precedes duplicate suppression

- Upstream: ICU78.3 `source/common/uloc.cpp`, `ulocimp_getKeywords`.
- Observation: the internal 25-key count guard runs before parsing or ignoring a duplicate. Exactly 25 unique pairs succeed; appending another already-seen key yields `U_INTERNAL_PROGRAM_ERROR` and no appended output. A trailing semicolon plus spaces still succeeds because the empty-input check runs first.
- Suspected issue: an ignored duplicate can turn an otherwise valid maximum-size input into an internal error, although earlier duplicate entries do not contribute to the limit.
- Local behavior: preserved without deduplication before the guard or a replacement error code. Covered by unchanged native keyword ByteSink comparisons and source regression tests. This concerns the internal legacy keyword-normalization operation; public keyword-value retrieval has separate validation behavior.

### CALC-323 — ICU lvariant recognition is case-sensitive and accepts a longer prefix

- Upstream: ICU78.3 `source/common/uloc_tag.cpp`, `ultag_parse` private-use loop.
- Observation: the ICU-specific `lvariant` bridge uses `strncmp` with the marker length before validating the whole subtag. Thus `en-x-foo-lvariant-posix` creates variant `POSIX` and drops the earlier private-use portion, whereas `en-x-foo-LVARIANT-posix` remains private-use text `foo-lvariant-posix`. The overlong marker `lvariantLONG` also activates the bridge and allows following short legacy variants.
- Suspected issue: the recognition depends on original case despite lowercasing the ordinary private-use result, and it accepts a marker with an arbitrary suffix before checking private-use subtag bounds. This is ICU compatibility parsing, not a statement about valid BCP47 tags or the separate full locale converter.
- Local behavior: preserve the exact prefix check, case sensitivity, partial acceptance and pointer checkpoints. Verified by compiling the entire unchanged original `uloc_tag.cpp` in the language-tag witness translation unit and comparing its actual internal parser/getters. No corrective normalization or new invalid-tag error is added.

### CALC-324 — ICU legacy type fallback rejects plus despite its explanatory comment

- Upstream: ICU78.3 `source/common/uloc.cpp`, `isWellFormedLegacyType` and `ulocimp_toLegacyTypeWithFallback`.
- Observation: the fallback comment lists `[/_-+]` as allowed internal punctuation, but the implementation recognizes only underscore, slash and hyphen. An unknown type `a+b` returns no value, while `a-b` can alias the input. Known mapped timezone names containing plus may still succeed through the resource map before this fallback.
- Suspected issue: the documented fallback alphabet disagrees with executable code. This is not a reason to add plus support or a new error to the port.
- Local behavior: preserve the exact grammar and map-first ordering, including public C versus counted internal boundaries. Verified against unchanged ICU78.3 map/fallback APIs, with input-alias identity observed separately from canonical resource values.

### CALC-325 — ICU shortest-subtag classifier omits the final segment

- Upstream: ICU78.3 `source/common/uloc.cpp`, `getShortestSubtagLength` and `_hasBCP47Extension`.
- Observation: the shortest-length accumulator is updated only on separators; the final pending segment is never folded into it. Consequently `en-u` is not classified for BCP47 conversion and normalizes as legacy `en__U`, while `en-u-ca` enters the language-tag path and normalizes as `en@calendar=yes`.
- Suspected issue: the helper comment describes the shortest subtag but the last segment is excluded. This distinction affects automatic constructor normalization; the separate strict language-tag factory follows its own source rules.
- Local behavior: preserve the exact loop and source branch selection, without adding a new heuristic or rejection. Covered by unchanged ICU native name/base/legacy-canonical comparisons and source regression tests.

### CALC-326 — ICU Heap variant offset can exceed the empty base-name storage

- Upstream: ICU78.3 `source/common/locid.cpp`, `Locale::init`, `Locale::Heap::Alloc::getBaseName/getVariant`; `unicode/locid.h`, `Nest::fits`.
- Observation: a sufficiently long keywordless POSIX-style name beginning with `@` uses Heap storage. With no `=`, init leaves `variantBegin` at the full normalized length, while Heap::getBaseName returns empty storage for a full name starting with `@`. getVariant then adds that nonzero offset to the empty base-name pointer.
- Suspected issue: the derived pointer can lie outside the storage. For example `@` followed by 30 letters retains a nonbogus full name and empty base name, but the source variant pointer arithmetic has no defined string result.
- Local behavior: preserve the payload selection, base-name rule and variant offset calculation. Native full/base/component observations are verified; native getVariant is deliberately not invoked for this source-derived out-of-range case. The JavaScript offset/string projection does not claim to reproduce undefined native bytes, pointer behavior or ABI. This is a source-review finding, not a native outcome certificate.

### CALC-327 — ICU Locale equality treats bogus and root names as equal

- Upstream: ICU78.3 `source/common/locid.cpp`, `Locale::operator==` and `Locale::getField`.
- Observation: operator== compares only C names. A bogus Locale returns the empty name, as does root, so equality is true even though isBogus differs.
- Suspected issue: code using name equality alone cannot distinguish an invalid value from a valid root Locale. This may be intentional compatibility behavior, but it differs from comparing the payload states.
- Local behavior: preserve name-only equality without adding a bogus-state guard. The unchanged native Locale witness compares this case after every clone/transition-to-bogus scenario.

### CALC-328 — Locale keyword getter overloads have different bogus-state guards

- Upstream: ICU78.3 `source/common/locid.cpp`, the C-buffer and ByteSink `Locale::getKeywordValue` overloads.
- Observation: the C-buffer overload delegates getName directly, so a bogus Locale with empty name can return no value with success and terminate the supplied buffer. The counted-key ByteSink overload instead checks isBogus and sets `U_ILLEGAL_ARGUMENT_ERROR` before lookup.
- Suspected issue: nominally equivalent getters distinguish invalid owner state differently. This may be legacy API compatibility behavior; the port must not unify the guards.
- Local behavior: preserve both paths and their exact buffer/status effects. Covered by unchanged native keyword/Locale/facade comparisons, including bogus flags and incoming statuses.

### CALC-329 — Keyword validation failure can retain an unterminated output prefix

- Upstream: ICU78.3 `source/common/uloc.cpp`, `ulocimp_getKeywordValue`; `bytesinkutil.h`, `viaByteSinkToTerminatedChars`.
- Observation: the selected value is validated and appended one byte at a time. A later invalid byte leaves its valid prefix in the sink. The C adapter then returns zero on the error before termination, so a buffer initially filled with nonzero bytes retains, for example, `AB` without an added NUL for value `AB!CD`.
- Suspected issue: callers cannot infer an empty or terminated output from result length zero on failure. The caller must inspect the original error status; this finding is not a claim that generic ICU error outputs are valid strings.
- Local behavior: preserve the partial writes, failure zero, unchanged remaining bytes and skipped termination. Native comparisons inspect allocated buffer/guard bytes, never read a failed output as an unbounded C string.

### CALC-330 — Checked sink attempted-count overflow is classified as buffer overflow

- Upstream: ICU78.3 `source/common/bytestream.cpp`, `CheckedArrayByteSink::Append`; `bytesinkutil.h`, terminated-array adapter.
- Observation: the source has a TODO to distinguish integer overflow. It saturates attempted bytes at INT32_MAX and sets the same overflow flag used for exhausted destination capacity. The adapter consequently uses `U_BUFFER_OVERFLOW_ERROR` for that flag, with the saturated attempted length.
- Suspected issue: a caller cannot recover the complete required length once logical output exceeds the signed32 count, and the status does not distinguish count saturation from ordinary insufficient capacity.
- Local behavior: preserve saturation and the source overflow flag/status selection. The primitive native witness verifies 524290 appends of actual readable 4096-byte chunks with zero destination capacity, without overstating any individual source span or allocating multi-gigabyte storage. Adapter classification also follows the unchanged source branch.

### CALC-331 — BytesTrie string traversal promotes signed char differently from byte traversal

- Upstream: ICU78.3 `source/common/bytestrie.cpp`, the single-byte and `const char*` `BytesTrie::next` overloads; `unicode/bytestrie.h`, `first`.
- Observation: single-byte next/first adds 256 to a negative input once, accepting the signed byte representation of 128..255. The string overload instead assigns `*s++` directly to int32 and compares that value with serialized uint8 bytes. On the pinned native target with signed char, a string containing FF can fail where single-byte next(-1) succeeds on the same trie. This also occurs in linear matches and after branch transitions. NUL and counted lengths retain their original distinct handling.
- Suspected issue: the advertised byte-sequence overloads do not give equivalent results for high bytes on signed-char targets. Unsigned-char targets can differ; the differential evidence certifies the actual signed-char reference build, not an assumed platform-independent result.
- Local behavior: preserve signed8 promotion in the counted/C string overload and the original one-time negative adjustment in byte overloads. No normalization is added to unify them. Compared against original ICU libraries using builder fixtures covering all 256 bytes and the actual langInfo likely trie.

### CALC-332 — BytesTrie unique-value traversal can forget a candidate across binary sub-branches

- Upstream: ICU78.3 `source/common/bytestrie.cpp`, `findUniqueValueFromBranch`.
- Observation: after successfully traversing the first half of a binary branch, the function updates the candidate through the reference argument but does not set its local haveUniqueValue flag. The next half can replace that candidate. An unchanged native BytesTrieBuilder fixture with one-byte keys 0..7 mapped to 11 and 8..15 mapped to 22 gives hasUniqueValue=true and candidate22 at the root, while direct reads still give both 11 and 22. Both original builder modes reproduce it.
- Suspected issue: a successful unique-value query can report one value for a subtree containing different values. The recursive flag propagation appears incomplete.
- Local behavior: retain the source control flow and output writes, including candidate changes on false returns. The native reader comparison and regression test cover the differing-subtree fixture; no corrective flag assignment is introduced.

### CALC-333 — Likely comparison passes a region into a script lookup

- Upstream: ICU78.3 `source/common/loclikelysubtags.cpp`, `LikelySubtags::compareLikely`, region-difference branch.
- Observation: with equal language/script but different regions, the source calls getLikelyIndex(lsr.language, lsr.region). The second parameter is interpreted as a script. For zh-Hant-TW versus zh-Hant-CN, the unchanged native implementation returns cached bits4754 with the better-candidate bit clear, even though maximization of zh-Hant gives TW. Repeated comparison with those cached bits preserves the result.
- Suspected issue: region is apparently supplied where the script subtag is needed, affecting which regional default is selected.
- Local behavior: keep the region argument, source cache flags and exact result; no corrected script argument is substituted. Native and regression comparisons cover the case.

### CALC-334 — Supplemental-region keyword selection accepts legacy punctuation in the suffix

- Upstream: ICU78.3 `source/common/loclikely.cpp`, `GetRegionFromKey`; `uloc.cpp`, keyword-value lookup.
- Observation: GetRegionFromKey assumes the keyword already fits the UTS35 type syntax, then checks only length3..6, two initial ASCII letters and their valid-region bitmap. The legacy keyword getter permits plus and slash, so en@rg=GB+ is accepted as region GB with success. The source does not verify a literal zzzz suffix for rg. A disallowed keyword byte such as exclamation instead propagates the original keyword error and suppresses inference.
- Suspected issue: the syntax assumption is weaker than the legacy entry point actually guarantees. This may be intentional legacy permissiveness; the port must not add UTS35 suffix validation here.
- Local behavior: preserve the source length/prefix/bitmap checks, punctuation acceptance, error propagation and rg/country/sd/likely priority. Covered by unchanged native region-wrapper cases.

### CALC-335 — Four-letter language promotion does not reach the likely-subtag lookup

- Upstream: ICU78.3 `source/common/loclikely.cpp`, `_uloc_addLikelySubtags`.
- Observation: a parsed four-letter language with no script is moved into the local script string and the local language is cleared. Maximization then constructs a fresh Locale from the unchanged canonical localeID, rather than using those modified strings. The promotion therefore does not affect that lookup; its remaining observable role is the source rejection when a script was already supplied. Native wrapper comparisons cover abcd and abcd_Latn.
- Suspected issue: bookkeeping appears to prepare a script-only input that is never used by the subsequent lookup.
- Local behavior: preserve this control flow and the script-already-present error. Do not replace the Locale lookup with a reconstructed language/script tuple.

### CALC-336 — First-letter likely trie cache is not initialized for absent branches

- Upstream: ICU78.3 `source/common/loclikelysubtags.h`, trieFirstLetterStates; `loclikelysubtags.cpp`, constructor and first-letter lookup in maximize/getLikelyIndex.
- Observation: the C++ array has no field initializer, and construction writes only entries whose root-letter traversal returns NO_VALUE. Later lookup tests an entry against zero for any lower-case initial letter with at least two input units. If a data package omits such a branch, that test can read an uninitialized uint64. The pinned complete langInfo has all26 letters with NO_VALUE branches, so this finding does not claim a reproduced failure on our pinned data.
- Suspected issue: cache initialization relies on an unstated data-coverage invariant; a missing branch appears to leave indeterminate state rather than an explicit absent-state marker.
- Local behavior: retain conditional cache assignment and leave unassigned logical slots unset, without adding a zero/default fallback. All26 pinned entries are assigned and exercised against unchanged native code; behavior for a source-uninitialized cache slot or arbitrary replacement data packages remains uncertified.

### CALC-337 — Resource parent hint uses a substring test for nb/nn

- Upstream: ICU78.3 `source/common/uresbund.cpp`, `mayHaveParent`.
- Observation: the source tests nonempty name and strstr("nb nn", name), rather than equality with nb or nn. Names such as n, b, a single space and b n therefore also return true. The unchanged native helper comparison verifies these cases.
- Suspected issue: the parent hint recognizes substrings of its compact literal, which is wider than the named special locales described by the surrounding comment. This finding does not claim a public failure for those strings on the pinned locale package.
- Local behavior: preserve the substring predicate exactly. Do not replace it with a set of two full locale names.

### CALC-338 — Missing-file search classifies a default locale by prefix

- Upstream: ICU78.3 `source/common/uresbund.cpp`, `findFirstExisting` and `entryOpen`.
- Observation: isDefault is set by strncmp(name, defaultLocale, strlen(name))==0. With default en_US, missing request e is treated as already default and skips default-locale loading, reaching root. A missing non-prefix request zz instead loads en_US. Both produce the original USING_DEFAULT warning, but the actual selected bundle differs. Native cache/entry comparisons verify both cases.
- Suspected issue: a partial language-name prefix can suppress the default-locale step. An equality or subtag-boundary check would change behavior.
- Local behavior: retain prefix classification and the distinct selected entries, including original warning codes and cache/reference effects.

### CALC-339 — Direct whole-bundle alias can establish a self-parent

- Upstream: ICU78.3 `source/common/uresbund.cpp`, `entryOpenDirect`, `init_entry` and `loadParentsExceptRoot`; pinned no_NO resource %%ALIAS points to no.
- Observation: with no cached parent line for target no, init_entry(no_NO) returns target no. Direct open still chops the original name no_NO to no. loadParentsExceptRoot then looks up no, receives that same target and sets its parent to itself. The unchanged native intermediate functions reproduce self-parent=true and reference count3. If the target's parent line was already built through a fallback open, this path is skipped instead.
- Suspected issue: the final direct-open parent-reference walk would not advance out of that self-cycle. This is an inference from the original loop and the observed intermediate state; the witness deliberately does not invoke that nonterminating full call.
- Local behavior: preserve alias-target return, original-name parent lookup and source loop. No cycle-breaking heuristic is added. The native/JS witnesses observe the same intermediate state, then restore only their test-owned parent field and release both temporary references before cleanup. Direct alias comparisons otherwise use the source's already-primed finite parent lines; the isolated full nonterminating call is not certified as a successful operation.

### CALC-340 — Resource array path index narrows strtol before validating it

- Upstream: ICU78.3 `source/common/uresdata.cpp`, `res_findResource`.
- Observation: the result of uprv_strtol is assigned to int32_t before the nonnegative-index/end-pointer checks. On the pinned native long64 target, 4294967296 and -4294967296 both wrap to index0. A negative value below LONG_MIN saturates to LONG_MIN, also narrows to0 and accesses the first element. The unchanged native source witness verifies these accesses on actual raw calendar arrays, including the complete content digest and caller-path/key mutations.
- Suspected issue: a textual index outside int32 range can select an in-range array element; overflow is not rejected by the later check. This finding describes the witnessed target and does not claim identical behavior on an ABI with a different long width.
- Local behavior: preserve source decimal strtol whitespace/sign/end-pointer behavior, native long64 saturation and int32 narrowing before validation. Do not add a numeric range rejection or substitute a stricter index grammar. Other native ABIs and physically invalid pointer ranges remain uncertified.

### CALC-341 — Alias parent retry retains the previous container path

- Upstream: ICU78.3 `source/common/uresbund.cpp`, `getAliasTargetAsResourceBundle`, key-path branch; the source TODO explicitly asks whether containerResPath should be reset inside the parent loop.
- Observation: containerResPath is cleared before the outer loop. After a successful intermediate resolution it is assigned the result path. If the following segment is missing, parent retry resets the raw resource to the new entry root and restores the complete keyPath, while retaining that earlier container path. The next result initializer therefore receives a container path from before the restart. The local port preserves this state lifetime; the unchanged native witness compares all996 pinned aliases and actual resulting path bytes.
- Suspected issue: root restart and container-path restart appear inconsistent. The original TODO identifies the same concern. No wrong final value or failing public example on the pinned immutable package is claimed by this finding; the concern is the source control flow and intermediate path state.
- Local behavior: keep containerResPath initialization outside the parent retry loop, together with the original later full-keyPath rewrite. Do not move the reset or normalize the intermediate path based on an inferred correction.

### CALC-342 — Null adopted Calendar zone reports memory error before its argument check

- Upstream: ICU78.3 `source/i18n/calendar.cpp`, `Calendar(TimeZone*, const Locale&, UErrorCode&)`; `source/common/unicode/localpointer.h`, `LocalPointer(T*, UErrorCode&)`.
- Observation: the constructor first builds LocalPointer(adoptZone,status). For a null pointer and incoming success/warning, that helper sets U_MEMORY_ALLOCATION_ERROR7. The following failure guard returns before the explicit zone.isNull branch can set U_ILLEGAL_ARGUMENT_ERROR1. Unchanged native constructor comparisons verify7 for null with incoming0 or -128 and preserve an incoming positive error.
- Suspected issue: an explicitly absent caller zone reports an allocation error, and the apparent intended null-argument branch is unreachable after the helper check.
- Local behavior: preserve the LocalPointer status effect before the failure guard and retain the original explicit argument-check branch. Do not replace the observed7 with1 or synthesize a default zone. Physical deletion/allocator failures remain outside the binding.


### CALC-343 — Gregorian assignment retains destination resolver flags

- Upstream: ICU78.3 `source/i18n/gregocal.cpp`, GregorianCalendar copy constructor and operator=.
- Observation: copy construction copies fGregorianCutover, fCutoverJulianDay, fGregorianCutoverYear, fIsGregorian and fInvertGregorian. Assignment delegates to Calendar::operator= and copies only the three cutover fields, in cutover/time, year, Julian-day order. The two resolver flags retain their destination values. The unchanged native witness distinguishes these operations with controlled boolean flag states.
- Suspected issue: copy construction and assignment produce different internal resolver state. These are working flags that subsequent calculations can overwrite; this finding does not claim an observed incorrect public date result.
- Local behavior: preserve the three assignment writes and their order, retaining destination flags. Copy construction and clone retain the original five-field copy behavior.

### CALC-344 — Excel A1 range parser retains VALID for an incomplete second row

- Upstream: `sc/source/core/tool/address.cxx`, `lcl_ScRange_Parse_XL_A1` and `isValidSingleton`.
- Observation: after parsing the complete first cell in A1:B or A1:B0, the second column succeeds and the second row fails. The singleton predicate sees a matching column-valid bit and no matching second row-valid bit, so it returns the first flags, including VALID, without setting second-endpoint validity. The represented source branch produces 0x8700 and the already written endpoints; ParseAny subsequently rejects the missing second flags, tries a single address and returns invalid.
- Suspected issue: the range parser accepts a partially specified second cell as a valid one-axis singleton although its first endpoint was a complete cell. This is source analysis plus local actual-owner acceptance, not an independent compiled-native result.
- Local behavior: retain the predicate, flags, partial coordinates and distinct ParseAny behavior. Do not promote missing endpoint validity, reject the range early or sort it.

### CALC-345 — Excel local parser singleton alternatives have no local-input witness

- Upstream: `sc/source/core/tool/address.cxx`, the two `isValidSingleton(nFlags,nFlags2)` returns in `lcl_ScRange_Parse_XL_A1`.
- Observation: in the admitted local/no-error-token path, failure to scan a second column leaves both second-axis valid bits absent; the first return takes its invalid alternative. A successful second column followed by a failed second row takes the valid alternative. The opposite alternatives are not reached by local lexical inputs. The first alternative appears unreachable more broadly from the initialized source flags; error-token/header services have not been independently compiled or certified here.
- Suspected issue: the first conditional appears to retain an impossible singleton-success path, while the second also serves unported invalid/error-token states. This is a control-flow finding, not proof that either branch may safely be removed from upstream.
- Local behavior: keep both original decisions and helper. Report the resulting scoped branch-coverage gap under the unchanged100 threshold; do not manufacture flags in tests, drop source branches or add exclusions.

### CALC-346 — Invalid formula result falls back to inlineStr

- Upstream: `sc/source/filter/excel/xestream.cxx`, `XclXmlUtils::GetFormulaTypeAndValue`; the original branch includes a TODO asking whether this is correct.
- Observation: the Invalid/default branch chooses type inlineStr and copies the formula cell string, while the normal string branch chooses str. A real FormulaMissingToken cached result exercises Invalid and an empty string in the represented model.
- Suspected issue: absence of a valid result is represented as inline string content rather than a missing/error cache. The source TODO identifies uncertainty; this finding does not claim that the whole downstream cell writer produces an invalid package.
- Local behavior: preserve inlineStr and the second GetString call. Do not invent an error or coerce the result to zero.

### CALC-347 — number(double) requests17 significance while normal rounding stays at15

- Upstream: `include/rtl/ustring.hxx`, `OUString::number(double)`; `sal/rtl/strtmpl.hxx`, `doubleToString`.
- Observation: the public overload passes G and25-minus9-plus1, i.e.17 significant digits. The formatter initializes nRoundDigits to15 and retains it for ordinary fractional values. Consequently the represented1/3 call yields0.333333333333333, rather than17 significant decimal digits. Exact integer and extreme-DBL_MAX paths have separate source policies.
- Suspected issue: a request that appears sufficient to preserve binary64 precision is capped by another internal rounding policy for normal fractions. This is source analysis and actual SAL caller acceptance; no new independently compiled full native wrapper result is claimed.
- Local behavior: retain both the17 request and source rounding. Corrected the initially overprecise test expectation after checking the pinned formatter; no formatter or threshold was changed.

### CALC-348 — Logical negative-zero cache keeps the spelling -0

- Upstream: `sc/source/filter/excel/xestream.cxx`, `XclXmlUtils::GetFormulaTypeAndValue`; `sal/rtl/strtmpl.hxx`, `doubleToString` signbit handling.
- Observation: exact LOGICAL format plus value equal to0.0 chooses type b, including IEEE negative zero. The original number(double) path preserves signbit and writes -0. A real group-formatted ScFormulaCell with a cached negative zero exercises this source combination.
- Suspected issue: the emitted cache has boolean type but a signed-zero numeric spelling; the downstream consumer acceptance of that spelling is unverified here. This is source-based/local-owner evidence, not a complete XLSX roundtrip or standards claim.
- Local behavior: preserve type b and value -0. Do not normalize the sign, force numeric type or change the cached core value.

### CALC-349 — GetTokenCount passes separator and quote in reverse order

- Source: `sc/source/core/tool/rangeutl.cxx`, `ScRangeStringConverter::GetTokenCount` and `GetTokenByOffset`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: GetTokenCount calls GetTokenByOffset with apostrophe as the separator and the caller's separator as the quote. With default parameters, `A1 B2` counts as one token while `A1'B2` counts as two. This differs from direct default token iteration.
- Preservation: keep original argument order and literal outputs; no automatic swapping or split-on-whitespace repair. Actual local Unicode owners verify these outputs, but independently compiled native execution and whole converter/UI parity remain unverified.

### CALC-350 — Range-string conversion accepts a partially invalid second endpoint

- Source: `sc/source/core/tool/rangeutl.cxx`, `ScRangeStringConverter::GetRangeFromString`, and `sc/source/core/tool/address.cxx`, local Excel A1 scanner; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: the converter tests only ScRefFlags::VALID from ScRange::Parse, unlike ParseAny's additional second-endpoint flags. As in CALC-344, `B2:C0` succeeds and keeps the first row for the second endpoint, producing B2:C2. It never reaches the two-address fallback.
- Preservation: retain the original VALID-only test, partial mutations and ordering; literal local actual-document tests cover this downstream result. No full native compiled range converter or XLSX roundtrip claim follows. Initial new test expectations incorrectly assumed failure and row zero; the tests were corrected after checking the pinned scanner contract, without changing production parsing.

### CALC-351 — XString decoding conditionally truncates invalid surrogate tails

- Source: `oox/source/helper/attributelist.cxx`, `AttributeConversion::decodeXString`, and `comphelper/source/misc/string.cxx`, `sanitizeStringSurrogates`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: strings shorter than seven units or without lowercase `_x` return unchanged, including any unpaired surrogate. Any lowercase `_x` marker in a long enough value enters the decode loop, then sanitizer truncates the entire value at its first unpaired surrogate. Even an invalid hex marker can trigger this truncation. The source does not replace invalid surrogates with U+FFFD.
- Preservation: retain both fast paths, single-pass underscore escaping and conditional first-error truncation; direct actual SAL tests assert literal outputs without recursive decoding or Unicode repair. Full XLSX import/export and independently compiled native execution remain unverified.

### CALC-352 — RichString stores xml:space preservation but does not read it

- Source: `sc/source/filter/inc/richstring.hxx` and `sc/source/filter/oox/richstring.cxx`, `RichString::setAttributes` and `getStringContent`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: setAttributes makes mbPreserveSpace sticky for exact `preserve`, but the pinned RichString text/convert code never uses this flag. getStringContent appends every portion unchanged.
- Preservation: retain private sticky state and unconditional content concatenation. The typed-language monotone assignment reads existing state while remaining equivalent to writing true; no invented public getter or whitespace trimming is added. Local tests exercise actual attributes and raw content; unused downstream flag semantics and whole rich-text/filter parity remain unverified.

### CALC-353 — Typed numeric attribute defaults retain asymmetric invalid/overflow results

- Source: `sax/source/tools/fastattribs.cxx`, `FastAttributeList::getAsInteger/getAsDouble`, `oox/source/helper/attributelist.cxx`, numeric optional/defaulted accessors and `decodeUnsigned_impl`, plus `include/o3tl/string_view.hxx`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: present malformed or empty integer/double attributes succeed as zero, so explicit defaults are ignored. Unsigned/hyper/hex accessors instead treat empty values as absent. Decimal unsigned values above UINT32_MAX saturate after signed64 parsing, while hexadecimal values above UINT32_MAX become zero; signed64 overflow also becomes zero before unsigned saturation. Present unknown token values retain INVALID even with an explicit token default.
- Preservation: retain presence-only success, missing output resets, empty-view distinctions, clamp versus reject and missing-only token defaults. Literal tests use actual SAL/o3tl parsers and the actual FastTokenHandler; no fake provider supplies impossible value tokens. Full native compiled typed-attribute and workbook/UI parity remain unverified.

### CALC-354 — FastAttributeList permits a null handler but token queries dereference it

- Source: `include/sax/fastattribs.hxx`, `sax/source/tools/fastattribs.cxx`, `FastTokenHandlerBase::getTokenFromChars/getValueTokenByIndex`, and `sax/qa/cppunit/attributes.cxx`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: null-handler construction is valid for export attributes, but a present-value token query directly dereferences the handler. Native QA explicitly comments that enabling its null-handler token calls causes a segmentation fault. A missing optional token still returns its supplied default without dereferencing the handler.
- Preservation: retain borrowed nullable construction and direct required-handler token dispatch, without a substitute token map, zero result or null-safe parser repair. Real token tests use the actual FastTokenHandler; no native null-pointer/undefined-behavior outcome or full UNO ABI is claimed.

### CALC-355 — ScModelObj Dying invalidates its Calc pointer independently of base shell ownership

- Source: `sc/source/ui/unoobj/docuno.cxx`, `ScModelObj::Notify/GetDocument/GetEmbeddedObject`, and `sfx2/source/doc/sfxbasemodel.cxx`, `SfxBaseModel::Notify/GetObjectShell`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: a Dying hint unconditionally clears ScModelObj::pDocShell, while its base data container keeps a distinct shell reference and base Notify has no Dying reset. Base GetObjectShell and Calc GetEmbeddedObject may therefore differ during lifetime transitions. Whether the broader native disposal/reference protocol makes this hazardous remains unverified.
- Preservation: keep the independent references and exact Calc pointer invalidation. Local actual document-broadcaster teardown tests observe this asymmetry; they do not prove a native use-after-free or independently compiled C++ lifetime behavior. Full native component disposal/guards and intrusive shell references remain unported.

### CALC-356 — Base OOXML XFilter cancellation has no operation

- Source: `offapi/com/sun/star/document/XFilter.idl`, `cancel`, and `oox/source/core/filterbase.cxx`, `FilterBase::cancel`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: XFilter declares a cancellation request, but the pinned common FilterBase implementation has an empty cancel body. This alone does not establish how every derived filter, stream or external controller handles cancellation.
- Preservation: the SDK retains the exact void cancel declaration without inventing a filter implementation. A future base implementation must preserve this source body; current browser cooperative SAX controls and file UI are unchanged. Full filter cancellation/admission and independently compiled concrete behavior remain unverified.

### CALC-357 — Document listener disposal is shadowed by its language base

- Source: `sfx2/source/doc/sfxbasemodel.cxx`, `SfxBaseModel::disposing`, and `offapi/com/sun/star/document/XEventListener.idl`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: the method queries modify, language and document listeners, then selects modify, else language, else document removal. Every conforming document XEventListener also implements its language XEventListener base, so the final document removal arm is unreachable for such an object. A document-only registration may remain in its separate container after this callback. Whether another lifecycle path reliably clears the registration is unverified.
- Preservation: retain all three queries, their order, the else-if priority and the document removal arm. A real WeakImplHelper document listener exposes its actual language base and retains its document registration in the model test; no malformed query provider is introduced to force the final arm. That source branch remains uncovered and full model coverage/parity is not certified. Host destructor cleanup releases the represented containers, separately from the unported UNO close/dispose workflow.

### CALC-358 — Current controller assignment omits the documented registration check

- Source: `offapi/com/sun/star/frame/XModel.idl`, `setCurrentController`, and `sfx2/source/doc/sfxbasemodel.cxx`, `SfxBaseModel::setCurrentController/disconnectController`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: the IDL promises NoSuchElementException for a controller that is not connected to the model, but the pinned implementation simply assigns the reference after its model entry guard. With an empty registered-controller vector, disconnectController returns before clearing even that current pointer. Whether higher-level callers prevent these states is unverified.
- Preservation: retain the unchecked assignment, acquired Reference ownership and empty-registry disconnect short circuit. Tests use a complete concrete caller XController over actual WeakImplHelper/Reference/Any owners; no fake query provider or private registry injection is supplied. Nonempty registry fallback/removal/destruction remains unverified until the native connectController/SfxViewFrame lifecycle is ported. Full XModel/filter/UI parity is not claimed.

### CALC-359 — MemoryInputStream seek reopens its closed sentinel

- Source: `comphelper/source/streaming/seqstream.cxx`, `MemoryInputStream::closeInput/seek/avail/getPosition/getLength`; pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- Suspicion: closeInput marks the stream closed by setting its position to -1, but a subsequent in-range seek overwrites that sentinel without checking closure. Reads then succeed again. Position and length queries also remain callable while closed; getPosition reports -1. Whether consumers intentionally rely on reopening a closed memory wrapper is unverified.
- Preservation: keep the single position/closed sentinel, original seek bounds and absence of a closed check. Actual MemoryInputStream/SequenceInputStream tests observe closure, typed NotConnectedException and successful seek/read afterward using real byte Sequence memory. This is source/local value evidence, not independently compiled stream-service or native threading/ABI proof. Browser open/save/recovery/autosave behavior is unchanged.


### CALC-360 — BinaryXInputStream closes inputs even when autoclose is false

Pinned `oox/source/helper/binaryinputstream.cxx#BinaryXInputStream::close` unconditionally invokes a present input's `closeInput()`. The `mbAutoClose` flag only participates in `OSL_ENSURE`, while `include/oox/helper/binaryinputstream.hxx` documents closure conditional on that flag. Explicit close and destruction both retain this source behavior. Actual SequenceInputStream/Reference tests prove that a false-autoclose wrapper still closes its input. See WRITER235; native ABI/thread/service/filter/UI contracts remain unverified.

### CALC-361 — BinaryInputStream copy writes the buffer even after a zero-byte read

Pinned `oox/source/helper/binaryinputstream.cxx#BinaryInputStream::copyToStream` always writes its current Sequence before inspecting the read count. If the input is already EOF, BinaryXInputStream::readData returns zero without resizing that Sequence. The fresh copy buffer therefore remains32768 bytes and is written as zeros. Actual null-input and comphelper-output owners reproduce this behavior without a fake read provider. Preserve the source loop and write ordering. Its remaining-count branch below32768 requires almost SAL_MAX_INT64 bytes and remains uncovered; thresholds/counters/source logic are unchanged. See WRITER236.

### CALC-362 — MIME charset aliases accept suffixes while VIP names require equality

Pinned `sal/textenc/tencinfo.cxx#rtl_getTextEncodingFromMimeCharset` normalizes at most30 ASCII alphanumeric bytes, then checks exact names in aVIPMimeCharsetTab and prefix matches in aMimeCharsetTab. Thus UTF-8-suffix remains DONTKNOW, but ISO-8859-15-junk resolves to ISO_8859_15 and ISO-8859-1-win resolves to MS_1252. Table order, including longer ISO aliases and original duplicates, is significant. This permissive source lookup is preserved for the future XMLFile2UTFConverter path. All40 VIP and184 alias entries match the pinned source in order. See WRITER237; full XML/model/filter/UI and native ABI contracts remain unverified.

### CALC-363 — XML converter discards an accumulated short prefix at source EOF

Pinned `sax/source/expatwrap/xml2utf.cxx#XMLFile2UTFConverter::readAndConvert` retains initial chunks until isEncodingRecognizable succeeds. If the next read returns zero, it enters the nonempty-prefix branch but does not concatenate seqStart back into seq because that operation is inside the nRead guard. It then marks started and returns the empty latest read. A four-byte `<a/>` input is therefore lost, as is an unterminated XML declaration. Preserve this source flow; actual fragmented SequenceInputStream callers reproduce it. See WRITER238. Full parser/filter/document acceptance is not certified by these byte-owner tests.

Package-input follow-up: actual OOXML ZIP parts now pass through this converter. Empty input and short `<a/>`/`<root>` fragments consequently finish document callbacks without a parsed root and can return successful optional-fragment import. Tests preserve this behavior explicitly. Cancellation and malformed-input tests use recognized inputs to exercise their intended error paths independently of prefix loss.

Native-service follow-up: the real registered FastParser over MemoryInputStream accepts the seven-byte malformed `<b></a>` as an empty converted stream; a recognized longer malformed input throws SAXParseException. This does not reproduce the original parser.cxx Pipe fixture: pinned io/source/stm/opipe.cxx::OPipeImpl::readSomeBytes returns0 on closed-output EOF without resizing its prior output Sequence, whereas MemoryInputStream empties it. Preserve both source boundaries. Pipe and the complete original QA fixture remain unported; no replacement Pipe provider or parser recovery is introduced.

### CALC-364 — XML encoding quote choice treats an absent single quote as earlier

Pinned `sax/source/expatwrap/xml2utf.cxx#XMLFile2UTFConverter::scanForEncoding` and removeEncoding select single quotes when `indexOf(singleQuote) < nStart`, even when that index is -1. A double-quoted encoding declaration with no later single quote therefore is neither captured nor removed; adding a later single quote can select the double-quoted branch instead. The first-line limit and exact space-plus-encoding match are also retained. Source algorithms remain unchanged; see WRITER239 and the actual OString/Sequence converter tests.

Additional actual SAX-input consequence: an ASCII document declaring the unknown charset `x-no-such-charset` with single quotes is accepted after the original converter removes that attribute despite lacking a converter. With double quotes and no later single quote, the attribute survives and the current host byte engine rejects the unsupported label. Real fragmented SequenceInputStream/InputSource/parser owners reproduce both outcomes. This is pinned-source/control-flow plus local end-to-end admission evidence; it does not certify a compiled complete native SAX parser or identical native backend error messages. Preserve the original quote/declaration flow and its conditional admission difference.

### CALC-365 — SAX Unicode-to-text wrapper replaces split UTF16 surrogate halves

Pinned `sax/source/expatwrap/xml2utf.cxx#Unicode2TextConverter::convert` passes UNDEFINED_DEFAULT and INVALID_DEFAULT without FLUSH to rtl_convertUnicodeToText. In pinned `sal/textenc/tcvtutf8.cxx`, a trailing high surrogate without FLUSH is processed as bad input, producing `?` under these defaults and clearing the pending high surrogate. Two separate calls with a valid pair's halves therefore produce two question marks, while one call with the full pair produces correct four-byte UTF8. Preserve these original flags and source behavior; see WRITER240. No private pending-state injection or changed flags are used to manufacture a different result.

### CALC-366 — Native Shift-JIS deliberately uses the MS-compatible fullwidth wave mapping

Pinned `sal/textenc/tcvtjp1.tab` explicitly maps byte pair8160 to U+FF5E across SJIS/MS932/Apple-Japanese for Microsoft compatibility, rather than canonical Shift-JIS U+301C. The SJIS descriptor's original lead/reverse tables are preserved separately from MS932 extension tables, while its EUDC pointer is genuinely shared. Both256-entry tables exactly match original numeric fields and symbolic pointers. Compiled original DBCS bodies confirm the new descriptor's reverse digest over all BMP units and the extended151032-case round-trip profile. See WRITER241; this does not certify arbitrary undefined native table accesses or all SAL/service behavior.

### CALC-367 — Empty SAL ByteSequence COW does not release its old reference

Pinned `sal/rtl/byteseq.cxx#rtl_byte_sequence_reference2One` decrements the old sequence only inside its nonzero-element branch. When a shared zero-length sequence is detached, it allocates a new header but leaves the old reference count unchanged. Preserve this source flow. The compiled unchanged C/C++ bodies reproduce a zero old-count delta across empty getArray, and the actual SAL/UNO owner tests retain it. See WRITER242. Native allocation failure and physical resource lifetime beyond the initialized witness domain remain unverified.

### CALC-368 — Serializer cache can bypass COW for a retaining output sink

Pinned `sax/source/tools/CachedOutputStream.hxx` stores pSeq from its const ByteSequence once, writes through that raw pointer and mutates nElements on flush. The flush converts the same allocation through `toUnoSequence`; a sink that retains a Sequence value can therefore share both header and bytes while later cache writes bypass ByteSequence/Sequence getArray COW. This is a suspected conditional aliasing contract, not an observed full serializer-service failure. Preserve the original cache pointer flow when connecting genuine output owners; do not insert a defensive copy to hide it. See WRITER243. Complete output sink/service integration and its witness remain pending.

### CALC-369 — Cached-value destruction can reenter the same UnifiedCache mutex

- Upstream: ICU78.3 `source/common/unifiedcache.cpp`, UnifiedCache::flush/_flush/removeSoftRef/handleUnreferencedObject; `source/common/sharedobject.cpp`, SharedObject::removeRef.
- Observation: flush holds gCacheMutex while final soft-reference release deletes a cached value. If that value's destructor releases the last hard reference to another cached value, SharedObject::removeRef calls handleUnreferencedObject, which attempts to lock the same nonrecursive std::mutex. An unchanged native-library witness with a value owning another cached value stopped in this path; a sampled stack showed flush -> _flush -> value destructor -> handleUnreferencedObject -> std::mutex::lock. The process was explicitly terminated after this stack established the blocked operation.
- Suspected issue: the flush fixed-point loop explicitly anticipates values owning hard references to other values, but synchronous destructor release can deadlock before the next pass. This finding does not assert that every ICU value graph reaches the condition.
- Local behavior: retain original release/callback order and reference bookkeeping. The single-realm JavaScript binding does not simulate native mutexes or claim native concurrency equivalence. The native comparison excludes dependent-value destruction under the cache lock; it must not be reported as a passing lifetime/mutex test. No unlock-before-delete correction is applied to upstream logic.

### CALC-370 — EraRules decodes its minimum-year sentinel as -1

- Upstream: ICU78.3 `source/i18n/erarules.cpp`, MIN_INT32, decodeDate and compareEncodedDateWithYMD.
- Observation: MIN_INT32 is initialized with `0xFFFFFFFF`, whose signed32 value is -1. Decoding MIN_ENCODED_START returns year -1 rather than INT32_MIN; the out-of-packed-range comparison also uses this -1 constant. Unchanged ICU libraries initially matched16302 pinned EraRules lookup cases; the expanded20064-row witness retains every prior result and adds valid February/second-day queries at INT32_MIN. The sentinel comparator also produces the original month/day-dependent result for years below-32768 while comparing against the incorrectly named-1 constant. Source/archive/witness hashes remain unchanged.
- Suspected issue: the constant name and the surrounding minimum-year handling suggest INT32_MIN, while the literal represents -1. This finding does not infer a replacement value.
- Local behavior: retain -1, the exact encoded sentinel and the original comparison branches. Do not correct the constant or reinterpret the era boundary.

### CALC-371 — EraRules starts its end-presence flag true

- Upstream: ICU78.3 `source/i18n/erarules.cpp`, EraRules::createInstance.
- Observation: hasEnd starts true; encountering an end resource sets it true again. Consequently the no-start branch treats any missing start as an end-only era, including a hypothetical row lacking both start and end. Later special-era placement checks still apply. The pinned immutable resources do not supply a demonstrated malformed missing-both public case; this is a source-control-flow finding.
- Suspected issue: initializing the presence flag true makes its apparent missing-end validation unreachable.
- Local behavior: retain the true initialization, explicit end assignment and subsequent validation. No stricter resource rejection is added.

### CALC-372 — Defined Persian locale data loads the Gregorian service

- Upstream: LibreOffice `i18npool/util/i18npool.component`, `i18npool/source/calendar/calendarImpl.cxx`, and `i18npool/source/localedata/data/fa_IR.xml`.
- Observation: fa_IR marks persian as its default Calendar2 ID. The component registers no Calendar_persian implementation. CalendarImpl::loadCalendarTZ explicitly falls back to Calendar_gregorian when a requested service is absent but its calendar ID is defined in locale data. The loaded ID/names remain persian; the temporal body is the Gregorian service. ICU's PersianCalendar exists but is not selected by this LibreOffice service-manager branch.
- Suspected issue: the resource identity and temporal calendar can disagree. No additional native full-UNO-service binary result is claimed; the registration, resource and fallback source contracts establish the branch.
- Local behavior: retain the original service lookup and defined-ID Gregorian fallback. Do not substitute ICU PersianCalendar or add an unsupported-calendar error.

### CALC-373 — Read-only format policy captures a cache snapshot for lookup

- Upstream: LibreOffice `svl/source/numbers/zforlist.cxx`, SvNFEngine::GetROPolicy.
- Observation: mCacheFormat captures rFormatCache by reference and writes to the supplied map. The separate mFindFormat lambda captures rFormatCache by value, alongside rFormatData by reference, and passes that copied map to FindFormatRO. Since DefaultFormatKeysMap is a std::map value, writes after policy construction do not update the lookup lambda's captured map. The actual format owner's cache remains preferred by FindFormatRO.
- Suspected issue: entries cached during the lifetime of the readonly policy may remain invisible to its own subsequent find callback. This is a source capture/lifetime observation; no full multithreaded formatter failure or native policy binary test is claimed here.
- Local behavior: preserve original standalone CacheFormatRO/FindFormatRO responsibilities. When porting GetROPolicy, retain the source lookup snapshot and writer reference rather than silently changing the lookup capture to a reference. The now-connected policy factory retains the original lookup snapshot; its writer still references the caller map.

### CALC-374 — Quote-end lookup can return a nonzero opening quote itself

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, SvNumberformat::IsInQuote/GetQuoteEnd, and `include/svl/zformat.hxx`.
- Observation: the header promises the matching closing quote for an opening position. IsInQuote includes the position itself, but GetQuoteEnd starts searching at that same position and accepts any quote whose pointer is greater than the string start. Thus GetQuoteEnd on position 1 of `a"abc"` returns 1; position 0 of `"abc"` returns 4. Unchanged native bodies reproduce both results in the scanner witness.
- Suspected issue: opening-quote behavior depends on whether its position is zero, contrary to the header contract.
- Local behavior: retain the original search start, string-start exclusion, escape comparisons and return positions. No extra opening-quote skip is introduced.

### CALC-375 — Time-only and date-time scanner branches use different fractional-second bounds

- Upstream: LibreOffice `svl/source/numbers/zforscan.cxx`, FinalScan TIME and DATETIME branches; MaxCntPost is declared20 with the comment that rtl_math_round allows at most that count.
- Observation: DATETIME checks nCounter against MaxCntPost before and during zero merging, while TIME increments without that bound. Unchanged native full-scanner functions accept HH:MM:SS followed by21 fractional zeros with nCntPost21; the corresponding YYYY-MM-DD HH:MM:SS format returns the source control position40 while processing the21st zero.
- Suspected issue: equivalent time precision is accepted differently depending on a date part. Later output may impose separate limits; no full formatter output failure is claimed by these scanner observations.
- Local behavior: retain the original distinct branches and counters. No shared cap or stricter time-only validation is added.

### CALC-376 — NatNum prefix tokenization does not require a numeric suffix

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, lcl_matchKeywordAndGetNumber, SvNumberformat::ImpNextSymbol and the constructor NatNum prefix branch.
- Observation: the helper requires a case-insensitive keyword match and at least one following unit, then calls o3tl::toInt32 without a parsed-end check. A nonnumeric suffix converts to zero. Thus the lexer classifies `[NatNumfoo]` as BRACKET_SYMBOLTYPE_NATNUM0 and returns `NatNumfoo` as its payload. The constructor's corresponding branch derives the modifier from the token and rewrites the prefix to NatNum0; it does not independently validate the numeric suffix. The local lexer regression retains this classification. Native comparison and integer-conversion dependencies have separate bounded evidence; an unchanged full native constructor witness for this malformed format has not been run.
- Suspected issue: misspelled native-number modifiers can be classified as the valid zero modifier rather than rejected. This is a source-level observation about prefix handling, not a claim that every enclosing malformed format is accepted or that the behavior causes a CSV failure.
- Local behavior: preserve keyword matching, native conversion-to-zero, token classification and source constructor normalization. Do not add a numeric-suffix heuristic or a new rejection.

### CALC-377 — Korean nondate DBNum and NatNum tables are not inverse for modifier4

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, tblDBNumToNatNum, tblNatNumToDBNum, SvNumberNatNum::MapDBNumToNatNum/MapNatNumToDBNum.
- Observation: in Korean nondate context, DBNum4 maps to NatNum10. The reverse function only indexes NatNum1 through9; it maps NatNum9 to DBNum4 and NatNum10 to0. In date context NatNum10 does map back to DBNum4. Unchanged native tables/functions and MsLangId resolution reproduce these values in the bounded metadata witness.
- Suspected issue: a nondate DBNum4 -> NatNum -> DBNum round trip loses the modifier, while the reverse table assigns DBNum4 to a different NatNum. The tables may reflect compatibility distinctions; no full export or rendering failure is claimed here.
- Local behavior: retain both original tables, the nine-entry reverse bound and the separate date rules. Do not repair the apparent inverse mismatch.

### CALC-378 — Eastern-Arabic numeral selection tests the temporary Punjabi-Arabic language with inequality

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, ImpObtainCalendarAndNumerals, numeral ID0x02.
- Observation: when the current language is neither Arabic-primary nor Punjabi-Arabic, the temporary-language predicate is `primary(nTmpLocaleLang) == LANGUAGE_ARABIC_PRIMARY_ONLY || nTmpLocaleLang != LANGUAGE_PUNJABI_ARABIC_LSO`. Thus an English current language and English temporary locale retain English while inserting `[NatNum1]`; a Punjabi-Arabic temporary locale instead reaches the Arabic reference fallback. Unchanged native code reproduces these selection outputs in the locale-prefix witness.
- Suspected issue: the inequality makes most non-Arabic temporary languages pass this supposed Eastern-Arabic compatibility condition, and excludes the explicitly named Punjabi-Arabic case. No complete formatting/CSV output failure is inferred from these locale-selection observations.
- Local behavior: preserve the original inequality, branch order, selected locale and modifier insertion. Do not infer a replacement language or correct the predicate.

### CALC-379 — Locale hex decoding handles a closing bracket differently after the eighth digit

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, SvNumberformat::ImpGetLocaleType.
- Observation: the loop reads at most eight units and tests the last read unit for a closing bracket. `10010409` decodes to language0x0409 with its extended fields, but `10010409]` returns default unknown metadata at cursor8; a shorter hex value followed by `]` succeeds. Unchanged native code reproduces this boundary.
- Suspected issue: closing-bracket acceptance depends on hex width even though the decoded32-bit value fits. The currently identified constructor caller passes prefix contents with the closing bracket already removed, so these observations do not establish a constructor or CSV defect.
- Local behavior: retain the eight-unit bound, last-unit/end predicate and exact returned cursor; no extra closing-bracket lookahead is added.

### CALC-380 — OUStringBuffer character replacement revisits an unchanged match

- Upstream: LibreOffice `include/rtl/ustrbuf.hxx`, OUStringBuffer::replace(sal_Unicode,sal_Unicode).
- Observation: each iteration searches at the previous match position, writes the replacement there and does not advance the index. If oldChar equals newChar and occurs in the buffer, the next search finds the same position again. This is a direct source-control-flow observation; no intentionally unbounded native process was run.
- Suspected issue: replacing a present character with itself does not terminate. The number-format constructor uses distinct NBSP/NNBSP and ASCII-space values, so this observation does not establish a CSV constructor failure.
- Local behavior: preserve the original search/write loop and same-position search. No equality shortcut or added index increment is introduced.

### CALC-381 — Empty format construction reaches a negative checked string index

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, SvNumberformat normal constructor trailing-subformat check; `include/rtl/ustring.hxx`, OUString::operator[].
- Observation: an empty input produces an empty first subformat, then reaches `nIndex < 3 && rString[rString.getLength()-1] == ';'`. The string access has index-1. The original header explicitly asserts that an index is nonnegative and below the logical length. This is source-level checked-build evidence; a release-build result after disabling assertions is not defined or claimed, and no native aborting process was run.
- Suspected issue: empty input can violate the checked string-access precondition inside the constructor instead of returning a syntax position. Existing fake-empty-provider tests previously expected a locally invented checkPos1; those assertions now retain the actual checked-index failure and cleanup behavior.
- Local behavior: use the original checked string-index binding and preserve the failing precondition. Do not substitute a success, guessed format type, special empty-input heuristic or fabricated syntax-position result. Normal CSV empty cell values do not compile an empty format code.

### CALC-382 — Missing currency closing bracket advances the next search beyond the string

- Upstream: LibreOffice `svl/source/numbers/zformat.cxx`, SvNumberformat::StripNewCurrencyDelimiters; `include/rtl/ustring.hxx`, indexOf; `sal/rtl/strtmpl.hxx`, indexOfStr_WithLength.
- Observation: for `[$USD-409`, the missing-bracket fallback sets nClose to the string length, then sets nStartPos to nClose+1. The next loop search passes length-fromIndex=-1 to the bounded search, whose original implementation asserts a nonnegative length. This is checked-build source-control-flow evidence; no native aborting process or release-build outcome is claimed.
- Suspected issue: the explicitly conservative missing-bracket branch violates the next search precondition. Valid builtin currency codes are not shown to trigger this condition.
- Local behavior: preserve the source fallback, increment and failing checked precondition; do not clamp the cursor, infer a closing bracket or return a fabricated successful format. Differential currency-helper cases cover valid closing brackets separately.

### CALC-383 — CSV English fallback setup reloads the primary transliterator

- Upstream: LibreOffice `sc/source/ui/docshell/impex.cxx`, ScImportExport::ExtText2Doc date-recognition initialization.
- Observation: for an import language other than English-US, the code creates pEnglishTransliteration but calls aTransliteration.loadModuleIfNeeded(LANGUAGE_ENGLISH_US), targeting the primary wrapper. The second calendar is explicitly loaded in English; the newly created second transliterator retains its constructor/first-call locale behavior. This is source-level call/receiver evidence, not a demonstrated end-to-end locale recognition failure.
- Suspected issue: the initialization appears intended for the English fallback wrapper but changes the primary wrapper instead. The resulting language-sensitive behavior must not be corrected by inference.
- Local behavior: preserve the receiver, call order and uninitialized second-wrapper module state. No guessed locale normalization or alternate fallback is added.

### CALC-384 — Explicit YMD timezone colon falls into calendar fractional-second parsing

- Upstream: LibreOffice `sc/source/ui/docshell/impex.cxx`, lcl_PutString date-part scan and subsequent non-ISO calendar branch.
- Observation: for `2024-12-31T12:34:56+02:00`, the plus after seconds is accepted for ISO, then offset02 becomes part7. The following colon disables bIso because its nFound is7, and the loop stops before the final00 because seven parts have been found. The non-ISO calendar branch then uses part7 as fractional seconds, producing the date/time with .02 seconds. The nearby comment says timezone input should remain Text, but this path bypasses formatter rejection. This is source-control-flow evidence and a local integration reproduction; no complete native lcl_PutString differential execution is claimed.
- Suspected issue: a timezone with a colon is misclassified as fractional seconds, while Z or a compact offset can reach the intended Text fallback. Original source predicates and the seven-part bound explain the difference.
- Local behavior: preserve the original part bound, ISO-state transition, field selection and .02-second calendar result. No timezone heuristic, rejection rule or replacement timezone parser is added.

### CALC-385 — Incomplete date conversion retains a trailing separator inappropriate to the destination locale

- Upstream: pinned LibreOffice `svl/source/numbers/zforscan.cxx`, `ImpSvNumberformatScan::FinalScan`, lines2935..2943 and the following date-order switch.
- Observation: the original TODO explicitly identifies `M/D -> D.M` and `D.M. -> M/D/` as incomplete handling of locale-specific trailing separators. The date-order switch exchanges date particles, and the earlier temporal stage translates the existing separators; neither stage adds or removes a trailing separator according to destination usage. A local public `ScanFormat` regression converts German `TT.MM.` to English-US `MM/DD/` through real language/provider owners. This reproduction and the original TODO are source/control-flow evidence; no new complete native constructor/output comparison is claimed.
- Suspected issue: a valid locale convention for an incomplete source date produces an unusual trailing slash in the destination convention. Upstream already calls out the missing accepted-pattern handling; a universal correction cannot be inferred from these cases.
- Local behavior: preserve the original particle swaps and separator count. Do not add destination-pattern heuristics or remove the trailing separator. Retain the observed result in `zforscan.conversion.integration.test.ts`.

### CALC-386 — Cached calendar reuse forgets a previous timezone-setup failure

- Upstream: pinned `i18npool/source/calendar/calendarImpl.cxx`, `CalendarImpl::loadCalendarTZ`; `calendar_gregorian.cxx`, `Calendar_gregorian::setTimeZone`.
- Observation: `bTimeZone` starts true on every call. Only a newly created provider attempts `setTimeZone`; the provider is inserted into `lookupTable` before the final `!bTimeZone` exception. A later cache hit for that same calendar/timezone key skips setup and retains the newly initialized true flag. Thus if setup returned false, a cached retry does not retain or retry that failure. Current Gregorian-derived providers return false only when the ICU zone factory returns null. Ordinary unrecognized IDs produce a nonnull ICU Unknown zone and do not demonstrate this failure; a real-provider regression preserves that ordinary fallback.
- Suspected issue: transient zone-allocation failure, or the source's anticipated future nongregorian provider case, can leave a usable cached calendar whose requested zone was never installed while a later retry no longer reports the failure. This is conditional source-control-flow evidence; no allocator substitution, native low-memory reproduction or complete UNO service-manager binary comparison was performed.
- Local behavior: retain insertion order, the per-call flag, cached reuse and the final exception. Do not replace ordinary unknown zones with null, persist a guessed failure bit, retry setup on cache hits or add rollback not present in the source.

### CALC-387 — Legacy currency tail replacement applies an unquoted offset to quoted output

- Pinned source: `svl/source/numbers/zforscan.cxx`, `ImpSvNumberformatScan::FinalScan`, the currency update immediately after `RemoveQuotes(sStrArray[i])` (around lines3156..3176). The source removes the outer quotes from the token, finds `nCPos` in that unquoted token, then replaces `rString` at `nStringPos + nCPos` without accounting for the output opening quote. The subsequent currency-tail update uses the same offset model.
- Minimal source derivation: for a quoted `"DM"` token at output offset0, the output already contains four units while the token after `RemoveQuotes` contains two. `nCPos` is0. Replacing two output units at0 with `$` therefore yields `$M"`, not `"$"`. Replacing them with unchanged `DM` yields `DMM"`; this is not limited to different replacement widths.
- Actual portable public pipeline: German `"DM"#.##0,00 DM` converted to en_US with `systemToSystem=true` produces `$M"#,##0.00 $`. The same input scanned with German-to-German conversion and the flag false produces `DMM"#.##0,00 "DM"` (the ordinary conversion stage also quotes the trailing token because it contains a destination keyword). A trailing pair of quoted tokens in `DM#.##0,00"DM""DM"` similarly yields `$#,##0.00$M""DM"` for German-to-US automatic currency conversion.
- Suspicion: the rebuilt format loses its opening quote and retains a currency suffix character, potentially changing both format validity and literal content. The quoted-only numeric format `#.##0,00 "DM"` remains a literal and does not trigger this currency path.
- Native bounded confirmation: the unchanged compiled original public scanner bodies also produce `DMM"0 DM` from German `"DM"0 DM`, `DM0DMM""DM"` from German `DM0"DM""DM"`, and `$$"0 $` from English-US `"$"0 $`, all with control position0. These observations are retained in `format-scan.native-observations.json`; the native probe matches all29970 public scan/color cases across54 requested languages and all3 keyword policies. The witness uses explicit scalar locale/provider fixtures and the unchanged original scanner bodies, not complete native UNO/provider/SAL ABI or a compiled cross-locale automatic-currency service. Preserve the indexing and public conversion regressions; no upstream fix or broader native parity claim is made.

### CALC-388 — A matched format with a leading decimal can silently discard numeric fragments

- Pinned source: `svl/source/numbers/zforfind.cxx`, the NUMBER/CURRENCY/PERCENT count check around lines3910..3924 and subsequent scalar assembly around lines4122..4144.
- Actual public reproduction: compile the complete numeric format `"."0"."0`, then call `IsNumberFormat` with real format/language/native-number owners. Inputs `.1.2` and `.1.9` both succeed as NUMBER with value0.1; `.2.9` succeeds with0.2. No compiled token, scanner field, calendar or conversion method is replaced.
- Source derivation: the leading decimal sets `nDecPos=1`. A complete literal match permits multiple numeric fragments but sets `nThousand=0`. Scalar assembly prefixes `0.`, appends only fragment0 through `k <= nThousand`, and appends remaining fractional fragments only when `nDecPos==2`. Thus fragment1 is admitted and discarded.
- Suspicion: successful parsing loses part of accepted user input. The nearby middle-decimal branch explicitly discusses literal ambiguity, but that does not explain silently ignoring accepted trailing numeric fragments in this leading-decimal path. No universal corrected numeric interpretation is inferred.
- Evidence boundary: direct original-source control flow and real local public compilation/conversion, not a newly compiled full native input-scanner/UNO witness. Preserve the original count and assembly rules and the documented results in `zforfind.compiled-literals.integration.test.ts`; no upstream fix is applied.

### CALC-389 — An incomplete UTF7 tail can disappear before XML EOF validation

- Pinned source: `sal/textenc/tcvtutf7.cxx`, `ImplUTF7ToUnicode`, explicitly comments out restoration of the saved shift/bit state as unfinished, but still stores it at return. See the existing shared finding WRITER114.
- Actual API observation: with a genuine newly created UTF7 context and strict RTL flags, a nonfinal `+A` call consumes both bytes, emits no character and reports ERROR|SRCBUFFERTOOSMALL. A subsequent empty FLUSH call emits nothing and reports no error because the prior shift state is not restored. No private context fields or converter callbacks are changed.
- SAX consequence: an actual fragmented InputSource containing a double-quoted UTF7 declaration, a complete `<root/>` and a final `+A` tail reaches successful endDocument under the tested3-byte read schedule. The byte engine has no unconsumed bytes to reject at EOF. Different fragmentation can expose the context-loss problem differently; this is a conditional stream-admission observation, not a universal UTF7 result.
- Resolution: preserve the original RTL implementation and add the explicit source-contract regression. The initial test assumption that every such tail must throw was corrected after this audit; no speculative buffering workaround or converter-state replacement is introduced. Evidence is pinned-source inspection, actual public RTL calls and actual local SAX input/parser execution, not a newly compiled complete native SAX/Calc document-import comparison.

### CALC-390 — Explicit XML transport conversion can leave an ambiguous byte signature

The shared actual XMLFile2UTFConverter/host-byte-engine path can reinterpret its UTF8 output as BOM-free UTF16 when complete UTF7 input encodes the corresponding ASCII/NUL units. Both endian cases produce the actual local `wire` event and successful endDocument using genuine InputSource/Sequence/RTL owners. The pre-reinterpretation NUL-containing text would not itself be well-formed XML. This is a conditional source-format assumption/local admission finding, not certified complete native libxml2 or Calc model/filter behavior. Preserve the existing algorithms and the regression; see WRITER248 for the source boundary and limitations.


### CALC-391 — Calendar restoration is dormant with THE_FUTURE disabled

- Pinned `svl/source/numbers/zforfind.cxx` constructs an empty `aOrgCalendar` for every GetDateRef retry. Its only possible assignments are inside the THE_FUTURE-gated calendar-switch block (lines1877..1888); the normal selected build omits that block but retains the later nonempty-name restoration guard at2266..2268.
- The represented local build deliberately preserves that disabled feature. Its freshly created empty OUString is never assigned or passed by reference before the guard, so the restoration call cannot execute under this build contract. Different macro-enabled native builds are outside this finding and must re-review the assumption.
- The user separately approved D01 for only the restore-call statement and its true alternative; the runtime guard and code remain. Exact source-token/remapped-counter comparison excludes one zero-hit statement and one zero-hit alternative. A fresh44-suite/719-test consumer report retains all216 previously covered statements and123 covered alternatives without rewriting old counters. This documents a compile-configuration precondition, not a newly confirmed ordinary-input defect or a promise that alternate-calendar input/import is implemented. Real public date retry tests use genuine compiled formats, locale and CalendarWrapper owners; no string/service substitution or private scanner mutation is used.


### CALC-392 — Zero-particle date conversion is dormant behind logical-only classification

- Pinned `zforfind.cxx` GetDateRef retains a zero-numeric-particle case described as a month-only date. The original earlier IsNumberFormatMain branch at3405..3428 always returns text failure or LOGICAL when no numeric particle exists, before date classification.
- The only original GetDateRef call sites are the DATE/DATETIME result-conversion arms at4273..4286. LOGICAL has its own conversion; neither that path nor the intervening checks reclassifies it as a date. Under the existing public pipeline, the zero-particle GetDateRef case and both nested month-position alternatives cannot execute.
- Actual public regressions retain text rejection for `January` with a compiled `MMMM` date format, and Boolean conversion for `TRUE`/`FALSE` even when the incoming requested type is DATE and that same format is supplied. No private scanner fields or alternate conversion dispatcher are manufactured.
- D02 is applied under the standing human authorization for proven unreachable branches, restricted to four zero-hit statements and three zero-hit alternatives with the code preserved. The combined D02-D11 positional-map proof preserves every runtime token and all prior positive counters; 44 consumer suites / 731 tests reach strict100% for GetDateRef. This documents the current source call-graph precondition, not an assertion that ordinary month-name text should become a date, a full native UNO import comparison or permission to ignore future call-graph changes.


### CALC-393 — IndianCalendar retains a month12 branch after modulo12 normalization

- Pinned ICU78.3 `source/i18n/indiancal.cpp:203–213` first normalizes every signed32 month outside0..11 with `ClockMath::floorDivide(month,12,&month)`, returning early on year overflow. It then tests `month==12` to select January.
- Both admitted paths leave month in0..11. The later equality is contradictory for the original integer domain, so its true alternative cannot execute. This looks like a stale normalization branch; no incorrect ordinary date result has been established, because the surviving `month+1` maps the normalized value correctly. The source behavior remains intact.
- I01 uses the standing human authorization to exclude only that zero-hit true alternative. The guard, both values, overflow handling, arithmetic and100% thresholds remain. Real original native-hook observations continue to test the calendar owner; no invented month provider, private field mutation or altered floor-division implementation is used.

### CALC-394 — A conditional second number section suppresses a negative sign even without a negative bound

- Pinned source: `svl/source/numbers/zformat.cxx`, `SvNumberformat::GetSubformatIndex`, numeric `GetOutputString` section normalization and `ImpGetNumberOutput` (around2475..2500,2612..2622,4424..4430); `include/svl/zformat.hxx`, `IsSecondSubformatRealNegative`.
- Actual local public reproduction: compile `[>2]0;0` through real SvNFFormatData::PutEntry, then output numeric-4 through SvNumberFormatter::GetOutputString. The first condition is false, the second absent condition returns-1, and section1 is selected. The value remains negative because the first bound is2 and IsSecondSubformatRealNegative is false. ImpGetNumberOutput nevertheless takes the absolute value and sets bSign only for section0, producing `4`.
- Suspicion: the display can erase a negative sign in a section selected by an arbitrary positive bound, rather than a conventional negative-number section. The separate source predicate recognizes that this is not a real-negative section, yet does not control ImpGetNumberOutput's sign decision. No universal correction is inferred.
- Evidence boundary: pinned-source control-flow/sign derivation and real local formatter compilation/output in `zformat.output.test.ts`; dedicated complete native number-output/UNO differential execution remains pending. Preserve the source-selected section, normalization predicates and section-index sign rule. Do not add a minus sign based on an inferred intended condition.

### CALC-395 — Scientific output preserves negative zero while ordinary number output normalizes it

- Pinned source: `svl/source/numbers/zformat.cxx`, `SvNumberformat::ImpGetScientificOutput` around2694..2843, contrasted with `ImpGetNumberOutput` around4424..4436 and standard NUMBER output around2543ff.
- Scientific output tests only `fNumber < 0.0` before passing the value to the real RTL E converter. Negative zero fails that comparison and retains its sign bit; the exponent/mantissa fill preserves the converter's minus. Ordinary number output explicitly handles `std::signbit` or suppresses a rounded zero sign.
- Actual public local reproduction: compiled `0.00E+00` with input-0 produces `-0.00E+00`; input+0 produces `0.00E+00`. Real formatter/scanner/SAL owners are used. No private format or converter field is replaced.
- Suspicion: output families disagree about displaying the sign of zero despite explicit suppression in ordinary-number branches. Evidence is original-source control flow and actual local public output, not a newly compiled complete native scientific/UNO wrapper comparison. Preserve the scientific comparison and output; do not reuse the ordinary-number normalization here.

### CALC-396 — Scientific formats without integer placeholders can shift the displayed value by a power of ten

- Pinned source: `svl/source/numbers/zforscan.cxx` FinalScan around2904ff admits a SCIENTIFIC format when the total mantissa placeholder count and exponent placeholder count are nonzero; it does not require an integer placeholder. `SvNumberformat::ImpGetScientificOutput` in zformat.cxx around2742..2779 sets rescale=-1 for nCntPre==0, subtracts it from the exponent, formats the mantissa again, then removes E without shifting its decimal according to that change. Existing decimal fill uses the converted mantissa's position.
- Actual public local reproduction: compile `.00E+00` and format0.00012. The first E exponent is-4. The forced rescale makes the displayed exponent-3, while the remaining converted digits fill as `1.20`, yielding `1.20E-03` instead of a representation with the original magnitude. No heuristic repair, fabricated token or counter injection is involved.
- Suspicion: an admitted display format changes magnitude rather than only precision. The source has a specific nCntPre==0 branch, so rejecting the format or forcing a leading placeholder would also alter its contract. Evidence is original admission/rescaling/fill control flow and local actual-owner integration, not a dedicated complete native scientific formatter/UNO differential run. Preserve the admitted format and result and retain the regression in zformat.number.test.ts.

### CALC-397 — Fraction output checks the positive integer limit before converting negative input to a magnitude

- Pinned `svl/source/numbers/zformat.cxx`, `ImpGetFractionOutput` around2947..2963 computes fNum=floor(fNumber), tests fNum>D_MAX_U_INT32, then calls ImpGetFractionElements, which takes the magnitude and replaces fNum.
- Actual local public output with compiled `# #/#` is `#FMT` for+4294967296 and `-4294967296` for-4294967296. The same magnitude therefore crosses the native display limit in only one direction. No private format mutation or alternate value conversion is used.
- Suspicion: the upper-bound check appears to be intended for the absolute whole part, but its source position admits large negatives. Still larger negative magnitudes can reach the source's fixed100-byte o3tl::sprintf integer buffer and its checked assertion instead of this early error result. The native primitive witness confirms snprintf's truncated-prefix/assertion condition; a full native format-wrapper assertion/abort execution is not claimed.
- Preserve the check order and source outputs. Do not move fabs ahead of the guard, make the limit symmetric or replace it with a new CSV validation. Evidence: original control flow, actual local public output and the bounded native fraction-element/printf-primitive witness, not complete native parser/display/UNO equivalence.

### CALC-398 — Fraction output's printf whole part retains negative zero despite its final sign-suppression comment

- Pinned zformat.cxx ImpGetFractionElements preserves floor(-0) as the whole part because fNumber<0 is false; ImpGetFractionOutput then calls o3tl::sprintf(aBuf,"%.f",fNum). Native snprintf preserves the sign and produces `-0`. The final bSign/nonzero check suppresses only an independently added minus, leaving the one already present in sStr.
- Actual local public reproduction: compiled `# #/#` with input-0 yields `-0`;+0 follows the same optional fraction hiding without a negative sign. This is a separate path from CALC-395's scientific RTL E conversion.
- The unchanged original fraction-element body agrees on the whole-part negative-zero bits in the native witness; the primitive witness checks actual C snprintf(-0). Full native public format construction/fill/UNO execution remains outside that comparison. Preserve the source sign tests, printf result and digit fill; do not normalize the whole part or strip this minus.


### CALC-399 — Calendar display-name negative item index reaches checked Sequence access

- Source: `i18npool/source/calendar/calendar_gregorian.cxx`, `Calendar_gregorian::getDisplayName`; `include/com/sun/star/uno/Sequence.hxx`, const `operator[]`.
- Observation: DAY/MONTH/GENITIVE_MONTH/PARTITIVE_MONTH/ERA check only `idx >= length`. With a valid name type, negative idx reaches the source Sequence lower-bound assertion rather than RuntimeException. Invalid name types still throw RuntimeException before item dereference. CalendarWrapper catches UNO exceptions only, so the binding's checked assertion propagates.
- Preserve the original check order and existing local checked Sequence diagnostic. Do not add a lower-bound RuntimeException or swallow the assertion. Full native release-build undefined out-of-bounds behavior is not certified by these source-derived tests.

### CALC-400 — Elapsed hours with AM/PM are reduced by twelve only once

- Source: `svl/source/numbers/zformat.cxx`, `SvNumberformat::ImpGetTimeOutput`.
- Observation: elapsed `[HH]` can exceed24 hours. The common AM/PM branch changes a positive hour greater than12 by subtracting12 once; it does not reduce modulo24. Thus the admitted `[HH]:MM AM/PM` pattern displays serial1.5 as `24:00 PM`.
- Preserve this source behavior and the real compiled-pattern regression. Do not add modulo-day normalization to elapsed hours. This observation is source-derived and covered through local public formatter output; a full unchanged native display-wrapper comparison is not claimed.


### CALC-401 — Proleptic tools dates are displayed through the default hybrid Gregorian calendar

- Source: `svl/source/numbers/zformat.cxx`, `lcl_getValidDate`/`ImpGetDateOutput`; `i18npool/source/calendar/calendar_gregorian.cxx`, `init`; ICU `gregocal.cpp` constructor/default cutover.
- Observation: range/epoch arithmetic uses proleptic `tools::Date`, while the calendar provider creates ICU Gregorian without replacing its historical1582 cutover. A serial derived from tools date1 January1CE is displayed as `0001-01-03`; the corresponding1BCE serial displays `-0001-01-03` in mode0.
- Preserve the source arithmetic, provider initialization and cutover. Do not insert a proleptic-calendar override or date adjustment. These examples are source-derived and covered by real-owner output tests; complete unchanged native formatter-wrapper comparison is not claimed.

### CALC-402 — Implicit era tokens can select a non-Gregorian calendar in an English locale

- Source: `svl/source/numbers/zformat.cxx`, `ImpIsOtherCalendar`, `SwitchToOtherCalendar`, `ImpGetDateOutput`.
- Observation: an implicit G/era token triggers selection of the first locale calendar other than Gregorian, without a Japanese-only language gate. en_US lists the Jewish calendar, so `YYYY G` combines the Gregorian YYYY path with the Jewish era name; a1BCE tools serial produces `1 CE` in the represented source path.
- Preserve token-order detection, source locale calendar order and temporary Gregorian switches for YYYY/DDD. Do not infer another calendar from the requested era token or language. Local real-owner tests cover the result and final calendar-ID restoration; complete native wrapper comparison remains pending.

### CALC-403 — Buddhist before-era combined display reverses abbreviated and full era selection

- Source: `i18npool/source/calendar/calendar_gregorian.cxx`, `Calendar_buddhist::getDisplayString`.
- Observation: when ERA==0, LONG_YEAR_AND_ERA selects SHORT_YEAR then SHORT_ERA; SHORT_YEAR_AND_ERA selects LONG_YEAR then LONG_ERA. This reverses the abbreviated/full era-name choice suggested by the display codes. The combined eraMode retains full numeric years for both paths.
- Preserve this exact branch and ordering. Do not swap the source short/long calls. Complete native display/service ABI verification remains unproven.


### CALC-404 — Calendar milliseconds can advance the displayed date while clock fields stay before midnight

- Source: `svl/source/numbers/zformat.cxx`, `ImpGetDateOutput`/`ImpGetDateTimeOutput`; `i18npool/source/calendar/calendar_gregorian.cxx`, `setLocalDateTime`; `tools/source/datetime/ttime.cxx`, `GetClock`.
- Observation: the calendar date uses corrected rounding to integer milliseconds, while the clock path retains source second/fraction truncation and datetime's separate first rounding. Serial2.999999999 displays date `1900-01-02`; the date+clock pattern `YYYY-MM-DD HH:MM:SS.00` displays `1900-01-02 23:59:59.99` in the represented source path.
- Preserve those separate source conversions. Do not force the calendar to truncate or replace the clock with calendar milliseconds. Source-derived real-owner tests retain both outputs; complete native display-wrapper comparison remains pending.


### CALC-405 — NativeNumberChar NATNUM0 returns a digit ordinal as the character value

- Source: `i18npool/source/nativenumber/nativenumbersupplier.cxx`, `NativeNumberSupplierService::getNativeNumberChar`.
- Observation: the NATNUM0 branch searches each NumberChar row and returns `j`, not `NUMBER_ZERO+j`. A recognized zero therefore returns UTF16 unit0 rather than ASCII48; one returns unit1 rather than ASCII49.
- Preserve the source return contract when this currently unported character API is connected. Do not correct it to an ASCII code point. This finding is source-derived; a native character-service comparison is not claimed by the current string-only implementation.

### CALC-406 — NatNum3 validation accepts a locale whose conversion still returns identity

- Source: `i18npool/source/nativenumber/nativenumbersupplier.cxx`, `isValidNatNumImpl`, `getNativeNumberString`, `getNativeNumberChar`.
- Observation: NATNUM3 validation returns true independently of language. Both conversion paths subsequently return the original input if getLanguageNumber returns-1, before their full-width conversion switch. Thus validation alone does not imply full-width conversion for an unlisted language such as en.
- Preserve both validation and conversion gates. Do not infer full-width output for all locales from the validation result. Real supplier tests now preserve this validity/identity distinction for en_US. The complete native service-wrapper comparison is still pending.

### CALC-407 — Per-instance locale cache controls writes to shared punctuation arrays

- Source: `i18npool/source/nativenumber/nativenumbersupplier.cxx`, `getNativeNumberString`; `i18npool/inc/nativenumbersupplier.hxx`, `aLocale`; `i18npool/source/nativenumber/data/numberchar.h`, mutable static DecimalChar/SeparatorChar.
- Observation: punctuation array updates occur only when the service instance's cached aLocale differs from the requested locale, but the arrays are shared across instances. Another instance can change the shared half/full-width entries while the first instance still sees its own locale unchanged and skips the refresh. NativeToAscii also reads the current shared arrays and uses their half-width entries as output punctuation.
- Preserve the source shared storage and per-instance refresh predicate when the remaining modes are ported. Do not normalize punctuation per call or replace the arrays with independent locale maps. Real supplier tests now preserve the ja_JP/fa_IR inter-instance state sequence, including NatNum0 returning the current shared decimal separator. A complete multi-instance native service witness remains pending.

### CALC-408 — Raw C string growth overwrites its destination before asserting allocation success

- Source: `sal/rtl/strtmpl.hxx`, `newFromStr_WithLength`/`stringbuffer_ensureCapacity`.
- Observation: newFromStr_WithLength saves pOrg, replaces *ppThis with Alloc's result, then asserts nonnull before copying and releasing pOrg. A null allocation during growth leaves the destination null and reaches a fatal native assertion; it is not a recoverable std::bad_alloc path with ordinary C++ RAII unwinding. The local checked-assertion representation can consequently encounter another assertion when a caller disposes that invalidated buffer.
- Preserve the original C mutation/assert/release order. Do not add destination rollback or reinterpret this fatal path as ordinary exception cleanup. Constructor/defined-exception lifetime tests are bounded separately from full native OOM/abort behavior.


### CALC-409 — Hebrew digit-count admission permits signed64 overflow before the20-digit limit

- Source: `i18npool/source/nativenumber/nativenumbersupplier.cxx`, `getHebrewNativeNumberString`.
- Observation: the count guard rejects the20th digit, but19-digit values can exceed SAL_MAX_INT64. The source `value = value * 10 + (ch - NUMBER_ZERO)` then exceeds signed64's defined arithmetic domain. The Cyrillic branch rejects the8th digit and does not encounter this range issue.
- Preserve the original count/prefix/suffix logic for defined values. Do not add a19-digit rejection, saturation or invented two's-complement wrap rule. Native signed overflow remains outside parity certification; the comparison corpus ends at9223372036854775807 for19-digit values. No sanitizer or complete service behavior is claimed for larger inputs.


### CALC-410 — Native year padding can shrink after its width decision

- Source: `svl/source/numbers/zformat.cxx`, `ImpGetDateOutput`/`ImpGetDateTimeOutput` YYYY branches and original `impTransliterate`/`ImpGetNatNumString`; `i18npool/source/calendar/calendar_gregorian.cxx`, `NatNumForCalendar`.
- Observation: YYYY decides to prepend4-minus-calendar-year-length ASCII zeros, transliterates only that padding buffer, then appends the already-rendered year. It does not recheck width after transliteration. For Japanese calendar mode4, NatNumForCalendar returns0 for calendar fields, while the separate zero-prefix conversion uses the actual mode4 metadata and collapses `000` to `〇`. An early year1 therefore displays `〇1` under `[NatNum4]YYYY`, with fewer than4 characters and mixed zero/ASCII digits.
- Preserve the original width decision, separate conversion and append order. Do not pad again, blanket-convert the final date or reinterpret calendar mode4 as general-number mode4. Real formatter tests retain this source-derived result; prior unchanged native-number scalar comparisons cover the zero-collapse kernel, not a complete native date formatter-wrapper ABI.


### CALC-411 — Scientific display has no final native-number conversion

- Source: `svl/source/numbers/zformat.cxx`, `ImpGetScientificOutput`, `ImpDecimalFill`, `ImpNumberFill`.
- Observation: scientific mantissa/exponent start with original RTL ASCII digits, pass through token filling and are appended without a final impTransliterate. Native metadata only reaches nested General token handling. Consequently `[NatNum3]0.00E+00` for12345 retains `1.23E+04` in Japanese, unlike ordinary `[NatNum3]0.00`.
- Preserve that absent conversion; do not apply a generic output transliteration wrapper. Actual compiled-entry tests retain the source-derived result. A complete unchanged native scientific formatter-wrapper comparison is not claimed.

### CALC-412 — General exponent threshold bypasses its native conversion

- Source: `svl/source/numbers/zformat.cxx`, `ImpGetOutputStandard`, `ImpGetOutputStdToPrecision`, standard NUMBER branch in `GetOutputString`.
- Observation: ImpGetOutputStandard returns original E2 output directly above absolute1e15. Its fixed-point branch instead invokes ImpGetOutputStdToPrecision, which converts using NumFor0 metadata. A genuine standard NUMBER entry with Japanese NatNum3 and precision2 therefore emits ASCII `1.23E+16` for1.234e16. A nonstandard numeric format containing Standard subsequently applies its separate final selected-section conversion and emits `１．２３E+１６`.
- Preserve both source branches and the later ordinary-number conversion. Do not insert conversion in the exponent shortcut, or reinterpret the precision's UNLIMITED/INPUTSTRING sentinels as General's clamped fixed precision. Actual builtin/table/metadata tests cover these source-derived outcomes; full native formatter-wrapper equivalence remains unverified.

### CALC-413 — Normal fractional-second output keeps a pre-conversion digit counter

- Source: `svl/source/numbers/zformat.cxx`, `ImpGetFractionOfSecondString`, DIGIT loops in `ImpGetTimeOutput`/`ImpGetDateTimeOutput`.
- Observation: both helper branches convert the fractional buffer, but only the minimum-input-line branch then resets nFractionDecimals to the converted length. Normal display retains requested decimal count, and its caller stops at that count as well as buffer length. Hebrew NatNum2 converts125 to the four-unit `קכ״ה`; normal SS.000 displays `00.קכ״`, while the input-line-minimum branch displays `00.קכ״ה`.
- Preserve the distinct counter update and original bounds. Do not extend normal display to the full native string or leave the fraction unconverted. The prior local ASCII-fraction behavior was a missing call and has been corrected. Source-derived real formatter tests retain both results; full unchanged native date/time wrapper comparison is not claimed.

### CALC-414 — Fraction fill can add ASCII zeroes after native-number conversion

- Source: `svl/source/numbers/zformat.cxx`, `ImpGetFractionOutput`, `ImpIntToString`/`ImpGetNatNumString`, `ImpNumberFill`.
- Observation: numerator/denominator and integral text are converted before token filling, which can insert ASCII0 for mandatory zero placeholders. There is no final whole-fraction conversion. Japanese `[NatNum3]0 00/00` for1.5 therefore emits `１ 0１/0２`, with mixed-width zeroes; its separate sign is also inserted after native conversion.
- Preserve the source order and literal code units; do not normalize the late zeroes or the sign. Actual compiled-entry and CSV shown-output cases retain this behavior. Full native fraction display-wrapper ABI is not claimed by these source-derived cases.

### CALC-415 — NatNum12 casing uses the supplier's cached locale

- Source: `i18npool/source/nativenumber/nativenumbersupplier.cxx`, NATNUM12 capitalization branch and later non12 locale-refresh branch.
- Observation: NumberText conversion receives rLocale, but subsequent CharacterClassification toTitle/toUpper/toLower calls receive the member aLocale. The NATNUM12 branch executes before the non12 branch that refreshes aLocale, so a fresh supplier retains its default locale, and a reused supplier may retain an earlier different locale.
- Preserve that original receiver/locale distinction when mode12 is connected. Do not silently replace aLocale with rLocale as a correction. This is source-derived; NumberText/casing remains unported and no complete native mode12 witness is claimed.

### CALC-416 — Official Soros.js is not behaviorally identical to the C++ interpreter

- Source: libnumbertext1.0.11 `src/Soros.js` at f29639e7623a6dc6803995176621b06fafe10f4f versus `src/Soros.cxx` in the SHA-256-pinned LibreOffice source archive; dependency identities and notices are in `third_party/libnumbertext-js`.
- Observation: an unchanged native C++ comparison across12,412 inputs found12,405 equal outputs and7 differences. Italian ordinal1 yields `$1primo` in JS and `primo` in C++; Marathi ordinal1/21 are nonempty only in JS; Romanian USD1.25 has a leading space only in JS; Ukrainian0.25/1.25 use `пʼят` in JS versus `пʼять` in C++; Italian help reflects the same ordinal difference. JS also lacks the C++250-level recursion guard. The tested corpus is bounded, not a complete difference inventory.
- User-approved exception,2026-10-30: use the official JS library as-is and connect through package.json rather than port or repair its interpreter. The private npm file dependency retains the exact official JS body with packaging declarations/export only. Preserve these JS behaviors; do not describe them as C++ parity. All other LibreOffice CSV/core contracts remain subject to the original upstream requirement.

### CALC-417 — The simple LanguageTag component cache discards numeric region output

- Source: `i18nlangtag/source/languagetag/languagetag.cxx`, `cacheSimpleLSCV`, `getRegionFromLangtag`, `getCountry`.
- Observation: simpleExtract returns a separate numeric aRegion for shapes such as es-419, but cacheSimpleLSCV copies only aCountry to maCachedCountry. With no mpImplLangtag, getRegionFromLangtag returns that same country cache, so this branch loses the numeric region even for the raw region getter. With an actual liblangtag owner, the raw region getter returns419 while the country getter clears it using isIsoCountry.
- Preserve both source branches and the all-four cache flags. Tests use explicit prepared private states and an actual parsed es-Latn-419 liblangtag owner; they do not certify the enclosing LanguageTag canonicalizer/registration path or claim all public callers select the same branch.

### CALC-418 — Native lowercase preserves dotted capital I outside Turkish/Azeri

- Source: `i18nutil/source/utility/casefolding.cxx`, mapping_0130 and getConditionalValue; `i18npool/source/characterclassification/cclass_unicode.cxx`, toLower.
- Observation: the original conditional mapping returns U+0130 unchanged unless the locale language is exactly tr or az. cclass_Unicode uses this mapping for its ToLower operation, so English Iİ becomes iİ, while tr/az produce ıi. Generic Unicode/JavaScript lowercase would instead expand the English dotted I to i plus combining dot.
- Preserve the original initialized mapping and locale decision, including the source range context and lifetime chain. The existing unchanged-native getValue/conditional fixture and new actual classifier tests cover these responsibilities; a complete native CharacterClassification/UNO wrapper ABI is not claimed.

### CALC-419 — Failed LanguageTag parsing does not gate component or ISO queries

- Source: `i18nlangtag/source/languagetag/languagetag.cxx`, canonicalize/synCanonicalize, getLanguageFromLangtag and isIsoLocale; liblangtag lt_tag_parse mutates its parsed owner before a later token failure.
- Observation: canonicalize returns whether the spelling changed, independently of validity. For the prepared EN-1! member state, structural casing changes the spelling to en-1!, then parsing fails with DECISION_NO validity while retaining an allocated tag with the parsed primary language en. Subsequent component getters consult that tag without a validity predicate; synCanonicalize skips reparsing once the tag exists. The ISO Locale query can consequently return true from language/region/length shape while validity is false.
- Preserve the original state separation and partial parsed-owner reads, without clearing the tag, revalidating cached queries or converting the changed flag into a success flag. Member tests exercise actual liblangtag/table owners; public LanguageTag constructor/registration and native wrapper equivalence remain unverified. The related numeric-region simple-cache branch (CALC-417) also retains ISO Locale true for es-419 in this source member path.

### CALC-420 — ISO ku with an unlisted country omits language-only fallback

- Source: `i18nlangtag/source/languagetag/languagetag.cxx`, ISO branch of LanguageTag::getFallbackStrings.
- Observation: the ku branch handles TR/SY and IQ/IR only, without an else that appends the language. If the ISO owner supplies ku/US, includeFull=true yields only ku-US and includeFull=false yields an empty vector. The usual language-only ku fallback is absent.
- Preserve the exact branch rather than supplying a generic ku candidate. Tests use explicit original getter/ISO values to cover the member branch; complete constructor/canonicalization/registration selection and native public wrapper behavior are not certified by these prepared-owner cases.

### CALC-421 — Legacy Catalan fallback can include the full tag and duplicates

- Source: `i18nlangtag/source/languagetag/languagetag.cxx`, ISO ca/XV branch and non-ISO ca-ES-valencia branch.
- Observation: the ISO legacy branch constructs ca-ES-valencia and always requests getFallbackStrings(true), irrespective of its own includeFull flag. The nested vector includes ca-XV as an alternate. Therefore the source ISO branch can return ca-XV even with includeFull=false, and include it twice with includeFull=true.
- Preserve the original nested true argument, vector order, duplicates and temporary destruction. Do not deduplicate this fallback vector or interpret includeFull as a final filter. Only getKnowns separately deduplicates by its original unordered set. Member fixtures select this exact ISO branch explicitly; complete public constructor/registration behavior remains unverified.

### CALC-422 — NatNum12 can duplicate a suffix when a scanned minus has no digits

- Source: `i18npool/source/nativenumber/nativenumbersupplier.cxx`, anonymous `getNumberText` prefix scan, count-zero selection and final suffix append.
- Observation: a leading ASCII minus advances the scan without incrementing the digit/decimal count. If the next unit stops scanning, count remains zero, so the helper submits the entire original input to NumberText and uses that whole input on an empty conversion. It then also appends the original suffix because the scan offset is nonzero. English `-January` therefore becomes `-JanuaryJanuary` with the installed interpreter's no-match result.
- Preserve the original scan/count distinction, whole-input fallback and nonzero-offset suffix append. Do not require a digit after minus, discard the sign or suppress the suffix to repair this outcome. The actual production member group and NumberText component are tested together; this is source-derived evidence, not an unchanged native UNO-service differential witness. The full NatNum12 supplier/casing/process-context path is still pending.

### CALC-423 — SAL UTF8 encoding consumes a non-trailing unit after a high surrogate

- Source: `sal/textenc/tcvtutf8.cxx`, `ImplConvertUnicodeToUtf8` source increment, pending-high-surrogate branch and `bad_input`; consumed by the non-Windows `NumberText_Impl::getNumberText` input conversion.
- Observation: after retaining a high surrogate, the loop consumes the next source unit before checking whether it is a low surrogate. A non-low unit goes to the invalid-input handler without being retried independently. With the original OUString-to-OString default flags, `A` + U+D800 + `B` encodes as `A?`, losing `B`; the existing SAL wrapper regression and actual NumberText missing-language path retain that outcome. A final unmatched high surrogate follows the separate end-of-input flag behavior.
- Preserve the actual SAL conversion and flags at the NumberText boundary. Do not bypass them with TextEncoder, normalize malformed UTF16, or reprocess the following unit as a correction. This is source-derived evidence plus existing production SAL/component tests; no new unchanged native NumberText/UNO differential execution is claimed.

### CALC-424 — EditEngine bounding-attribute lookup can stop before an earlier matching endpoint

- Source: `editeng/source/editeng/ContentNode.cxx`, `CharAttribList::HasBoundingAttrib` and `InsertAttrib`.
- Observation: attributes are ordered by start position, but reverse bounding lookup immediately returns false if the current attribute ends before the requested boundary. Earlier attributes may extend farther. With a color range `[0,10]` followed by a background-color range `[5,6]`, querying boundary10 returns false without inspecting the first range's matching endpoint.
- Preserve this source scan and early return. Do not replace it with a complete endpoint search or sort the list by ends. Actual pooled attribute/range tests retain the outcome; unchanged native full EditEngine execution is not claimed.

### CALC-425 — One OptimizeRanges pass can leave adjacent equal ranges unmerged

- Source: `editeng/source/editeng/ContentNode.cxx`, `CharAttribList::OptimizeRanges`.
- Observation: after finding an adjacent range with the same Which, the inner loop breaks whether or not its item equals the current item. A successful merge does not restart the search for the expanded range. Three equal adjacent ranges `[0,1]`, `[1,2]`, `[2,3]` therefore become `[0,2]`, `[2,3]` after one call.
- Preserve the first-candidate break and outer iteration. Do not repeatedly merge to a fixed point, or continue past a different item at a matching Which/boundary. Source-derived tests use actual EditEngine pools, color items and owned attributes; native equal-key sort/layout/ABI behavior and complete engine integration remain unverified.

### CALC-426 — LanguageTag equality can change after numeric-ID initialization

- Source: `i18nlangtag/source/languagetag/languagetag.cxx`, `LanguageTag::operator==`.
- Observation: two tags with initialized language IDs compare IDs and SYSTEM origin. Otherwise they compare unresolved BCP47 strings. A raw `en-us` tag and numeric English-US tag therefore compare unequal before the raw tag initializes its ID, and equal after `getLanguageType()` initializes that same ID. The first comparison does not canonicalize raw case.
- Preserve branch order, cache state and unresolved string comparison; do not normalize strings or force ID initialization in equality. Source-derived LanguageTag tests retain this outcome. Unchanged native whole-service differential execution is not claimed.

### CALC-427 — Copying an EditCharAttribField does not retain its feature flag

- Source: `editeng/source/editeng/editattr.cxx`, the two `EditCharAttribField` constructors.
- Observation: the pool/item/position constructor calls `SetFeature(true)`. The field-copy constructor constructs the base range directly and copies expanded text and optional colors/line style, but never sets the feature flag. The copy consequently reports `IsFeature() == false` and `IsExpandable() == true`, even though its item Which remains EE_FEATURE_FIELD. Derived equality compares only text and optionals and can still report equality with the source field.
- Preserve both constructors and equality. Do not copy all base flags or set the feature flag as a correction. Actual pooled field-owner tests cover this difference; rendering and complete native EditEngine execution remain unverified.

### CALC-428 — Repeated positive paragraph invalidation can use the inserted length as a position

- Source: `editeng/source/editeng/editdoc.cxx`, `ParaPortion::MarkInvalid` fallback after its adjacent insertion/deletion branches.
- Observation: for a nonnegative difference, the fallback computes the minimum of the previous invalid start and `nDiff`, rather than `nStart`. After valid state, `MarkInvalid(100,2)`, `MarkInvalid(102,3)`, `MarkInvalid(200,1)` leaves the invalid start at1 and clears simple invalidation. This differs from taking the earliest affected position100.
- Preserve branch order and the difference operand exactly; do not replace it with the start or add a positional heuristic. Tests exercise actual paragraph owners and retained analysis vectors. This is source-derived evidence, not a complete native engine differential certificate.

### CALC-429 — EditLine Clone omits punctuation and kashida state that other copy paths handle differently

- Source: `editeng/source/editeng/EditLine.cxx`, `EditLine::Clone`; `editeng/inc/EditLine.hxx`, copy constructor and assignment.
- Observation: Clone copies positions, endpoints and geometry but leaves kashida positions empty, hanging-punctuation false and invalid true. The copy constructor instead copies endpoints and hanging punctuation while resetting geometry and both vectors. Assignment copies only the four endpoints and leaves recipient flags/geometry/vectors unchanged. A generic fieldwise clone would therefore change source behavior.
- Preserve all three original member sets; do not fill the omitted Clone fields as a correction. Actual owner tests distinguish the three operations. Whether all callers intentionally depend on these differences needs upstream investigation; full layout/render execution remains unverified.

### CALC-430 — convertLineEnd can leave a trailing bare CR unchanged when CRLF is requested

- Source: `tools/source/stream/stream.cxx`, `tmpl_convertLineEnd` conversion-detection pass.
- Observation: a CR only triggers CRLF conversion when a following unit exists and is not LF. A final CR therefore does not set bConvert. If all earlier breaks already are CRLF, `A` + CRLF + `B` + CR is returned unchanged, sharing original string data. If another break elsewhere triggers conversion, the second pass does convert that final CR to CRLF.
- Preserve the complete first-pass predicates and unchanged-value return. Do not normalize the trailing CR independently or replace both passes with a regex. Actual SAL string/buffer fixtures cover both outcomes; unchanged native whole-stream differential execution is not claimed.

### CALC-431 — ImpInsertText capacity preparation can exceed the bound or split a supplementary character

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::ImpInsertText` backward84-offset capacity search and `iterateCodePoints` category switch.
- Observation: with12 available UTF16 units and11 ASCII letters followed by a supplementary symbol and another unit, the last examined high surrogate decodes the symbol and selects its next UTF16 position13. The retained line then exceeds the available bound by one unit. A supplementary letter at that same position follows the letter branch instead; absent another breakpoint, the original12-unit limit retains only its high surrogate. The loop scans UTF16 offsets backward and does not correct the final limit to a code-point boundary.
- Preserve source category decisions, next-position selection and raw substring copy. Do not clamp the symbol result or add a surrogate-preserving fallback. Tests use actual document positions, SAL iteration/copy and pinned Unicode classification. Enclosing native engine execution remains unverified.

### CALC-432 — A hyphen in the last available unit is not kept with its following number

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::ImpInsertText` hyphen-minus capacity branch.
- Observation: the comment says to keep a hyphen with a number to its right, but that branch additionally requires the position after the hyphen to be strictly below nMaxNewChars. If a hyphen occupies the final available unit, the condition is false and the retained line ends after the hyphen, leaving the number for the following paragraph. One unit earlier, decimal/letter/other-number categories move the break before the hyphen.
- Preserve the strict inequality and category switch. Do not special-case the final-unit hyphen to satisfy the comment. Source-derived fixtures distinguish all three number categories and the last-unit case; this is not a full native engine certificate.

### CALC-433 — Normal EditView selections are not updated by UpdateSelectionsDelete

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::UpdateSelectionsDelete`.
- Observation: the regular-view conversion/update block is disabled by `#if 0`. The source FIXME explains that CreateESel needs already-deleted nodes, while calling it before deletion would assign wrong nodes. The active non-YRS loop merely marks its view/deleted values unused; only the separate YRS peer-cursor branch, when enabled, calls UpdatePosDelete.
- Preserve this disabled regular-view path for the current non-YRS member group. Do not silently repair cursors, reinterpret pointer positions or enable the FIXME code. Tests retain unchanged prepared view selections and unchanged caller deletion values; actual full view/peer-cursor implementations remain unported.

### CALC-434 — SetText restores the undo-enable flag only on normal completion

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::SetText`.
- Observation: after RemoveText, the source saves IsUndoEnabled, calls EnableUndo(false), invokes ImpInsertText, updates views and finally restores the saved flag. There is no scope guard or catch/finally restoration. An exception from the insertion dependency after undo is disabled leaves that mode disabled and skips final view updates/restoration.
- Preserve this control flow; do not add a restoration finally as a correctness improvement. A lifecycle caller fixture supplies an explicit failing mandatory callee and verifies propagated identity, empty reset document and disabled undo. This is source-derived caller evidence, not a native full-engine exception/allocator certificate.

### CALC-435 — ClearWrongs can advance a retained start beyond its own end

- Source: `editeng/source/editeng/edtspell.cxx`, `WrongList::ClearWrongs`.
- Observation: an overlapping range that extends beyond nEnd has its start set to nEnd, then advanced over literal spaces and feature markers while below the paragraph length. The loop never checks that range's mnEnd. A short retained tail followed by spaces/features can therefore become a start-greater-than-end range. DbgIsBuggy only participates in a warning after mutation.
- Preserve the paragraph-length condition and space/feature predicate without clipping to mnEnd, dropping the resulting range or treating tabs/other whitespace as spaces. An actual ContentNode fixture verifies the inverted retained range and unchanged strict overlap bounds.

### CALC-436 — Paragraph splitting copies misspell ranges without removing their left-hand originals

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::ImpInsertParaBreak`.
- Observation: ranges whose start is strictly greater than the split index are copied to the new paragraph and rebased. The source does not erase or rebase their original entries in the left paragraph. A range beginning exactly at the split is neither copied nor truncated. Only a range strictly crossing the split is truncated on the left.
- Preserve these strict comparisons and both stored lists. Do not replace the loop with a partition, erase copied entries or move exact-boundary ranges. Tests execute actual document splitting and range/list owners; they do not certify the complete spelling service.

### CALC-437 — Multiline insertion reuses its initial character index for later paragraph invalidation

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::ImpInsertText`.
- Observation: aCurPaM is copied once before the line loop. The non-spelling path calls the current paragraph portion's MarkInvalid with aCurPaM.GetIndex for every line, including lines after a paragraph break. An insertion beginning at index3 therefore invalidates a later one-character paragraph with start3. The spelling branch similarly retains its initially selected word boundary.
- Preserve the original position lifetime and call arguments rather than resetting the invalidation index to zero after a break. A fixture observes calls on actual ParaPortion instances while verifying the actual resulting paragraphs. Full layout/spelling consequences remain outside the current constructor/admission proof.

### CALC-438 — Capacity retry cannot advance when the paragraph-count limit prevents a split

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::ImpInsertText` capacity branch and `ImpEditEngine::ImpInsertParaBreak` paragraph-count guard.
- Observation: when the current paragraph already has MAXCHARSINPARA units, the capacity branch retains an empty line and changes nEnd to nStart-1 so the caller retries the same input after a split. At EE_PARA_MAX paragraphs, however, ImpInsertParaBreak returns the original position without splitting. The caller then assigns nStart=nEnd+1, leaving both input offset and remaining paragraph capacity unchanged. These conditions compose into a non-progressing insertion loop.
- Preserve the original retry arithmetic and paragraph-limit return; do not introduce an iteration cap, truncation or alternate error. Existing source-derived fixtures separately exercise zero-capacity retry and the unchanged caret at the paragraph limit. This composition is a static control-flow finding: a full-limit native document and the non-terminating loop are not executed or certified by the tests.

### CALC-439 — Formatted text-object caches narrow paragraph portion and line counts to unsigned16

- Source: `editeng/source/editeng/impedit4.cxx`, `ImpEditEngine::CreateTextObject` formatted-cache branch.
- Observation: source TextPortionList/EditLineList counts are assigned to sal_uInt16 before copying. At65536 entries the copying count becomes zero even though the source vectors retain all entries. Eligibility previously uses the wider text-portion total, so a cache may be created while omitting those payloads.
- Preserve each unsigned16 assignment and original eligibility order. Source-owner fixtures with65536 zero-length portions/lines verify the narrowed copying loops; this is prepared value-state evidence, not a full native layout/admission certificate.

### CALC-440 — A zero paragraph count can select a paragraph boundary rather than no text

- Source: `editeng/source/editeng/impedit4.cxx`, `ImpEditEngine::CreateTextObject(sal_Int32,sal_Int32)`.
- Observation: the function obtains its end node at nPara+nParas-1 without rejecting zero counts. For nPara1/nParas0 both node1 and node0 exist; the constructed reverse selection is adjusted by the downstream creator and copies the boundary between them as two empty paragraphs. At nPara0/nParas0 the end lookup is null and the function returns null instead.
- Preserve the pointer tests and selection construction. Do not add a nonpositive-count guard or normalize the request to an empty object. Native debug diagnostics are outside the fixture; actual document/object owners reproduce the source return/selection path.

### CALC-441 — Script-hint initialization stops when hints have a gap

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::InitScriptTypes` script-hint loop.
- Observation: the first hint uses FindNextAttrib, but subsequent hints use FindAttribRightOpen at the previous hint's end. A later hint starting after that position is not found. Adjacent hints are found, while a gap ends traversal even when another hint remains in the source vector.
- Preserve the different lookup calls. Tests use actual weak spaces: a later Complex hint affects the result when adjacent, and is ignored across a gap. ASCII dots are a source compatibility LATIN class and therefore cannot witness the weak-character hint behavior; no classifier change is appropriate.

### CALC-442 — Field-script replacement retains only one UTF16 unit of a selected supplementary character

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::InitScriptTypes` field-value replacement.
- Observation: script queries inspect field text at UTF16 offsets, but replacement always uses subView(offset,1). A field containing supplementary CJK U+20000 selects its high surrogate as the replacement for the feature marker. The subsequent scanner sees that lone unit and, with an English default, produces LATIN rather than the field's ASIAN class.
- Preserve the one-unit view and subsequent scanner path. Do not expand replacement to a complete code point or override the resulting script mask. Actual SAL counted-view replacement, field owners, script queries and scanners reproduce this outcome while leaving original field text intact.

### CALC-443 — A later strong field character can override an already non-Latin first character

- Source: `editeng/source/editeng/impedit2.cxx`, `ImpEditEngine::InitScriptTypes` field-value loop.
- Observation: the comment describes preferring a later CJK/CTL character when the first character is LATIN. The actual condition has no initial-LATIN check: any later ASIAN or COMPLEX character replaces the current representative and ends the loop. A CJK-first/Arabic-second field therefore becomes COMPLEX; the reversed order becomes ASIAN.
- Preserve the condition and first matching later-character break. Tests execute both orders through actual field/SAL/script owners; no extra first-character preference is introduced.

### CALC-444 — Column width has a signed32 multiplication before the wider subtraction

- Source: `editeng/source/editeng/impedit3.cxx`, `ImpEditEngine::GetColumnWidth`, and source field declarations in `impedit.hxx`.
- Observation: mnColumnSpacing is sal_Int32 and mnColumns is sal_Int16. The product mnColumnSpacing*(mnColumns-1) is evaluated after integral promotion at signed32 width before subtraction from tools::Long. Extreme spacing/count combinations can overflow that intermediate despite a wider paper-width type.
- Preserve expression order and signed integral division for the native defined domain. Do not invent wrapping, saturation or an error for native undefined arithmetic. Fixtures cover ordinary positive/negative available widths and integral zero; overflowing native expressions, compiler-specific overflow flags and physical64-bit coordinate extremes are not certified.

### CALC-445 — ICU run-capacity failure can leave a successful error status

- Source: pinned ICU78.3 `source/common/ubidiln.cpp`, `ubidi_getRuns` and `ubidi_countRuns`; consumed by `ImpEditEngine::InitWritingDirections` in LibreOffice `editeng/source/editeng/impedit2.cxx`.
- Observation: failure of `getRunsMemory` returns false without assigning the error code. `ubidi_countRuns` ignores that boolean, checks only the unchanged status and returns the still-negative run count. The compiled original reports count=-1/status=0 for the three-run text U+0061 U+05D0 U+0062 with fixed run capacities one or two; capacity three reports count=3/status=0.
- Preserve the return/status pair. EditEngine keeps its original count>0 check and final LTR fallback; no new exception or error status is invented. Native allocator exhaustion and calling getLogicalRun after failed run materialization are not certified.

### CALC-446 — Replacing the process service factory does not replace the cached process component context

- Source: `comphelper/source/processfactory/processfactory.cxx`, `setProcessServiceFactory` and `getProcessComponentContext`.
- Observation: the setter replaces LocalProcessFactory.xProcessFactory, while the context getter initializes a separate function-local static const Reference on its first successful call. Later factory replacement or clearing changes getProcessServiceFactory but leaves getProcessComponentContext returning the first context. Failed initialization is retried rather than caching the error or null.
- Preserve the independent caches and successful-once initialization. Tests observe factory replacement, direct DefaultContext queries and the unchanged cached context; no invalidation heuristic or reset hook is added.

### CALC-447 — getComponentContext's nullable header return comment disagrees with its failure path

- Source: `include/comphelper/processfactory.hxx` return documentation and `comphelper/source/processfactory/processfactory.cxx`, `getComponentContext`.
- Observation: the public header says the return may be null, but the implementation throws DeploymentException when the XPropertySet query is empty or the exact DefaultContext value does not query to XComponentContext. UnknownPropertyException is translated to a different DeploymentException; other exceptions propagate.
- Preserve implementation behavior and original exception messages/Context ownership. A missing property/interface/context never becomes a null-return fallback in the port.

### CALC-448 — Component base disposal can remain marked complete after its hook fails

- Source: `cppuhelper/source/compbase.cxx`, `WeakComponentImplHelperBase2::dispose`.
- Observation: m_bDisposed is set before the virtual disposing hook. If that non-noexcept base hook throws, the flag stays true and listener disposal is skipped; a later base dispose call returns without retrying either step.
- Preserve the flag/hook/event order and lack of rollback. Tests use the original non-noexcept base path and observe the same failure object, one hook call and no later notifications. The template's separate noexcept boundary is documented in CALC-450.

### CALC-449 — Component helper ignores a late listener despite XComponent's documented callback

- Source: `cppuhelper/source/compbase.cxx`, `WeakComponentImplHelperBase2::addEventListener`, versus `udkapi/com/sun/star/lang/XComponent.idl`.
- Observation: XComponent documents a disposing callback when a listener registers after disposal. This helper instead returns immediately when m_bDisposed is true, without retaining or notifying that listener.
- Preserve the implementation return. Tests cover both late registration and reentrant registration while reverse snapshot notifications are in progress; no immediate callback is added.

### CALC-450 — The component template's noexcept disposal can turn hook failures into native termination

- Source: `cppuhelper/inc/compbase2.hxx`, `WeakComponentImplHelper2::dispose`, and its base call in `cppuhelper/source/compbase.cxx`.
- Observation: the final template override is noexcept but forwards to a base method that can propagate a derived hook failure. On the native C++ boundary such escape terminates the process, unlike the direct non-noexcept base call in CALC-448.
- Keep the original forwarding body and do not add a success fallback or exception-swallowing guard. Native process termination/noexcept ABI behavior is not represented or certified by the browser member binding; tests do not execute a fatal template path or claim it is an ordinary recoverable native exception.

### CALC-451 — Environment registry keys concatenate pointer decimals and descriptors without a separator

- Source: `cppu/source/uno/lbenv.cxx`, `EnvironmentsData::getEnvironment` and `registerEnvironment`.
- Observation: the key is the decimal signed pointer address followed directly by the descriptor. Distinct pairs such as address 1/descriptor `23` and address 12/descriptor `3` collide. No delimiter or structured pair is used.
- Preserve concatenation and duplicate substitution. The host binding accepts explicit native pointer addresses and never guesses addresses from object identities; tests preserve the collision and signed pointer-width conversion.

### CALC-452 — Context disposal does not release hardened Java environment references

- Source: `cppuhelper/source/component_context.cxx`, `ComponentContext::disposing`, and `cppu/source/uno/lbenv.cxx`, `EnvironmentsData::getRegisteredEnvironments`.
- Observation: registry enumeration hardens each matching environment. Context disposal calls each Java environment's dispose callback and frees the pointer-array storage, without calling release on those hardened references.
- Preserve the missing release. Tests populate the actual weak registry and observe harden/dispose with no added release; an empty Java-environment provider is not used.

### CALC-453 — Duplicate manager inputs can disagree with the stored context value

- Source: `cppuhelper/source/component_context.cxx`, `ComponentContext::ComponentContext`.
- Observation: every exact service-manager input is extracted into m_xSMgr, while m_map.emplace retains the first value for duplicate keys. getServiceManager can therefore return the later manager while getValueByName of the manager singleton returns the first.
- Preserve extraction-before-emplace and first-key retention. Tests verify both actual manager identities.

### CALC-454 — Context getByName returns a void value for a missing name

- Source: `cppuhelper/source/component_context.cxx`, `ComponentContext::getByName`, versus `udkapi/com/sun/star/container/XNameAccess.idl`.
- Observation: the context delegates directly to getValueByName, whose absent local/delegate result can be a void Any, instead of throwing the IDL-documented NoSuchElementException.
- Preserve this return and exact delegate behavior. Missing remove/replace still throw the original NoSuchElementException with the actual context.

### CALC-455 — Context value APIs remain usable after component disposal

- Source: `cppuhelper/source/component_context.cxx`, `ComponentContext` named-value methods.
- Observation: named insertion/removal/replacement/lookup do not check the inherited disposed flag. After disposal clears the map, insertion can populate it again; another component dispose returns immediately because the flag is already set.
- Preserve the absence of a guard. Tests insert and query after actual disposal; no implicit second disposal or source-absent error is introduced.

### CALC-456 — Context disposal skips every key beginning with the manager singleton name

- Source: `cppuhelper/source/component_context.cxx`, `ComponentContext::disposing`.
- Observation: when m_xSMgr exists, the per-entry disposal loop skips names that start with the manager singleton, including longer unrelated names, rather than only the exact manager key.
- Preserve the prefix predicate and later map destruction. Tests verify that a component under a longer matching key is released without an added explicit dispose call.

### CALC-457 — Registry shutdown prevents default-environment hardening before explicit disposal

- Source: `cppu/source/uno/lbenv.cxx`, `EnvironmentsData::~EnvironmentsData` and `defenv_harden`.
- Observation: the registry destructor first sets `isDisposing = true`, then tries to harden each weak environment before calling its explicit dispose callback. The default environment's harden callback returns immediately when the same registry flag is true, so these entries cannot reach that explicit dispose path. Other environment implementations may use different harden callbacks.
- Preserve the flag assignment, guard and callback order. The original native lifetime replay verifies shutdown hardening releases/nulls an old output but neither increments the target counts nor returns the target. No extra dispose call is introduced.

### CALC-458 — Public Type mapping skips description release when its callback throws

- Source: `include/uno/mapping.hxx`, `Mapping::mapInterface(void **, void *, Type const &)`.
- Observation: after `TYPELIB_DANGER_GET`, the wrapper invokes the supplied mapping callback and only then calls `TYPELIB_DANGER_RELEASE`. There is no unwind guard. An exception from that callback bypasses the matching release of a genuinely weak interface description; the inout pointer remains unchanged if the callback did not publish a value.
- Preserve this order and exception propagation. The complete original native throwing-callback stream confirms the retained description count in both normal and ASan/UBSan builds. The portable wrapper deliberately adds no `finally` release, and the context-construction callee does not suppress exceptions from result mapping.

### CALC-459 — ICU forward rules accept lookahead before recording the current slash position

- Source: `vendor/icu-reference/source/common/rbbi.cpp`, templated `RuleBasedBreakIterator::handleNext`, comment referencing ICU-20837.
- Observation: the accepting-state check reads `fLookAheadMatches` before the same row's `fLookAhead` position is recorded. Upstream explicitly notes that reversing these checks would support hard-break rules without following context, but also causes line-break test failures. This is an upstream-documented suspected defect; the port does not independently assert a repair or a complete reproducer.
- Preserve the check order and original state mutations. Native tests compare the original private method on compiled LibreOffice rules and a lookahead rule. No eager recording or guessed hard-break behavior is added.

### CALC-460 — ICU safe reverse null check follows a dereference of the same data pointer

- Source: `vendor/icu-reference/source/common/rbbi.cpp`, `RuleBasedBreakIterator::handleSafePrevious` dispatcher and templated body.
- Observation: the method reads `fData->fReverseTable` before its later `fData == nullptr` guard. The guard therefore cannot protect that earlier access. This is a source-order observation, not a claim about a defined result for invalid null iterator data.
- Preserve the dereference/check order and normal valid-data behavior. Native tests exercise real initialized iterator data; the port adds no earlier guard, fallback boundary or synthetic null-data result.


### CALC-461 — UVector32 capacity fast path ignores an existing failure status

- Source: `vendor/icu-reference/source/common/uvectr32.h`, `ensureCapacity` and `addElement`; `uvectr32.cpp`, `_init` and `expandCapacity`.
- Observation: sufficient existing capacity returns true without examining the incoming error status, so callers can append despite an existing failure. Growth does examine that status. Initialization also allocates with an incoming error. Original native vector traces confirm the capacity/status behavior.
- Preserve the branch order and mutations; do not introduce an unconditional early failure guard.

### CALC-462 — UVector32 removal lacks an upper index bound

- Source: `vendor/icu-reference/source/common/uvectr32.cpp`, `UVector32::removeElementAt`.
- Observation: any nonnegative index decrements the count even when it is beyond the used range. Removing from an empty vector can make the count negative. The native witness observes these scalar effects without reading invalid elements.
- Preserve the source check and count change. Do not add an upper-bound guard or claim defined behavior for subsequent invalid memory access.

### CALC-463 — UVector32 popFrame subtracts the frame size twice for its returned pointer

- Source: `vendor/icu-reference/source/common/uvectr32.h`, `UVector32::popFrame`.
- Observation: after subtracting size from count, the return expression is `elements + count - size`. With original count seven and size two, the new count is five but the returned offset is three. Native valid-span traces confirm the returned offset.
- Preserve this offset and count order. The witness does not certify pointer results outside the allocated buffer.

### CALC-464 — DictionaryCache preceding can miss once because of its prior cursor

- Source: `vendor/icu-reference/source/common/rbbi_cache.cpp`, `DictionaryCache::preceding`.
- Observation: cursor zero causes a false return and resets the cursor to minus one before the general search. For a valid interior request, repeating the same request can then find the preceding entry. Native dictionary traces reproduce this state dependence and unchanged output arguments on the miss.
- Preserve the cursor branch and lookup order. This is an internal cache miss observation, not evidence of an incorrect public word boundary.

### CALC-465 — Cached BreakCache next retains the iterator done flag

- Source: `vendor/icu-reference/source/common/rbbi_cache.h`, inline `BreakCache::next`; `rbbi_cache.cpp`, `BreakCache::following`.
- Observation: the cached next path updates position/status without clearing `fDone`. The source following implementation clears it explicitly and comments on the interaction. Native private-cache traces retain the flag behavior.
- Preserve the private next path and following compensation. Do not infer a public iterator defect from direct private-cache calls.


### CALC-466 — Failed rule-data initialization can miss the normal reference-release deletion path

- Source: `vendor/icu-reference/source/common/rbbidata.cpp`, `init0`, `init`, `removeReference`; `common/rbbi.cpp`, constructors and `RuleBasedBreakIterator::~RuleBasedBreakIterator`.
- Observation: the wrapper counter starts at zero and becomes one only at the end of successful initialization. Bad magic/version/trie or rejected trie width can return with zero. The normal removeReference then decrements to minus one and does not enter its zero/deletion branch. The enclosing iterator assigns the new wrapper before checking status and its destructor calls removeReference for nonnull fData. This suggests a failure-cleanup leak; it is not a measured general allocator/thread/ABI leak certificate.
- Native raw-wrapper traces observe zero after failure and minus one after the unchanged release body, including partial initialized fields. Test-only scratch cleanup resets the failed counter after all observations solely to run the genuine native destructor safely; this is not a production repair or alternate provider.
- Preserve the late counter assignment, unconditional decrement and deletion test. Do not initialize the production counter early, clamp it or replace the error path with a guessed recovery.


### CALC-467 — Application-data cache duplicate lookup uses a different key from insertion

- Source: `vendor/icu-reference/source/common/udata.cpp`, `findBasename`, `udata_findCachedData` and `udata_cacheDataItem`.
- Observation: cache insertion copies `findBasename(path)` into `newElement->name` and uses that name as the hash key. Normal cached lookup also uses the basename. However, the duplicate check inside `udata_cacheDataItem` calls `uhash_get(htable, path)` with the original full path. A path containing a directory can therefore miss an existing basename key and reach `uhash_put` instead of the existing-item/default-warning branch. The unchanged native public udata_setAppData confirms statuses 0, 0 and -127 for folder/OpenOffice, folder/OpenOffice and OpenOffice in one fresh process. Evidence is duplicateCacheStatuses in ucmndata.native-observations.json and the original-API witness in scripts/icu-common-data-native-probe.mjs. No general public file-loading defect or allocator consequence is claimed.
- Preserve the original full-path duplicate lookup, basename insertion/normal lookup and resulting replacement/status behavior when connecting application-data caching. Do not normalize the duplicate key as a cleanup or heuristic fix. The local application-cache implementation now preserves this asymmetry and is compared with the unchanged original; full udata_open integration remains pending.


### CALC-468 — UInitOnce reset retains a failed status across a plain initializer

- Source: `vendor/icu-reference/source/common/umutex.h`, `UInitOnce::reset` and plain/status `umtx_initOnce` overloads.
- Observation: reset writes only state zero. After a status initializer records error 7, reset followed by a successful plain initializer reaches completed state two without changing the stored error. A later status-bearing call returns that old error 7 without running its initializer. Original native fields and callback/status traces confirm this mixed-overload sequence; this does not establish an error in the application-cache caller, which consistently uses the status overload.
- Preserve reset's state-only write, the plain overload's unchanged error and the status overload's cached-failure publication. Do not clear the error during reset or add an overload-specific recovery. Evidence: `scripts/icu-appdata-native-probe.mjs`, retained once sequences in `udata.native-observations.json`, and the focused native transcript `output/native/AQF9AG-libnumbertext/appdata-once-stale.log`.


### CALC-469 — App-data insertion failure appears to free an already adopted cache element again

- Source: `vendor/icu-reference/source/common/udata.cpp`, `udata_initHashTable`, `DataCacheElement_deleter` and `udata_cacheDataItem`; `common/uhash.cpp`, `_uhash_put` error branch and `HASH_DELETE_KEY_VALUE`.
- Observation: the data cache installs DataCacheElement_deleter as its hash value deleter. On a hash insertion failure, _uhash_put adopts and deletes the supplied value even on failure; that deleter closes/frees the item, name and record. The caller's subsequent failure branch then dereferences/frees newElement->name/newElement->item/newElement again. This suggests use-after-free/double-free in the native allocation-failure path. Evidence is source inspection only; allocation failure was not injected, and no general runtime/allocator defect certificate is claimed.
- Preserve source adoption/deleter, status and branch order; do not disable the deleter, hide insertion errors or install a guessed success/recovery path. Managed storage erases physical free; native allocator-failure/free ABI remains outside the current port evidence.

### CALC-470 — Empty StringPiece copy can leave CharString without a terminating NUL at its logical end

- Source: `vendor/icu-reference/source/common/charstr.cpp`, `CharString::copyFrom(StringPiece)`, `append` and `cloneData`; `charstr.h` documents a stored terminating NUL.
- Observation: piece-copy sets len to zero and calls append. Appending zero bytes does not write buffer[0]. Starting with abc, copying an empty piece leaves length zero and first byte a; cloneData copies that one stale byte. Owner-copy copies len+1 bytes and preserves it, while the explicit copy constructor initializes its own NUL and appends zero bytes. The unchanged native library confirms these distinct paths in charstr.native-observations.json. This is a bounded string-contract concern, not evidence of a CSV failure.
- Preserve the source writes, copy-overload distinction and clone bytes. Do not substitute clear() or force a terminator as a cleanup.

### CALC-471 — Owning MaybeStackArray orphan reports the requested length as actual capacity

- Source: `vendor/icu-reference/source/common/cmemory.h`, `MaybeStackArray::orphanOrClone` and its resultCapacity documentation.
- Observation: the owning branch transfers ptr without modifying length; the common tail assigns resultCapacity=length. Thus a real allocation of capacity64 orphaned with length5 reports5; a negative length is also returned on the owning branch. The non-owning branch instead returns null for nonpositive length and clamps positive length to capacity before cloning. The original native template confirms the fields and pointer transfer, including length greater than capacity; the witness reads only the initialized in-bounds prefix. This may reflect a logical length convention despite the documented actual-capacity output; no caller memory violation is established.
- Preserve both branches and the exact output assignment. Do not report allocation capacity or add an owning-branch clamp/argument error.

### CALC-472 — A null path-iterator package can reach an uninitialized NUL scan

- Source: `vendor/icu-reference/source/common/udata.cpp`, `UDataPathIterator` constructor and `next`; `charstr.h` initializes only byte zero of an empty CharString.
- Observation: a null pkg leaves packageStub empty. The ordinary-directory branch of next still calls append(packageStub.data()+1, packageStub.length()-1), passing length -1 and a pointer beyond the initialized NUL. CharString::append then uses strlen on potentially uninitialized stack bytes. The usual open callers pass nonnull package strings; this is a source-only precondition/contract concern, not evidence of a failure in those callers. The native witness does not read or compare this undefined/uninitialized span.
- Preserve the exact append arguments and branches. Do not clamp the negative length, silently omit the append or invent an empty-package fallback. Keep undefined/uninitialized spans outside native parity claims.

### CALC-473 — A rejected individual data file can suppress the registered package fallback

- Source `vendor/icu-reference/source/common/udata.cpp`, `doLoadFromIndividualFiles`, `doLoadFromCommonData` and `openCommonData`.
- Individual file rejection writes `U_INVALID_FORMAT_ERROR` to the shared nonfatal status. The later FILES_FIRST package lookup passes that same status to `openCommonData`, whose incoming failure guard returns before the named cache lookup. Original ICU reproduces this with both invalid file magic and a rejecting acceptance callback when a valid OpenOffice item is registered.
- Preserve the shared status and the package lookup guard. A later valid individual file can still succeed because each individual attempt uses the distinct fatal status.

### CALC-474 — NO_FILES can still open a named common package from disk

- Source `vendor/icu-reference/source/common/udata.cpp`, `doOpenChoice`, `doLoadFromCommonData` and `openCommonData`.
- The NO_FILES branch passes an empty data directory to the common loader. That parameter is unused and named package discovery calls `u_getDataDirectory()` again. Original ICU loads an unregistered OpenOffice.dat from that directory under NO_FILES. The timezone override also precedes file-access policy dispatch.
- Preserve that dispatch and named package discovery. The public loader replay exercises the original disk package and timezone cases.

### CALC-475 — Timezone recognition can pass a nullable type to strcmp

- Source `vendor/icu-reference/source/common/udata.cpp`, `isTimeZoneFile` and its caller in `doOpenChoice`. The public declaration permits null type in `unicode/udata.h`.
- ICU data requests enter the timezone classifier, which compares type against res with no null check. With a null type the C++ call has undefined behavior. The managed comparison treats null as unequal and otherwise preserves the four exact resource names and the original classification order.

### CALC-476 — A deep UChars clone can keep reading from the original chunk

- Source `vendor/icu-reference/source/common/utext.cpp`, `shallowTextClone` and `ucstrTextClone`.
- The deep clone copies text into a new allocation and replaces `context`. The existing `chunkContents` pointer still refers to the original allocation. The original witness mutates the first input code unit after cloning. Indexed access sees the mutation even though the cloned context contains the original value.
- Preserve the original context and chunk pointer assignments. The rule iterator requests a shallow read-only clone.

### CALC-477 — An out-of-range dictionary transform can reach the joiner key

- Source `vendor/icu-reference/source/common/dictionarydata.cpp`, `BytesDictionaryMatcher::transform` and `matches`, and `BytesTrie::first` / `next`.
- Offset mode maps a zero-width joiner to 0xFF and an out-of-range scalar to -1. The byte reader accepts signed byte inputs and adds 0x100 to -1. The original witness confirms that a serialized 0xFF key can match an unrelated out-of-range scalar, with that scalar's native UTF-16 length. This test uses an original builder to expose the interaction directly.
- Preserve the original transform and signed-byte admission.

### CALC-478 — The UChars dictionary matcher passes a scalar to unit traversal

- Source `vendor/icu-reference/source/common/dictionarydata.cpp`, `UCharsDictionaryMatcher::matches`, and `vendor/icu-reference/source/common/ucharstrie.cpp`.
- The matcher reads a Unicode codepoint from UText and calls the trie unit entrypoints. A supplementary codepoint fails to match a key stored as its two UTF-16 units. The original builder witness confirms that the same key is reachable through the separate codepoint entrypoint.
- Keep the source unit entrypoints in the matcher and the original cursor and prefix changes on rejection.

### CALC-479 — The matcher checks maximum native length after recording a value

- Source `vendor/icu-reference/source/common/dictionarydata.cpp`, both `matches` implementations.
- Each loop consumes a codepoint, traverses the trie, and records its value before checking the native length limit. In the original builder witness, an input starting with a serialized one-unit word returns that match even with a maximum length of zero.
- Preserve the limit check after traversal and output. The replay compares both the written match and the resulting cursor.

### CALC-480 — Dictionary break count can include a failed vector insertion

- Source `vendor/icu-reference/source/common/dictbe.cpp`, the four Southeast Asian `divideUpDictionaryRange` implementations and `vendor/icu-reference/source/common/uvectr32.cpp`.
- The word count advances before the break is pushed onto the vector. In original ICU, a Thai range containing `ภาษาไทย` with a capacity-one break vector returns two while the vector contains one boundary and the status is `U_BUFFER_OVERFLOW_ERROR`.
- The same mismatch occurs in `CjkBreakEngine::divideUpDictionaryRange`. For `東京都に行く` with a capacity-one vector, original ICU returns four and the vector contains one boundary with `U_BUFFER_OVERFLOW_ERROR`.
- Preserve the returned count, partial vector and failure status. The native replay checks all three.

### CALC-481 — The Thai minimum-span equality skips a dictionary run

- Source `vendor/icu-reference/source/common/dictbe.cpp`, `ThaiBreakEngine::divideUpDictionaryRange` and `LaoBreakEngine::divideUpDictionaryRange`.
- The Thai implementation advances by four code points and exits when it reaches the range limit, including equality. The other three engines exit only for a range shorter than four native units. Original ICU returns no interior boundary for Thai `ดีดี`, returns a boundary at index 2 for Thai `ดีดีด`, and allows a boundary at index 2 for four-unit Lao `ດີມາ`.
- Keep each comparison and its indexing unit. The replay includes all three cases.

### CALC-482 — The reject engine replaces its previously handled script

- Source `vendor/icu-reference/source/common/brkeng.cpp`, `UnhandledEngine::handleCharacter`, and `vendor/icu-reference/source/common/uniset_props.cpp`, `UnicodeSet::applyIntPropertyValue`.
- The code applies the whole script property to the existing set. The operation replaces its contents. Original ICU handles Latin after admitting `a`, then handles Common and stops handling Latin after admitting `1`. Passing an invalid code point clears the previous set.
- Keep the single current script and the original empty-set behavior. The replay compares those transitions through the actual reject engine.

### CALC-483 — The Unicode word implementation can inspect an end offset

- Source `vendor/libreoffice-reference/i18npool/source/breakiterator/breakiterator_unicode.cxx`, `BreakIterator_Unicode::previousWord`, and `include/o3tl/string_view.hxx`, `iterateCodePoints`.
- A direct call beyond the end can get the text length back from ICU's `preceding`. In the two whitespace-skipping modes, the method then passes that offset to the code-point reader, which requires an index strictly below the length.
- Keep the original Unicode implementation and the separate bounds policy of the outer `BreakIteratorImpl::previousWord`, which handles such requests before delegation.

### CALC-484 — Character classification title conversion rejects some ligatures

- Source `vendor/libreoffice-reference/i18npool/source/characterclassification/cclass_unicode.cxx`, `cclass_Unicode::toTitle`, and `i18npool/source/transliteration/transliteration_body.cxx`, `Transliteration_body::transliterateChar2Char`.
- The title loop allocates one output unit per input unit and asks for a single-unit mapping at a word start. The original table supplies three units for U+FB03. The scalar method throws `MultipleCharsOutputException` and the classifier wraps it in a `WrappedTargetRuntimeException` with the typed target Any.
- Keep the single-unit mapping, exception identity and wrapper. The regression case starts a word with U+FB03.

### CALC-485 — NatNum12 capitalization uses the supplier's remembered locale

- Source `vendor/libreoffice-reference/i18npool/source/nativenumber/nativenumbersupplier.cxx`, `NativeNumberSupplierService::getNativeNumberString`.
- NumberText receives the requested locale. The casing calls receive the supplier's `aLocale` member, which starts empty and is updated by the other native-number paths that refresh the shared punctuation tables. The English title branch tests the requested locale.
- Keep the original locale arguments and update points.

### CALC-486 — Charset detection can score malformed UTF-8 as a positive match

- Source `vendor/icu-reference/source/i18n/csrutf8.cpp`, `CharsetRecog_UTF8::match`.
- The recognizer checks the bit patterns and counts trailing bytes. It assigns UTF-8 confidence 80 to the overlong sequence `C0 AF`. It assigns confidence 15 to the incomplete sequence `E2 82` because reaching the end does not increment the invalid count.
- Preserve recognition scores independently of the actual converter's validity policy.

### CALC-487 — The GB18030 recognizer accepts trail byte 0x7F

- Source `vendor/icu-reference/source/i18n/csrmbcs.cpp`, `CharsetRecog_gb_18030::nextChar`.
- The second trail range starts at decimal 80. It overlaps the preceding range and accepts `0x7F`. Original ICU ranks GB18030 at confidence 10 for ten `81 7F` pairs.
- Preserve the exact decimal bound in charset scoring. The actual text converter retains its own byte validity checks.

### CALC-488 — Charset detection also tests the IBM recognizers registered as disabled

- Source `vendor/icu-reference/source/i18n/csdetect.cpp`, `initRecognizers` and `CharsetDetector::detectAll`.
- The registry marks all four IBM420 and IBM424 entries disabled by default. The detection loop still calls every matcher. The original result for `01 B8` includes `IBM420_ltr` with confidence 75.
- Preserve the complete source scan and the original stable ordering. LibreOffice's stream layer maps only its selected names after ICU ranking.

### CALC-489 — The UTF-32 recognizer excludes the maximum Unicode scalar

- Source `vendor/icu-reference/source/i18n/csrucode.cpp`, `CharsetRecog_UTF_32::match`.
- The score treats values greater than or equal to U+10FFFF as invalid. A single UTF-32BE unit `00 10 FF FF` therefore produces no UTF-32BE match, even though U+10FFFF is representable as a Unicode scalar value.
- Preserve the strict source cutoff and leave scalar conversion to the separate converter.

### CALC-490 — Big5 reverse table describes more entries than it owns

- Source `vendor/libreoffice-reference/sal/textenc/tcvttcn6.tab`, `aBIG5DBCSHighTab`, and `sal/textenc/tcvttcn2.tab`, `aImplUniToDBCSTab_BIG5_8B`.
- The U+8B page accepts low bytes through FF, while the array has 160 entries. U+8BA0 through U+8BFF therefore index beyond the original array.
- Preserve the table interval and original entries. The native comparison classifies the 96 out-of-bounds requests by actual array extent and compares only defined accesses.

### CALC-491 — ISO-2022-CN inherits a GB2312 reverse-table overread

- Source `vendor/libreoffice-reference/sal/textenc/convertiso2022cn.cxx`, `ImplIso2022CnTranslateTo2312`, and `sal/textenc/tcvtscn6.tab`, `aGB2312DBCSHighTab`.
- The reverse lookup reads one unit beyond `aImplUniToDBCSTab_GB_98` for U+98E9 with the initial designator. The unchanged native encoder reproduces a global-buffer-overflow under AddressSanitizer.
- Preserve the table and lookup order. The native comparison excludes that undefined read from the byte digest.

### CALC-492 — Streaming decoders retain an already-adjusted input index after a full buffer

- Source `vendor/libreoffice-reference/sal/textenc/convertgb18030.cxx`, `ImplConvertGb18030ToUnicode`, and `sal/textenc/convertiso2022cn.cxx`, `ImplConvertIso2022CnToUnicode`.
- The GB18030 decoder multiplies its partial index before checking output space and saves the result when the final byte remains unconsumed. The ISO-2022-CN decoder adds 0x80 to the GB2312 row before the same check. Retrying the unconsumed byte can apply the arithmetic again and change the mapping or cause an out-of-bounds read.
- Keep the mutation order and consumed-input boundary. The GB18030 supplementary case `90 30 81 30` with one output unit retains index 189000 after consuming three bytes. Retrying `30` with two output units yields the undefined multibyte replacement.

### CALC-493 — Two SAL encoders retain an unmatched high surrogate on flush

- Source `vendor/libreoffice-reference/sal/textenc/convertgb18030.cxx`, `ImplConvertUnicodeToGb18030`, and `sal/textenc/convertiso2022cn.cxx`, `ImplConvertUnicodeToIso2022Cn`.
- With `FLUSH` set, a final unmatched high surrogate sets `SRCBUFFERTOSMALL` and remains in the context. Without `FLUSH`, the original path applies the invalid-input policy and clears the surrogate if that policy can finish.
- Keep the condition and resulting state. The native comparison includes all single surrogate units.

### CALC-494 — DirectoryHelper may leave an old right token at path boundaries

- Source: `vendor/libreoffice-reference/comphelper/source/misc/directoryhelper.cxx`, `DirectoryHelper::splitAtLastToken`.
- A delimiter at offset zero returns an empty left view and does not modify `rRight`. A trailing delimiter returns the prefix and also leaves `rRight` unchanged. With right initially `old`, `.xml` yields empty/old and `a.` yields a/old. A source with no delimiter explicitly clears the output instead.
- Preserve the branch and mutation order. `ZipPackage::WriteContentTypes` passes a fresh empty extension each time, so its leading/trailing-dot paths still produce overrides. The shared helper tests retain the nonempty-output cases independently. No upstream correction is applied.

### CALC-495 — OInputCompStream custom query bypasses its inherited type provider

- Source: `vendor/libreoffice-reference/package/source/xstor/ocompinstream.hxx` derives from `cppu::WeakImplHelper`, which implements `XTypeProvider`. The override in `ocompinstream.cxx`, `OInputCompStream::queryInterface`, checks the five common stream/component/property interfaces, conditionally checks `XRelationshipAccess`, then calls `OWeakObject::queryInterface` directly.
- Consequently the inherited `XTypeProvider` implementation is not reached by this query path. Preserve the original override and format-dependent relationship identity. The local genuine component test expects the type-provider query to be empty; no native compiled component witness or upstream correction is claimed.

### CALC-496 — UNOMemoryStream close resets its cursor without disconnecting

- Source: `vendor/libreoffice-reference/comphelper/source/streaming/memorystream.cxx`, `UNOMemoryStream::closeInput`, `closeOutput`, `readBytes` and `writeBytes`.
- Both close methods only set the shared cursor to zero. Reads and writes remain available; writing after closeOutput overwrites the start of the existing data rather than raising NotConnectedException. This appears inconsistent with `udkapi/com/sun/star/io/XOutputStream.idl`, which forbids further writes after closeOutput. Intentional reliance by storage-cache consumers remains possible.
- Preserve the original state changes without adding a disconnected flag. The genuine component and BinaryXInputStream/BinaryXOutputStream tests cover cursor reset and reuse. The outer OInputCompStream/OInputSeekStream keeps its own disposed guard, so closing that wrapper still prevents subsequent operations. No upstream correction is applied.

### CALC-497 — Interface container2 rejects null despite its insertion contract

- Source: pinned `include/comphelper/interfacecontainer2.hxx`, `OInterfaceContainerHelper2::addInterface` documentation, and `comphelper/source/container/interfacecontainer2.cxx`, the method body.
- The documentation allows insertion of a null interface, but the implementation asserts nonnull and immediately returns0 for null. It neither inserts nor returns the existing count: a one-listener container still contains one listener after the method returns0. The multi-type wrapper also creates and retains an empty keyed container when its first insertion is null.
- Preserve this early return, state and key lifetime. The translated native-container tests assert both empty and nonempty cases, including retained multi-type keys. No assertion is promoted into a new production exception or API correction.


### CALC-498 — Interface container2 clear diagnoses a normal unshared list

- Source: pinned `comphelper/source/container/interfacecontainer2.cxx`, `OInterfaceContainerHelper2::clear`, uses `OSL_ENSURE(!bIsList || bInUse, ...)` immediately before its conditional detachment.
- A normal list with no active iterator has bIsList=true and bInUse=false, so clearing it emits that debug diagnostic even though clear is a supported operation and the upstream IfTest::testEnumerate scenario does exactly this. This looks like a stale diagnostic predicate copied from disposeAndClear; it does not change the release-build operation.
- Preserve the state transitions and release behavior. The browser port does not simulate debug logging or add a corresponding exception. Native debug-diagnostic execution and downstream impact remain unverified.

### CALC-499 — Storage copy treats a short ByteReader result as completion

- Source: pinned `comphelper/source/misc/storagehelper.cxx`, `OStorageHelper::CopyInputToOutput`; `include/comphelper/bytereader.hxx`, `ByteReader::readSomeBytes`.
- The fast path repeats only while the raw reader returns exactly32000 bytes. A reader returning a smaller initialized chunk while more data remains causes copying to stop without checking availability or retrying until zero. The ByteReader declaration does not state that every nonfinal call fills the requested buffer; whether existing native producers rely on such an implicit convention is unverified.
- Preserve the continuation condition and final short/empty write. A genuine MemoryInputStream subclass returning7 bytes leaves23 bytes available and copies only7. This is a local native-owner witness, not a compiled upstream or application-level truncation claim. No retry repair is added.


### CALC-500 — Published transaction listener keeps the commited spelling

- Source: pinned `offapi/com/sun/star/embed/XTransactionListener.idl` declares `commited`, and package OWriteStream/OStorage call that same method after commit.
- The spelling has one t, while surrounding identifiers use COMMITTED. It looks like a historical naming typo but is part of the published contract. Renaming it or silently adding an alias would change that contract.
- Preserve `commited` exactly in the SDK declaration and actual listener dispatch. The interface/query tests use the published spelling. No upstream correction or compatibility alias is introduced.

### CALC-501 — ZIP name helper accepts empty names and repeated internal separators

- Source: pinned `comphelper/source/misc/storagehelper.cxx`, `OStorageHelper::IsValidZipEntryFileName`; consumed by `package/source/zipapi/ZipFile.cxx` central-directory parsing.
- The helper initializes its dot counter to zero and returns true for empty input. Slashes after the first position reset that counter, so `a//b` and `a//` also return true. OStorage explicitly rejects empty element names separately; the inspected ZipFile call does not add that check. Whether later package construction rejects or collapses such names remains unverified. This is a potentially surprising contract, not a demonstrated native exploit or full-package acceptance claim.
- Preserve this helper and call-site behavior without adding normalization or an extra rejection. The bounded local ZIP catalog retains exact names. The same helper rejects every UTF16 surrogate unit, including both units of a valid supplementary character. Local boundary tables and actual ZIP read/write exercise these decisions; no compiled upstream witness or correction is claimed.

### CALC-502 — ByteGrabber returns zero after consuming a partial integer

- Source: pinned `package/source/zipapi/ByteGrabber.cxx`, ReadUInt16/ReadUInt32/ReadUInt64. A read count different from the requested width returns zero without restoring the cursor or throwing. Raw ByteReader uses readSomeBytes once; fallback uses XInputStream.readBytes. Thus a zero result alone does not distinguish an encoded zero from a truncated/partial number. A legal short raw result can occur before EOF.
- Preserve these calls and return values; do not add a retry, rewind or truncation exception. Actual input owners verify both raw/UNO EOF boundaries; a genuine nonfinal MemoryInputStream subclass returns7 of8 while23 bytes remain. This is a local contract witness, not a compiled upstream or full ZIP parsing defect claim.

### CALC-503 — ByteChucker cached raw pointers bypass later Sequence COW checks

- Source: pinned `package/inc/ByteChucker.hxx` caches writable pointers for its2/4/8-byte Sequence members once. Integer writes subsequently fill those pointers directly and pass the same Sequence to output. An output retaining native Sequence copies can therefore observe an earlier argument changing when a later same-width integer is written.
- Preserve pointer reuse and alias effects, without a fresh Sequence or getArray COW repair on each write. A complete caller XOutputStream retaining actual Sequence copies verifies the effect independently for all three buffers; normal UNOMemoryStream output copies bytes during the call. This is source-derived and local value-owner evidence, not a compiled ABI witness or an established application-visible corruption.

### CALC-504 — MemoryByteGrabber unsigned method names retain signed return declarations

- Source: pinned `package/source/zipapi/MemoryByteGrabber.hxx` declares ReadUInt8 as sal_Int8 and ReadUInt16 as sal_Int16, although their local accumulators are unsigned. On the existing signed SAL binding, octet255 returns-1 and word0xffff returns-1. ReadUInt32 and ReadUInt64 have genuinely unsigned return declarations. The similarly named stream ByteGrabber::ReadUInt16 returns unsigned16 instead.
- Preserve the actual signed return widths, without renaming or an unsigned compatibility alias. Source ZipFile::readCEN also reads path/extra/comment lengths explicitly as signed16 and rejects negative results;32768-byte filenames are rejected while32767 is nonnegative. Local literal scalar tests and independently changed real ZIP records retain these distinctions. This is source-derived logical SAL behavior, not a compiled native signed-conversion/ABI witness or a full ZIP64/package-service claim.

### CALC-505 — END directory-disk sentinel check consults the other disk field

- Source: pinned `package/source/zipapi/ZipFile.cxx`, `ZipFile::findCentralDirectory` / `ZipFile::readExtraFields`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- findCentralDirectory allows disk0 or0xffff, then checks directory disk with `nEndDirDisk != 0 && nEndDisk != 0xFFFF`. Thus disk0xffff suppresses rejection of an arbitrary nonzero directory-disk value. The source comment says only single disk is supported; this looks like a copied operand. Preserve that exact condition. A complete real ZIP64 fixture with disk0xffff and directory disk7 retains normal catalog reading; no compiled native multi-disk/service acceptance is claimed.

### CALC-506 — END comment length is not validated by directory search

- Source: pinned `package/source/zipapi/ZipFile.cxx`, `ZipFile::findCentralDirectory` / `ZipFile::readExtraFields`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- findCentralDirectory scans backward for PK0506 and reads the disk/count/size/offset fields, but does not read or validate the final comment-length field. A mismatched declared comment count alone therefore does not reject a package. The first signature found backward is not retried when later checks fail. Preserve this scan and field consumption, without reinstating the old local exact-comment-length gate. Real ordinary and ZIP64 archive cases cover the ignored field; no general native producer defect is established.

### CALC-507 — Zip64 extras unconditionally overwrite size outputs

- Source: pinned `package/source/zipapi/ZipFile.cxx`, `ZipFile::findCentralDirectory` / `ZipFile::readExtraFields`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- readExtraFields always reads an unsigned64 size when header ID is1, then compressed size at dataSize>=16 and optional offset at dataSize>=24. It does not condition those assignments on corresponding32-bit sentinel values, and reads the first size even when dataSize<8. Preserve the original ordered lvalue writes and extra-tail skipping rather than introducing a spec-derived conditional field layout. Actual archives with stale nonsentinel CEN sizes and matching64-bit fields retain source successful reading. Invalid/short native view/allocation domains are not certified.

### CALC-508 — Unicode Path extra forms dataSize-minus-five view without a minimum check

- Source: pinned `package/source/zipapi/ZipFile.cxx`, `ZipFile::findCentralDirectory` / `ZipFile::readExtraFields`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- readExtraFields checks remainingSize against dataSize and checks Version1, then reads CRC and forms the UnicodeName string_view with dataSize-5, without an explicit dataSize>=5 guard. A smaller field cannot satisfy the original valid native view-range contract. Preserve the source branch/operation order; do not claim a deterministic compiled outcome for malformed under-five fields. Tests exercise valid view ranges, wrong versions, insufficient declared remaining data and mismatched names. The typed-storage lowering does not certify physical pointer/size_t behavior for invalid native views.

### CALC-509 — Empty ZIP retains an unclaimed zero-length interval

- Source: pinned `package/source/zipapi/ZipFile.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- ZipFile::readCEN initializes unallocated to {{0, nCenPos}} even when nTotal and nCenPos are zero. No entry erases that interval, so the final nonempty check throws "Zip file has holes! It will leak!". Preserve this normal-open result for a complete22-byte empty ZIP; do not special-case it as valid. This is source-derived and locally exercised, not a compiled native witness.

### CALC-510 — LOC descriptor placeholder compares UINT64_MAX, not UINT32_MAX

- Source: pinned `package/source/zipapi/ZipFile.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- ZipFile::readLOC_Impl compares local compressed/uncompressed sizes against sal_uInt64(-1). A32-bit all-ones field widened to64bits does not equal this sentinel, whereas an actual64-bit Zip64 extra-field value can. Preserve both outcomes instead of broadening the placeholder rule. Actual external ZIP fixtures exercise acceptance and rejection.

### CALC-511 — Zero data-descriptor values survive conditional final comparisons

- Source: pinned `package/source/zipapi/ZipFile.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- ZipFile::readLOC_Impl accepts zero duplicated LOC values and copies descriptor values into them; its final CRC/size comparisons only reject nonzero disagreement. Thus a complete descriptor containing zero CRC/size values can survive construction against nonzero CEN values. Preserve these conditions. The real payload still undergoes size/CRC verification when read by the bounded transport. No stricter descriptor check is introduced.

### CALC-512 — ZIP output narrows UTF8 name length before LOC offset calculation

- Source: pinned `package/source/zipapi/ZipOutputStream.cxx`, writeLOC/writeCEN, commit9bc445578031fecf56086729d8e4940c77e14d65.
- The full UTF8 OString length is narrowed to sal_Int16 for header lengths, but the full byte sequence is written. writeLOC then computes nOffset as current position minus (LOCHDR + the signed name length). A real32768-byte ASCII path therefore emits name bits0x8000, then records offset65536 for a LOC that began at0; readCEN rejects its negative name length. Preserve the original narrowing and arithmetic in the admitted output path rather than silently repairing it. A real public writer call exercises the boundary without private-state forcing. This is source-derived/local owner evidence, not a compiled native ABI witness or a general ZIP64 output claim.

### CALC-513 — TimeValue seconds wrap before the DOS upper-year boundary

- Source: pinned `package/source/zipapi/ZipOutputStream.cxx`, `package/source/zippackage/ZipPackageStream.cxx`, `include/osl/time.h`, `sal/osl/unx/time.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- include/osl/time.h declares Seconds as sal_uInt32 and warns about2106. OSL assigns signed platform seconds into that field. Values before1970 or after the uint32 epoch range wrap; a clock value-1ms becomes seconds0xffffffff with nanoseconds999000000. getCurrentDosTime later sees the wrapped UTC year, not the original clock year. Preserve the source width and warning; local initialized-value/platform tests cover the wrapping without a compiled native clock witness.

### CALC-514 — DOS time assertion excludes the valid ZIP year1980

- Source: pinned `package/source/zipapi/ZipOutputStream.cxx`, `package/source/zippackage/ZipPackageStream.cxx`, `include/osl/time.h`, `sal/osl/unx/time.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- ZipOutputStream::getCurrentDosTime asserts Year>1980 and Year<2108, though the subsequent year subtraction can encode DOS year0. Thus a real1980 calendar value stops in the checked binding. Preserve this assertion, its original calendar alternatives and odd-second truncation rather than widening the range. NDEBUG fallback behavior is not certified.

### CALC-515 — Signed CRC-1 sentinel collides with a legitimate STORE checksum

- Source: pinned `package/source/zipapi/ZipOutputStream.cxx`, `package/source/zippackage/ZipPackageStream.cxx`, `include/osl/time.h`, `sal/osl/unx/time.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- ZipOutputStream::setEntry interprets nCrc==-1 as unknown, setting compressed size0 and descriptor bit3. Four real ff bytes have CRC32 ffffffff, whose sal_Int32 value is-1. ZipPackageStream::ImplSetStoredData supplies the actual CRC before setEntry; the STORE save branch then writes the bytes and rawCloseEntry emits no descriptor for STORE. The local current STORE transport retains this sequence: zero LOC fields and inconsistent CEN compressed size, rejected by readCEN. This is a source-derived pipeline inference plus actual local caller evidence, not a compiled full native package-service reproduction. Preserve the sentinel and conditions.

### CALC-516 — DOS clock caller ignores failed OSL output statuses

- Source: pinned `package/source/zipapi/ZipOutputStream.cxx`, `package/source/zippackage/ZipPackageStream.cxx`, `include/osl/time.h`, `sal/osl/unx/time.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- getCurrentDosTime ignores boolean results from osl_getSystemTime and osl_getDateTimeFromTimeValue, then reads calendar members. Original non-MACH clock failure returnsfalse before initializing TimeValue, and failed gmtime leaves the output calendar unchanged. This can enter an indeterminate native value domain. Preserve the calls and lack of a retry/status repair; the browser Date backend has no represented OS failure path. That failure/undefined-data behavior remains unverified, without fake failures or invented fallback calendar values.

### CALC-517 — MAYBEVOID can retain and normalize a previous output value

- Source: pinned `svl/source/items/itemprop.cxx`, `SfxItemPropertySet::getPropertyValue`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- When no readable item is available and MAYBEVOID is set, the out-parameter overload does not clear rAny. Its later enum normalization still runs, so a previous integer output can survive and become the declared enum despite an UNKNOWN/INVALID state. Preserve this sequence. Real Writer pool/set/BreakType/Any callers exercise the shared helper locally; the by-value overload instead starts with a fresh Any. This shared source finding is not a compiled native Calc/XLSX document/UI reproduction.

### CALC-518 — Ignore-unknown also suppresses known-property value rejection

- Source: pinned `svl/source/items/itemprop.cxx`, `SfxItemPropertySet::setPropertyValue`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- bIgnoreUnknownProperty is described as suppressing unknown-property errors, but also suppresses a known item's PutValue type rejection. The actual shared-helper test assigns bool to a real Writer TabStopDistance: true leaves the set unchanged, false throws IllegalArgumentException. Preserve the broader source condition. This is source/local shared-helper evidence, not full Calc/XLSX filter or UI parity.

### CALC-519 — Extended property metadata changes negative handles to unsigned WhichIds

- Source: pinned `svl/source/items/itemprop.cxx`, `SfxExtItemPropertySetInfo` constructor, and `include/svl/itemprop.hxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- Shared metadata extension construction checks Property.Handle against signed16-bit limits, then stores it in unsigned16-bit nWID. Returned descriptors therefore change admitted -1 to65535 and -32768 to32768; positive32768 fails the original check. Preserve both narrowing stages rather than repairing negative handles or widening accepted input. Actual shared-component Sequence<Property>/UNO-query tests cover these results. This is not a compiled Calc/XLSX filter or UI witness.

### CALC-520 — The unchecked OOXML cell conversion inherits document-limit checks

- Source: pinned `sc/source/filter/inc/addressconverter.hxx`, `AddressConverter::convertToCellAddressUnchecked`, its body in `sc/source/filter/oox/addressconverter.cxx`, and the local Excel A1 scanner in `sc/source/core/tool/address.cxx`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- The header promises conversion without checking any sheet limits, but the implementation calls ScAddress::Parse with the real document. The parser can reject columns/rows outside that document's dimensions before the converter's separate overflow checks ever run. Preserve that call and its partial output, rather than replacing it with an unbounded A1 parser to match the comment. Actual local ScDocument tests retain false for XFE1 and A1048577 with ordinary dimensions. This is source/local-core evidence, not an independently compiled complete workbook or UI reproduction.
- The worksheet-view path calls `AddressConverter::createValidCellAddress`, which clamps the partially parsed row and column after a failed parse. An invalid `activeCell="not-a-cell"` retains the parsed `NOT` column and the default first row in the local XLSX regression. This keeps the native fallback's use of the parser's output.

### CALC-521 — The raw import formula overload guards null for policy checks but stores it as a formula

- Source: pinned `sc/source/core/data/documentimport.cxx`, `ScDocumentImport::setFormulaCell(const ScAddress&, ScFormulaCell*)` and `CellStoreInitializer::operator()`, commit9bc445578031fecf56086729d8e4940c77e14d65.
- The raw-pointer overload skips CheckLinkFormulaNeedingCheck when pCell is null, then still passes pCell to the formula-typed store. The finalizer later dereferences formula-block pointers without a matching null guard. Preserve the conditional check and original typed insertion rather than silently translating null into an empty cell. This may reflect an undocumented non-null caller precondition; no defined native failure, reachable filter defect or invalid/null formula graph test is claimed.

### CALC-522 — Unambiguous fractional seconds derive scale from the parsed integer

- Source: `sc/source/core/data/global2.cxx`, `ScGlobal::ConvertStringToValue`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- The fraction substring is converted to `sal_Int32`, then scaled by `pow10Exp(value, -ceil(log10(value)))`. Its original digit count is not retained. Consequently `.01`, `.10`, and `.100` each contribute one full second; `.05` contributes half a second. This is source-derived behavior, covered through the actual context and public conversion entry point; no compiled C++ differential claim is made.
- Preserve the native integer conversion and scaling. Do not normalize this into ordinary decimal-fraction parsing in our core.

### CALC-523 — Unambiguous RTL overflow bypasses conversion error assignment

- Source: `sc/source/core/data/global2.cxx`, `ScGlobal::ConvertStringToValue`, same pinned baseline.
- The trailing-input/date/time/error block runs only when RTL conversion status is `Ok`. For `1e999`, the RTL result is positive infinity and the existing error output remains `NONE`; this function does not assign the requested string error. Formula execution separately applies its existing floating-point result checks.
- Preserve this output/status gate and the distinct interpreter check. The local public API case exercises the actual RTL conversion and context; full compiled native wrapper parity remains unverified.

### CALC-524 — Shared native DOM event cancellation has inconsistent public and stored flags

- Sources: `unoxml/source/events/event.cxx`, `uievent.cxx`, and `eventdispatcher.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with Writer (WRITER458).
- `CEvent::stopPropagation` writes cancellation only if the stored cancelable flag is true, while `preventDefault` is empty. `initEvent` changes only type, bubbles and cancelability, leaving the prior cancellation state untouched. `CUIEvent::getCancelable` always returns false even when its initializer stored true in the base; its source comment mentions mutation events although this is the UI-event class.
- Preserve these separate bodies and the stored/public distinction. Public defaults and UI cancelability are covered on genuine components. Dispatcher-private cancellation and reinitialization effects remain source-only until actual node/tree dispatch is available; no private test hook or fake target is introduced.

### CALC-525 — Shared native mouse events discard their related target

- Source: `unoxml/source/events/mouseevent.cxx`, same pinned baseline; shared with Writer (WRITER459).
- `initMouseEvent` ignores `relatedTargetArg` and `getRelatedTarget` always constructs an empty reference. Preserve this behavior instead of retaining the input as browser DOM implementations normally would.
- Actual event tests cover the valid empty-target case. The nonempty target-discard path is source-only until a genuine native DOM target owner exists; no fabricated target is used to claim coverage.

### CALC-526 — DOM listener removal retains a positive listener-presence result

- Source: `unoxml/source/events/eventdispatcher.cxx`, `CEventDispatcher::removeListener` and `hasListeners`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER460.
- Removal erases matching nonempty references from the inner multimap but never removes the outer event-type entry. `hasListeners` checks only outer map emptiness, so removing every callback still returns true and keeps mutation-event construction enabled. Empty callback references cannot be removed by this method either. Preserve these conditions. Focused tests use actual native listener components and raw XML nodes; full tree dispatch remains unverified.

### CALC-527 — DOM implementation factory methods remain source-unimplemented

- Source: `unoxml/source/dom/domimplementation.cxx`, all three XDOMImplementation methods, same pinned baseline; shared with WRITER461.
- The process-lifetime singleton implements `createDocument` and `createDocumentType` as empty reference returns and `hasFeature` as false, with source diagnostics citing #i113683#. Preserve these bodies rather than delegating to the JavaScript backend's functioning factories. Actual document construction belongs to CDocumentBuilder. Direct singleton/query/default tests pass; document-mediated upstream QA remains pending.

### CALC-528 — DOM clone ownership differs between the wrapper and the copied C node

- Source: `unoxml/source/dom/node.cxx`, `CNode::cloneNode` and `appendChild`, LibreOffice baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER462. The pinned libxml2 2.15.3 `tree.c` calls `xmlStaticCopyNode(node, NULL, NULL, extended)` from `xmlCopyNode`.
- The wrapper factory keeps the original CDocument owner, while the copied native node has a null `doc` pointer. `appendChild` compares raw `cur->doc` with the receiving node's raw document before insertion. Consequently its source checks reject such a clone as WRONG_DOCUMENT even though the wrapper reports the original document owner. Do not repair this by assigning a document pointer during clone wrapping.
- The actual pinned native C build reproduces the null document pointer for a deep element clone in Node and Chromium. Wrapper-level append rejection is now also covered through the actual CDocument/CNode graph: the clone reports the original wrapper owner, and append rejects it as WRONG_DOCUMENT_ERR. No compiled C++ UNO differential witness is claimed.


### CALC-529 — Detached DOM attribute namespace lookup reuses a differing URI

- Source: `unoxml/source/dom/attr.cxx`, `CAttr::GetNamespace`, pinned LibreOffice baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER463.
- After looking up the requested prefix on the receiving element, the source returns that namespace when its URI differs from the detached attribute's requested URI (`0 != xmlStrcmp`). Preserve this condition. Do not invert it to the expected equality test or replace the receiver declaration.
- The actual native document/tree test creates `p:root` in `urn:existing` and a detached `p:a` in `urn:requested`. Appending the attribute creates a distinct attached copy in `urn:existing`, while the original stays detached in `urn:requested`. This is a source-backed UNO wrapper witness over the pinned C library, not a compiled C++ UNO differential test.

### CALC-530 — DOM DTD identifiers read name bytes using identifier lengths

- Source: `unoxml/source/dom/documenttype.cxx`, `CDocumentType::getPublicId` and `getSystemId`, same pinned baseline; shared with WRITER464.
- Both getters pass the DTD name pointer to the UTF-8 string constructor, with the byte length of ExternalID or SystemID respectively. Preserve the pointer and length selection rather than returning the actual identifier strings.
- A parsed DTD named `rootname` with public identifier `pub` and system identifier `sys` returns `roo` for both getters on the actual native tree. These short identifiers keep the reads within the allocated name bytes. Null identifier pointers and lengths exceeding the name allocation are undefined native cases and are not certified or manufactured for coverage.


### CALC-531 — DOM builder resolver IO contexts are not deleted on every close path

- Source: `unoxml/source/dom/documentbuilder.cxx`, `resolve_func` and `xmlIO_close_func`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER465.
- The resolver allocates a context with freeOnClose=true. The close callback returns zero immediately if its input reference is empty. It also catches a UNO closeInput failure and returns minus one before reaching delete. Preserve both orders; do not move deletion into a finally guard.
- Actual IO callback tests demonstrate that a close failure retains the context's genuine input reference until explicit caller cleanup. The empty-stream allocation leak is source-derived; no compiled native allocator leak witness or complete resolver-service integration is claimed.


### CALC-532 — DOM entity resolution discards returned encoding and identifier metadata

- Sources: `unoxml/source/dom/documentbuilder.cxx`, `resolve_func`, and `offapi/com/sun/star/xml/sax/InputSource.idl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER466.
- InputSource documents sEncoding as the parser's conversion encoding. The DOM resolver uses only aInputStream and passes XML_CHAR_ENCODING_NONE to both xmlParserInputBufferCreateIO and xmlNewIOInputStream. It does not transfer the returned sEncoding, sPublicId or sSystemId into the native parser input. Preserve these calls and omission rather than applying the metadata as a new override.
- A genuine user XEntityResolver returns UTF-8 DTD bytes but sEncoding=UTF-16. The actual helper/native pipeline reads the UTF-8 entity correctly and closes/releases its stream once. Raw DTDLOAD is explicitly selected to qualify this callback; the source builder default remains options zero. Full default-resolver/UCB and compiled C++ UNO differential behavior remain unverified.


### CALC-533 — DOM insertBefore returns the reference child and omits mutation notifications

- Sources: `unoxml/source/dom/node.cxx`, `CNode::insertBefore`, and `unoxml/source/dom/elementlist.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER467.
- The non-attribute insertion path splices native sibling pointers, then returns refChild rather than newChild. It does not emit DOMNodeInserted or DOMSubtreeModified. Preserve this return and absence of notifications rather than adopting host DOM behavior.
- A genuine cached getElementsByTagName list remains at one result after a second matching element is inserted, while getChildNodes immediately reports two. A later ordinary setAttribute emits the source subtree event and rebuilds the list to two. This is covered on actual CDocument/CNode wrappers over pinned C memory, without private cache access or an alternate node provider. No compiled C++ UNO differential claim is made.


### CALC-534 — UCB continuations borrow a request that need not outlive acquired continuation results

- Sources: `include/ucbhelper/interactionrequest.hxx` and `ucbhelper/source/provider/interactionrequest.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER468.
- InteractionContinuation keeps a raw InteractionRequest pointer. getContinuations returns an acquired Sequence of continuation references, so those references can remain live after their request is released. recordSelection then dereferences the borrowed parent. Preserve the raw relationship rather than introducing a strong parent reference or expiry fallback.
- Actual weak-reference tests demonstrate parent destruction while a returned sequence still retains its continuation. No select call is made after parent destruction: that would enter an undefined native lifetime case. This may be an intended caller precondition rather than a reachable filter defect; no compiled C++ failure is claimed.


### CALC-535 — UCB identifier keeps URL scheme spelling despite its normalization comment

- Sources: `ucbhelper/source/provider/contentidentifier.cxx`, `ContentIdentifier_Impl::ContentIdentifier_Impl`, and `include/ucbhelper/contentidentifier.hxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER469.
- The implementation assigns `aScheme.toAsciiLowerCase()` to the provider scheme, then replaces the URL prefix with the original `aScheme`. Thus `FiLe:///tmp/a.xml` remains unchanged as the content identifier, while its provider scheme is `file`. The header promises lowercase URL schemes. Preserve the original replacement argument rather than silently repairing this discrepancy.
- Without a colon, both stored strings remain empty, even for a nonempty relative input. Actual complete-component tests cover first-colon splitting, ASCII-only conversion, empty prefixes, relative inputs, acquired UNO queries and independent returned-string ownership. No compiled C++ differential or broker/factory integration claim is made.


### CALC-536 — UCB content exchange retains an already cached URL

- Sources: `ucbhelper/source/client/content.cxx`, `Content_Impl::reinit`, `getURL_NoLock` and `ContentEventListener_Impl::contentEvent`, plus `offapi/com/sun/star/ucb/ContentEvent.idl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER470.
- EXCHANGED delegates to reinit with the event's new Content. The source explicitly retains m_aURL under its issue-92581 comment. A nonempty cached URL therefore prevents getURL_NoLock from reading the replacement content's identifier. For an exchange to a different identifier after URL caching, the old URL can remain visible. Preserve both the cache retention and lazy getter condition rather than resetting on exchange.
- This is source inspection, not a compiled differential or positive provider/event witness. The source comment indicates deliberate cache preservation and may encode a caller requirement; no confirmed reachable filter defect is claimed. The real broker/provider notification graph is still pending.


### CALC-537 — SDBC Clob string-pattern search has a narrower start offset than Clob-pattern search

- Sources: `offapi/com/sun/star/sdbc/XClob.idl` and `XBlob.idl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER471.
- XClob.length and its position result are hyper, but position with a string pattern accepts long start. XClob.positionOfClob and XBlob.position accept hyper start instead. The string-pattern Clob signature therefore cannot express starts beyond signed32, even when the object length fits signed64. Preserve the original long/hyper distinction rather than widening the published declaration.
- This is an interface-contract observation and may be an intentional legacy ABI limitation. Compile-time SDK tests retain number for the original long and bigint for hyper; no large live Clob, database/provider execution or compiled differential witness is claimed.


### CALC-538 — PropertyValueSet reports different wasNull states for void Any and appendVoid

- Source: `ucbhelper/source/provider/propertyvalueset.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER472.
- The cached Object path sets m_bWasNull=false without testing aObject.hasValue. appendObject with a void Any therefore makes getObject return void with wasNull=false; appendVoid returns void with wasNull=true. Reading the same void Object through getString instead leaves wasNull=true. Preserve the Object flag and getter-specific behavior. Genuine component tests reproduce all three observations through public APIs.
- This may encode an intentional helper/caller convention. No compiled C++ differential, live database or full filter/UI defect is claimed. Native wasNull thread scheduling and service reconfiguration remain unqualified.


### CALC-539 — PropertyValueSet does not retry converter creation after a thrown first attempt

- Source: `ucbhelper/source/provider/propertyvalueset.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER473.
- getTypeConverter sets m_bTriedToGetTypeConverter before calling Converter.create. When real service creation throws, the flag remains true and the converter reference remains empty. A later incompatible read returns its default instead of retrying or repeating that creation exception. Preserve this one-shot ordering. A genuine ComponentContext/ServiceManager with an empty registry reproduces first-call DeploymentException followed by getInt returning zero; no injected converter or private flag mutation is used.
- This may encode an intentional helper/caller convention. No compiled C++ differential, live database or full filter/UI defect is claimed. Native wasNull thread scheduling and service reconfiguration remain unqualified.


### CALC-540 — Converter numeric failures report the source type as DestinationTypeClass

- Source: `stoc/source/typeconv/convert.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER474.
- The toHyper and toDouble helpers initialize aDestinationClass from rAny.getValueTypeClass and use it in CannotConvertException. Converting LONG128 to BYTE therefore reports LONG rather than BYTE; genuine converter tests preserve that field and OUT_OF_RANGE reason. This may be an intentional helper convention; no compiled C++ differential or full filter defect is claimed.


### CALC-541 — Converter integer strings accept decimal prefixes but inspect x anywhere first

- Source: `stoc/source/typeconv/convert.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER475.
- getNumericValue accepts a nonzero decimal prefix without checking the parsed end. getHyperValue first searches the entire trimmed string for x/X and rejects a non-hex occurrence before using that decimal path. Genuine converter tests therefore retain 12tail as twelve but reject 12suffix. Empty, whitespace-only, plus-only and empty-hex strings also retain the original zero outcomes. No stricter full-string numeric validation is added; no compiled differential or full filter defect is claimed.


### CALC-542 — Converter sequence conversion skips danger-reference releases on an element exception

- Source: `stoc/source/typeconv/convert.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER476.
- convertTo obtains acquired source/destination element descriptions with TYPELIB_DANGER_GET, recursively converts elements, and releases both only after the loop. A thrown element conversion bypasses both releases. Preserve the source control flow rather than placing these two manual releases in a finally guard. The ordinary TypeDescription and Any/sequence locals still unwind normally. This finding is source-derived; no compiled allocator/leak witness or full service/filter defect is claimed.


### CALC-543 — First failed numeric row read can report wasNull=false before the Object cache exists

- Source: `ucbhelper/source/provider/propertyvalueset.cxx`, `getValue` and `getObjectImpl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER477.
- getValue first sets m_bWasNull=true, but calls getObjectImpl when a natively appended string has no Object cache yet. getObjectImpl sets the flag to false. If the genuine converter then throws CannotConvertException, getValue swallows it without restoring the flag. Thus appendString followed by an invalid numeric read returns zero/false on the first call and zero/true on the second call. Tests and both real Chromium realms reproduce this through the production context/manager/converter, with no private mutation. Preserve the source cache and flag order; no compiled C++ differential or full filter defect is claimed.


### CALC-544 — XPath unregisterNS dereferences an unchecked map lookup

- Source: `unoxml/source/xpath/xpathapi.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER478.
- CXPathAPI::unregisterNS dereferences m_nsmap.find(prefix) before comparing the URI. An absent prefix therefore has no defined C++ result. Preserve the lookup-before-comparison contract; do not add a silently successful no-op. The local binding qualifies only existing-prefix calls; no native undefined-behavior outcome is claimed.


### CALC-545 — XPath namespace collection passes nullable namespace prefixes to strlen

- Source: `unoxml/source/xpath/xpathapi.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER479.
- lcl_collectNamespaces calls strlen on both href and prefix without checking for NULL. A default namespace can have a NULL prefix. Preserve the declared nonnull source precondition rather than substituting an empty prefix or URI. The browser boundary reports an explicit host precondition failure for those undefined native inputs; it does not claim native crash parity. Original named-prefix QA remains unchanged.


### CALC-546 — XPath evaluation resets a global libxml error callback instead of restoring its previous value

- Source: `unoxml/source/xpath/xpathapi.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER480.
- CXPathAPI::eval installs xmlSetGenericErrorFunc globally and resets it to NULL after xmlXPathEval, while structured errors are context-local. A previously installed generic callback is not restored; a thrown extension callback before evaluation can also bypass the reset. Preserve the source reset placement and global side effect. This is source-derived; native concurrent callback scheduling and cross-thread interference are unqualified.


### CALC-547 — Removing a dynamic property retains its old backing value until helper destruction

- Source: `comphelper/source/property/propertycontainerhelper.cxx` (`revokeProperty`) and `comphelper/source/property/propertybag.cxx` (`removeProperty`), pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER481.
- Revocation erases the description but does not erase or clear its slot in m_aHoldProperties. PropertyBag then erases the default, while the old held Any remains owned until helper destruction. A genuine ActiveDataSink interface value and weak reference reproduce that retained lifetime through the public bag methods. This may preserve stable vector indices intentionally, but repeated removals can retain otherwise unused values. Preserve the original retention and index layout; do not compact or clear the old slot. No compiled native leak/allocator or complete metadata/service defect is claimed.


### CALC-548 — Hybrid property lookup handles repeated names differently as its heuristic changes

- Source: `cppuhelper/source/propshlp.cxx`, `OPropertyArrayHelper::fillHandles`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER482.
- The linear branch leaves pCur at a match, whereas the binary branch advances it to pMid+1. A second equal name can therefore match again in the linear branch but miss in the binary branch. With 64 unique sorted descriptors, two requests for p016 give one hit; 64 repeated requests give 58 hits before the changing request-count heuristic advances past the match. Preserve both cursor updates and the original heuristic. This is a source-backed low-level observation; XMultiPropertySet::setPropertyValues explicitly requires unique sorted names, so duplicate setter input does not establish a defect in that UNO contract. Other higher-level duplicate-name legality, a compiled native differential and a complete filter defect remain unqualified.


### CALC-549 — Published listener container accepts null but can report an inconsistent count or dereference it during collapse

- Source: `include/cppuhelper/interfacecontainer.h` and `cppuhelper/source/interfacecontainer.cxx`, `addInterface`/`removeInterface`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER483.
- The published declaration explicitly permits null. Adding null to an empty singleton stores null and returns1, while getLength/getElements report zero. If a vector later shrinks to one remaining null reference, removeInterface unconditionally calls p->acquire before collapsing it into singleton storage, an undefined native dereference. Preserve the union transitions and return values. Ordinary null insertion is tested through actual public calls; the undefined collapse is represented by an explicit host precondition failure, without inventing a native crash result or a successful no-op. Complete property-service/filter impact and compiled native differential are unqualified.


### CALC-550 — Single-value property notifications carry the requested type while batch/dependent notifications carry the normalized type

- Source: `cppuhelper/source/propshlp.cxx, setFastPropertyValue/setFastPropertyValues/setDependentFastPropertyValue`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER484.
- The single setter stores aConvertedVal but fires veto/bound events using rValue. Batch and dependent paths use converted values. A real long property set from short therefore stores long but notifies short; source TODO already questions this difference. Preserve all three paths. Native tests and both real browser realms reproduce the type difference without replacement values; no complete filter defect or compiled differential is claimed.


### CALC-551 — Ordinary and dependent property setters wrap unexpected UNO exceptions with different type preservation

- Source: `cppuhelper/source/propshlp.cxx, setFastPropertyValue and setDependentFastPropertyValue`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER485.
- The ordinary catch serializes the statically typed Exception base into WrappedTargetException.TargetException, while the dependent catch uses getCaughtException and retains dynamic members. Preserve field assignment order, source allowed-exception filters, and this truncation difference. Tests verify the ordinary base type and a dependent actual CommandFailedException with Reason88 and nonempty real Context. It may be legacy design; do not normalize both paths into a common exception policy.


### CALC-552 — Disposed-state checks in property setters are diagnostics rather than guards

- Source: `cppuhelper/source/propshlp.cxx, setFastPropertyValue and setFastPropertyValues`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER486.
- These setters only diagnose bDisposed/bInDispose and continue their value/conversion/event logic. Listener registration/removal returns early for those flags. Preserve the difference; the concrete owner may be responsible for guarding external calls. The source-owned broadcaster flag and actual bag values qualify this helper behavior; no complete disposed service lifecycle or UI acceptance is claimed.


### CALC-553 — Bulk property-state lookup stops at a missing name and returns remaining DIRECT defaults instead of the declared exception

- Source: `comphelper/source/property/propstate.cxx, getPropertyStates; udkapi/com/sun/star/beans/XPropertyState.idl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER487.
- The forward-only find loop breaks at the first missing property without throwing. Remaining elements keep the native enum default0 DIRECT_VALUE, including later existing properties whose true state may be DEFAULT_VALUE. The IDL declares UnknownPropertyException for a missing property. Preserve the source loop, output cursor and zero initialization: actual A/B/C requests with A/C default-valued return1/0/0; both real browser realms also return1/0 for A/missing. No fallback state repair or new exception is added; native shared-memory scheduling and compiled differential remain unqualified.


### CALC-554 — Repeated PropertyBag initialization unions types and cannot revoke empty-name permission

- Source: `comphelper/source/property/opropertybag.cxx`, `OPropertyBag::initialize`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER488.
- Both initialization forms insert into the existing allowed-type set without clearing it. Empty-name permission is assigned only when true, so a later explicit false does not revoke it. Missing named AutomaticAddition preserves its previous value; the positional form always assigns it after successful extraction. Preserve these source transitions. Actual registered-service tests repeat named, empty and positional initialization, prove long/string type union and sticky empty names, and verify explicit positional false disables automatic addition. This may assume initialization occurs once; no complete metadata/filter defect or compiled native differential is claimed.


### CALC-555 — Classic DOM SAX omits CDATA and processing instructions for a basic document handler

- Source: `unoxml/source/dom/cdatasection.cxx`, `CCDATASection::saxify`; `processinginstruction.cxx`, `CProcessingInstruction::saxify`; `offapi/com/sun/star/xml/sax/XDocumentHandler.idl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER489.
- Both implementations put every callback behind a successful XExtendedDocumentHandler query. CDATA therefore emits no characters for a basic handler, and PI is omitted even though processingInstruction belongs to the basic interface. Preserve those gates and callback ordering rather than adding a fallback characters/PI call. Actual native document tests compare basic and extended handlers and verify raw CDATA, comments, PI and text ordering. This may be a legacy serialization assumption; full metadata/filter impact and a compiled native differential are unqualified.


### CALC-556 — DateTime formatting ignores nanoseconds when deciding whether to emit time

- Source: `sax/source/tools/converter.cxx, lcl_convertDateTime`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER490.
- The time-suffix predicate checks Hours, Minutes, Seconds and the explicit force flag, but omits NanoSeconds. A real DateTime with date2024-01-02, zero H/M/S, NanoSeconds9 and IsUTC true formats as2024-01-02Z with the default flag; forcing time emits2024-01-02T00:00:00.000000009Z. Preserve this predicate. Sfx dateTimeToText forces time and therefore avoids this particular omission. Native-value tests record both formatter choices; full format/UI impact and compiled native differential are unqualified.


### CALC-557 — Editing-duration conversion ignores a parsed negative sign and fractions

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx, textToDuration(OUString const&)`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER491.
- The scalar overload approximates years365/months30 and sums Days/Hours/Minutes/Seconds without reading Duration.Negative or NanoSeconds. A real typed parse retains Negative=true for -P1D, while the editing-duration helper returns positive86400. Preserve the sign/fraction omission and zero-on-invalid result; do not normalize or reject negative XML in this helper. Signed32 arithmetic overflow is not certified. The XML contract may constrain callers; no complete document/UI defect or compiled native differential is claimed.


### CALC-558 — String property compatibility uses descriptor index before transient and unsupported entries are skipped

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx, propsToStrings`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER492.
- The legacy string value-type omission checks4<=i where i indexes all descriptors. Transient entries and unsupported values advance that index despite producing no output row. A real registered PropertyBag with a transient descriptor, unsupported sequence and three strings emits the third string with meta:value-type=string while the first two omit it. Preserve descriptor ordering, skipped entries and this exact predicate; do not replace i with an emitted-string/property count. This may reflect a legacy slot assumption rather than a defect; no full old-OOo interoperability claim is made.


### CALC-559 — Duration parsing can wrap unsigned16 fields and accept signed64 reader overflow as zero

- Source: `sax/source/tools/converter.cxx, readUnsignedNumber/convertDurationHelper; sal/rtl/strtmpl.hxx, toInt`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER493.
- The reader rejects parsed signed64 values >=INT32_MAX, but the shared RTL signed64 parser itself returns zero on overflow. P9223372036854775808Y therefore passes the local source algorithm as zero years. The duration helper also accepts P65536Y and explicitly casts its component to unsigned16, producing zero. Preserve the original shared reader, bounds and casts instead of adding a clamp or a new numeric parser. Actual generated Duration/RTL tests reproduce both witnesses; native allocation/undefined excessive helper instantiations and a compiled binary differential remain unqualified.


### CALC-560 — UTC calendar rollover can produce year zero that strict parsing rejects

- Source: `sax/source/tools/converter.cxx`, `lcl_ConvertToUTC/lcl_parseDate`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER495.
- UTC adjustment increments/decrements the signed year directly without skipping zero. Parsing -0001-12-31T23:00:00-02:00 yields year0/month1/day1/hour1. Forced DateTime formatting produces 0000-01-01T01:00:00Z, which the strict parser rejects. Preserve the source arithmetic and parser guard rather than using a host calendar to repair them. Actual generated values and public converter tests record this boundary; XMLSchema version assumptions, full document/UI impact and compiled native differential remain unqualified.

### CALC561 — Metadata text access reads only the first direct text node

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx`, `getNodeText`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER496.
- The function walks immediate children and returns the first TEXT_NODE. It ignores CDATA and text inside elements, and does not concatenate text separated by comments or other nodes. Consequently a metadata element containing CDATA followed by two separate text nodes yields only the first ordinary text fragment. Preserve this source selection rather than using DOM textContent. Native DOM tests exercise alternate prefixes, nested elements, CDATA and separated text; no compiled native differential or full format-impact claim is made.

### CALC562 — Metadata float ingestion accepts nonnumeric text as zero

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx`, `init` float branch; `sax/source/tools/converter.cxx`, `Converter::convertDouble`; shared with WRITER497 and existing CALC-170, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`.
- The float branch checks only the SAX converter's status result. The source-tested RTL no-digit result is zero with status Ok, so `bad` is accepted as a double property with value zero; overflow such as `1e9999` is skipped. The metadata caller does not inspect the unconsumed suffix. Preserve the original caller check. Actual native DOM-to-PropertyBag tests retain this behavior alongside invalid boolean/date/duration rejection; compiled C++ differential and full document-service acceptance remain pending.

### CALC563 — Empty custom entity replacement can prevent conversion progress

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SaxWriterHelper`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER498.
- setCustomEntityNames accepts empty replacement strings. findXMLReplacement then returns the zero-length prefix, and convertToXML adds replacement.length-1 to the loop index before continuing; the loop increment leaves the cursor unchanged. Keep this source algorithm without an invented nonempty-value policy. The nontermination is documented by source analysis only; no hanging/OOM workload is run.

### CALC564 — Exact-full custom entity output skips the common cache flush

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SaxWriterHelper`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER499.
- The custom-entity branch executes continue after copying the replacement name. It bypasses the common rPos==1024 writeSequence and surrogate reset. A replacement ending exactly at the cache boundary can leave rPos==1024 for a subsequent pointer write, unlike ordinary characters and escapes. Preserve the branch and deferred position; native out-of-bounds/allocator behavior is unqualified and is not repaired or positively certified by JS logical storage.

### CALC565 — XML byte estimation counts characters that conversion rejects

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SaxWriterHelper`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER500.
- calcXMLByteLength routes invalid XML control characters and U+FFFE/U+FFFF through the non-ASCII sizing branch and counts two or three bytes, whereas convertToXML drops them and returns false. Surrogate failure statuses also differ from size estimates. Preserve the separate original algorithms rather than unifying them under one host encoder; actual helper tests retain five estimated bytes for NUL+U+FFFE and no emitted bytes.

### CALC566 — Raw comment and CDATA content delimiters are not validated

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SaxWriterHelper`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER501.
- The helper writes comment and CDATA marker/content strings directly, applying only UTF16/XML-character validation. It does not reject -- or a trailing minus in comments, nor split ]]> inside CDATA; processingInstruction similarly does not reject ?> in its data. Preserve these source emission routines rather than adding a different XML well-formedness policy. Normal safe marker ordering is executed in tests; full Writer service/DOM serialization QA and compiled native differential are still pending.

### CALC567 — Writer stream replacement retains pending line-break flags

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SAXWriter`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER502.
- setOutputStream replaces the helper and resets document-start, level and CDATA state for a different stream, but does not reset either force/allow-line-break flag. A pending allowLineBreak therefore survives a new output and startDocument; a second allowLineBreak throws until another source event consumes it. Preserve the exact source reset set. Tests use two genuine output streams and public calls without private state mutation.

### CALC568 — Empty-element completion leaves the optional line-break request pending

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SAXWriter`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER503.
- endElement handles FinishEmptyElement by clearing only m_bForceLineBreak. It skips getIndentPrefixLength, so m_bAllowLineBreak stays true after an empty child closes and another allowLineBreak throws. Preserve this source branch and ordering. Tests continue with actual characters and complete a valid native document.

### CALC569 — Writer endDocument keeps the document-started flag set

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SAXWriter`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER504.
- endDocument writes and closes output without resetting m_bDocStarted. Assigning the same stream afterwards enters the flush-only branch of setOutputStream rather than resetting state; startDocument still rejects the call. A distinct stream takes the reset branch and can start a new document. Preserve these source transitions and actual stream identity; native output/allocator reuse after final Sequence shrink remains unqualified.

### CALC570 — Writer unknown skips every raw string beginning with the XML declaration prefix

- Source: `sax/source/expatwrap/saxwriter.cxx`, `SAXWriter`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER505.
- unknown returns immediately for startsWith("<?xml"), including <?xml-stylesheet ...?>, and does not consume pending indentation flags. Preserve this prefix check instead of parsing a declaration token or re-emitting the stylesheet PI. Actual registered Writer tests observe both omitted bytes and the retained pending optional-break request; normal processingInstruction remains separately available.

### CALC571 — OFOP relationships writer can emit an entry rejected by its reader

- Source: `comphelper/source/xml/ofopxmlhelper.cxx`, `WriteRelationsInfoSequence` and `OFOPXMLHelper_Impl::startElement`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER506.
- The writer validates only attribute names and accepts a missing or empty Id. The reader requires a nonempty Id and throws SAXException otherwise. Preserve this asymmetry, original validation timing after root callbacks and partial-output behavior; do not invent required-field validation in the writer. The output-only null-stream guard and illegal-name exception retain their original native types and fields.

### CALC572 — Duplicate hierarchical URL descriptors return a partial metadata bag

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx`, `SfxDocumentMetaData::getURLProperties`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER507.
- Each HierarchicalDocumentName immediately adds StreamRelPath to the real PropertyBag. A duplicate raises PropertyExistException inside the catch covering the full descriptor loop and later BaseURI/StreamName additions. The exception is ignored and the partially populated property set is returned; even StreamName can be absent. Preserve source catch scope, first inserted value and failure timing. Genuine native-sequence/property-bag tests observe this without a replacement provider or synthetic exception.

### CALC573 — Initialized metadata can retain the user bag modified flag

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER508.
- init clears m_isModified but populated user properties were added to the real PropertyBag, whose modified flag remains true. isModified combines both flags. Preserve this source state: actual TEST.odt initialization reports modified until setModified(false) clears the bag too. Native compiled differential, storage integration and full source QA remain unqualified.

### CALC574 — Compatibility clone discards the additional manager category and company values

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER509.
- CompatWriterDocPropsImpl setters only update their own strings without changing metadata modified state. createMe constructs a fresh compatibility owner, while inherited createClone copies DOM only. Preserve the resulting empty extra strings in the clone, while standard metadata and interface identity remain intact. The actual ported source subclass test observes this; no corrective copy is inserted. Native compiled differential, storage integration and full source QA remain unqualified.

### CALC575 — Malformed URI exception assignment returns an owned value

- Source: `include/rtl/malformeduriexception.hxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER512.
- Unlike the usual reference-returning assignment contract, operator= returns MalformedUriException by value after assigning m_aMessage. Preserve the additional copied exception and its independent lifetime, including self-assignment. The port uses the actual OUString field owner and explicit copy/destruction; source-contract tests do not claim an independent compiled native differential.

### CALC576 — Strict URI UTF8 encoding accepts a non-scalar surrogate that strict decoding rejects

- Source: `sal/rtl/uri.cxx`, writeEscapeChar and readUcs4, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER513.
- The UTF8 encoder checks only isUnicodeCodePoint and manually emits three octets for a lone UTF16 surrogate even with UriEncodeStrict. The decoder checks isUnicodeScalarValue and UriDecodeStrict returns empty for those same bytes. Preserve this asymmetry instead of inserting a host Unicode replacement or scalar check. Actual native-owner tests retain U+D800 -> %ED%A0%80 -> empty; original surrogate QA remains unchanged. Physical ABI and compiled native differential remain unqualified.

### CALC577 — Script URL admission skips a malformed name delimiter without checking for a question mark

- Source: `stoc/source/uriproc/UriSchemeParser_vndDOTsunDOTstarDOTscript.cxx`, parsePart and parseSchemeSpecificPart, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER514.
- parsePart can return a nonempty name prefix while leaving its index on a malformed percent escape. parseSchemeSpecificPart then increments the index as though it had stopped at ? and validates parameters without checking that delimiter. Preserve admission of abc%key=value, decoded name abc and first parameter key=value; do not add stricter URI validation. Actual registered parser tests exercise this source behavior. Independent native compiled differential and physical mutex/ABI behavior remain unqualified.

### CALC578 — Fast serializer constructor failure bypasses the raw double-buffer destructor

- Source: `sax/source/tools/fastserializer.cxx`, FastSaxSerializer constructor/destructor, and `sax/source/tools/fastserializer.hxx`, mpDoubleStr, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER515.
- The constructor allocates mpDoubleStr before obtaining FastTokenHandler through the process component context. If context/service construction throws, C++ destroys constructed members but does not call the class destructor body containing rtl_string_release(mpDoubleStr). Preserve this ordering and the missing raw-buffer release rather than silently adding a new RAII owner or constructor cleanup. The port explicitly unwinds actual reference/cache members and keeps the source raw-buffer behavior. Source analysis only: no synthetic throwing service, private-state leak counter or independent compiled native allocation claim is used.

### CALC579 — Terminated RTL boolean conversion accepts trailing characters beyond its documented values

- Source: `include/rtl/string.h`, rtl_str_toBoolean documentation; `sal/rtl/strtmpl.hxx`, rtl::str::toBoolean; `include/sax/fastattribs.hxx`, FastAttributeIter::toBoolean, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER516.
- The header documents true for the strings 1 or true in any ASCII case, otherwise false. The implementation tests only the leading 1 or four true units, with no terminating-NUL check, so 1false and trueish also return true. The native SAX iterator directly uses that function, unlike a full lexical boolean check. Preserve the prefix behavior and lack of whitespace trimming; do not tighten validation in the port. Actual byte/Unicode template and iterator cases observe the ported behavior. Independent compiled native differential, physical pointer/ABI and complete document-format acceptance remain unqualified.

### CALC580 — Legacy namespace handler always returns an empty URI

- Source: `sax/source/fastparser/legacyfastparser.cxx`, NamespaceHandler::registerNamespace/getNamespaceURI; `offapi/com/sun/star/xml/sax/XFastNamespaceHandler.idl`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER517.
- The IDL describes retrieval of a namespace prefix URI, but this concrete legacy notification handler ignores its argument and always returns an empty OUString, even immediately after a matching declaration is queued. Preserve the empty result and separate declaration queue; do not implement an invented scope resolver. Actual ported owner tests observe it. This does not describe FastSaxParserImpl's separate namespace resolver, and no ordinary application failure or independent compiled native differential is claimed.

### CALC581 — Legacy tokenized QName conversion passes unshifted high bits to the token handler

- Source: `sax/source/fastparser/legacyfastparser.cxx`, CallbackDocumentHandler::getNamespacePrefixFromToken/startFastElement/endFastElement, and `oox/source/core/fasttokenhandler.cxx`, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER518.
- The adapter requests getUTF8Identifier(nToken & 0xffff0000), without shifting. With the actual oox handler and a combined lexical namespace/local token, the masked value exceeds the local-token table, returns empty and drops the prefix for element/attribute names. Preserve the exact mask and native empty result; no shift or replacement token provider is inserted. Actual ported Entity/adapter/registered Writer/token services observe this direct tokenized-contract case. The ordinary LegacyFastParser namespace registration profile is not established to reach this path; full parser/application failure and independent compiled native differential remain unqualified.

### CALC582 — FastParser namespace registration accepts the documented excluded boundary

- Source: `offapi/com/sun/star/xml/sax/XFastParser.idl`, registerNamespace parameter documentation, and `sax/source/fastparser/fastparser.cxx`, FastSaxParserImpl::registerNamespace, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER519.
- The IDL says NamespaceToken must be greater than FastToken::NAMESPACE, while the implementation rejects only values less than that constant and therefore accepts equality. Preserve the exact `<` comparison, including acceptance of the first generated namespace identity; do not add a greater-than or token-alignment requirement. Actual ported-owner tests cover equality, the immediately lower value and duplicate native Unicode keys. This is a documentation/implementation boundary discrepancy, not proof of document corruption or an independent compiled native differential.

### CALC583 — FastParser XForms normalization does not enforce its commented year grammar

- Source: `sax/source/fastparser/fastparser.cxx`, NormalizeW3URI, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER520.
- The comment describes a numeric year component, but the code checks only the W3 prefix and `/xforms` suffix. It rewrites `http://www.w3.org/not-a-year/xforms`, nested path components and even `http://www.w3.org/xforms`, where the prefix's final slash overlaps the suffix's first slash. Preserve these exact matches and the canonical 2002 URI rather than adding year/path validation. Actual native RTL-value tests observe the ported source behavior. This is a source-comment/implementation discrepancy; no independent compiled native differential or application corruption is claimed.

### CALC584 — FastParser decodes native diagnostic names as ASCII_US

- Source: `sax/source/fastparser/fastparser.cxx`, lclGetErrorMessage, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER521.
- The original helper explicitly constructs OUString from libxml2's message bytes with RTL_TEXTENCODING_ASCII_US. A genuine pinned libxml2 mismatched-tag diagnostic for a non-ASCII XML name contains that name in UTF8, but the source helper's conversion cannot preserve it. Keep the original ASCII decoder; source identifiers independently remain native Unicode. Actual C/RTL owner tests observe the raw UTF8 name and its loss in the converted message. This concerns diagnostics, not proof of document-content corruption or an independent compiled original C++ differential.

### CALC585 — An unknown prefixed element can replace the inherited default namespace

- Source: `sax/source/fastparser/fastparser.cxx`, callbackStartElement and NameWithToken/maNamespaceStack, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER522.
- The unknown-element fallback replaces sNamespace/nNamespaceToken with the prefixed element's URI/token, then pushes those values as the context inherited by unprefixed descendants. A prefixed element with an unknown local token can therefore cause an unprefixed child in a different declared default namespace to receive the prefixed namespace's known token. Preserve the source assignments/stack and resulting token; do not substitute libxml2's child URI or a corrected separate default context. Actual C callbacks, ported producers and the genuine OOX token handler reproduce this with an unknown Word-prefixed parent, default `urn:default` and an unprefixed `p` child classified with the Word namespace token. Complete application corruption and independent compiled original C++ differential remain unqualified.

### CALC586 — Character-map lookup can throw outside the callback exception-saving region

- Source: `sax/source/fastparser/fastparser.cxx`, sendPendingCharacters and callbackStartElement/callbackEndElement/callbackProcessingInstruction; `udkapi/com/sun/star/container/XMap.idl`, get raises declarations, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER523.
- Entity's source comment requires callback exceptions to be saved until outside the C parser, but sendPendingCharacters calls XMap::get for underscore-prefixed text. The start callback flushes pending text before its try block, and end/PI callbacks have no surrounding save-exception catch. A declared map lookup exception can consequently leave that saving region and skip clearing pending bytes. Preserve these original catch/clear boundaries rather than adding a new catch or reset. Source analysis only: a genuine nonnull map component is not supplied in this slice, and no fabricated throwing map, reproduced native allocation leak or application failure is claimed.

### CALC587 — FastParser decimal entity callback skips the first decimal digit

- Source: `sax/source/fastparser/fastparser.cxx`, callbackGetEntity, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER524.
- Both hexadecimal and decimal branches call strtoul at name+2. For the decimal callback input `#65`, that parses `5`, not `65`; the newly allocated entity contains U+0005. Preserve the offset and genuine libc conversion, including partial parsing and zero fallback. Actual native libc/RTL/entity owner tests observe this direct callback contract. Normal XML numeric character references are handled by libxml2 itself, so this is not a claim that an ordinary `&#65;` document imports incorrectly or an independent compiled original C++ differential.

### CALC588 — FastParser accepts an empty input without creating an XML parser

- Source: `sax/source/fastparser/fastparser.cxx`, parse/parseStream, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER525.
- If the converter first returns zero, mpParser remains null and the loop does not ask libxml2 to validate a document/root. parseStream still calls the document handler's start/end methods and returns successfully. Preserve the empty-stream acceptance instead of inserting a host root check. Actual native input/source loop/registered Writer tests observe completion with only the XML declaration. Whether callers intentionally rely on this shortcut is not established; no complete document-filter/application success or independent compiled original C++ differential is claimed.

### CALC589 — Unicode custom entity names are looked up as ASCII rather than decoded UTF8

- Source: `sax/source/fastparser/fastparser.cxx`, setCustomEntityNames/ReplacementPair comparisons/callbackGetEntity, and `include/rtl/ustring.hxx`, compareToAscii, pinned baseline `9bc445578031fecf56086729d8e4940c77e14d65`; shared with WRITER526.
- Custom names are stored/sorted as Unicode strings, but lower_bound compares them to libxml2's UTF8 bytes with compareToAscii. A Greek `Ω` name supplied through the public string sequence is therefore not found for the same valid XML entity name, and parsing reports an undeclared entity. Preserve the mixed-width comparison rather than adding UTF8 decoding. Actual pinned C parser, real RTL comparison and native replacement-sequence tests observe this path. Independent compiled original C++ differential and complete application impact remain unqualified.


### CALC590 — LegacyFastParser ignores namespace Pair extraction failures

- Source: pinned `sax/source/fastparser/legacyfastparser.cxx`, SaxLegacyFastParser::initialize; shared with WRITER527.
- The registerNamespaces branch default-constructs one Pair<string,long> outside the loop, ignores each Any extraction result, then calls registerNamespace with its current fields. An incompatible first argument therefore reaches the token0 minimum check. An incompatible argument after a valid Pair repeats that preceding URI/token and triggers duplicate registration; earlier successful registrations remain installed. Preserve the unchecked extraction and mutation order. Actual native Any/Pair/public service tests observe both failures and retained registration, without private field patches or a replacement provider. Independent compiled original C++ differential and full application consequences remain unqualified.


### CALC591 — AttributeList fixed-width dates ignore UTC suffix and calendar validity

- Source: pinned `oox/source/helper/attributelist.cxx`, AttributeList::getDateTime; shared with WRITER528.
- The source accepts a 19-byte date or the same text with an uppercase Z suffix, but assigns only Year/Month/Day/Hours/Minutes/Seconds. IsUTC remains the generated DateTime default false even with Z. Its validity predicate checks only length and separators; out-of-range fields and partial/non-numeric components reach the original o3tl conversion and unsigned16 casts, followed by declared signed16 Year assignment. Preserve those checks/defaults/casts rather than adding ISO/calendar validation or setting UTC. Actual FastAttributeList/AttributeList/generated DateTime tests cover Z, malformed components, numeric prefixes, signed fields and copied defaults; real main/Worker owners cover the Z/default path. Independent compiled C++ differential and full document-model/UI consequences remain unqualified.


### CALC592 — ZipStorage opens existing substorages READ even for a writable parent

- Source: pinned `oox/source/helper/zipstorage.cxx`, ZipStorage::implOpenSubStorage and child constructor; shared with WRITER529.
- The existing-element branch always calls openStorageElement(name, READ), including when bCreateMissing is true and the parent is writable. The child wrapper nevertheless inherits isReadOnly() from its parent. READWRITE is used only after NoSuchElementException when creation is requested. Preserve the original open mode, exception distinction and inherited wrapper flag. This is a source-observed possible mismatch between wrapper mode and backend access; actual positive XStorage write behavior/document impact and independently compiled C++ differential remain unverified. No positive backend/provider was invented to assert a write failure.


### CALC593 — SwitchablePersistenceStream Sequence partial-read delegates to full read

- Source: pinned `package/source/xstor/switchpersistencestream.cxx`, Sequence and pointer readSomeBytes overloads; shared with WRITER530.
- The Sequence overload calls the retained input's readBytes rather than readSomeBytes. The pointer overload instead calls ByteReader::readSomeBytes, or XInputStream::readSomeBytes followed by memcpy. Preserve that overload distinction. It can matter for a source whose full read waits for a requested count while partial read returns currently available bytes. Actual memory-stream tests cover both consumed overloads but do not prove blocking behavior; a real such stream/backend and independently compiled original C++ differential remain unverified. No timed fake stream or fabricated count was used to assert the difference.


### CALC594 — TempFileFastService narrows seek offsets before validating the result

- Source: pinned `unotools/source/ucbhelper/tempfile.cxx`, TempFileFastService::seek; shared with WRITER531.
- The method accepts sal_Int64 but passes static_cast<sal_uInt32>(nLocation) to SvStream::Seek, then compares the returned position with the original signed64 request. For a nonnegative request beyond uint32, a successful lower-width seek can therefore move the cursor before the method rejects the original request with IllegalArgumentException. Preserve this cast/call/compare order when porting the service; do not replace it with a preflight range rejection or a direct64-bit seek. The actual Emscripten filesystem supports a seek beyond uint32 without file growth, but TempFileFastService/SvFileStream are not ported yet, so service-level mutation behavior, compiled original C++ differential and document impact remain unverified. No replacement temporary stream or fabricated service result was used as evidence.


### CALC595 — SvMemoryStream shrinking excludes the last allocated byte from logical data

- Source: pinned `tools/source/stream/stream.cxx`, SvMemoryStream::ReAllocateMemory/SetSize; shared with WRITER532.
- Shrinking a nonempty allocation sets nEndOfData to nNewSize-1 whenever the old logical end is at least the new size. If nPos equals nNewSize, the strict greater-than position guard does not reset it, leaving the backing cursor beyond logical end. GetData computes the remaining count as unsigned size_t subtraction; a subsequent read may reach an invalid native pointer domain. Preserve the shrink-minus-one, strict position comparison and unsigned arithmetic. Actual memory-owner tests observe the defined initialized-prefix result (resize3 yields logical size2); out-of-bounds reads/native undefined behavior and independently compiled C++ differential remain unqualified, without private state patches or fabricated read results.


### CALC596 — SvStream relative seek temporarily uses an absolute buffer-pointer offset

- Source: pinned `tools/source/stream/stream.cxx`, SvStream::SeekRel; shared with WRITER533.
- After deriving an absolute stream position, the method assigns m_pBufPos = m_pRWBuf.get() + nActualPos before calling Seek, which establishes the final buffer-relative pointer. An absolute position can exceed the current read/write buffer allocation even when the subsequent seek is valid. Preserve the assignment and call order; the port keeps the corresponding logical pointer displacement, including this transient step. Native physical out-of-range pointer arithmetic/compiler effects are unqualified. Negative underflow keeps the old position; the positive overflow guard uses a strict comparison. No invalid physical pointer or synthetic position provider was used to claim a native differential.


### CALC597: FD constructor assumes writeable before actual descriptor access is known

- Source: `sal/osl/unx/file.cxx`, `osl::detail::createFileHandleFromFD`, `FileHandle_Impl::writeFileAt`, `FileHandle_Impl::syncFile`.
- Observation: The constructor unconditionally sets `State::Writeable`. With a genuine readonly regular descriptor, a small buffered `osl_writeFile` can return success and advance the logical cursor; only later writeback reports `osl_File_E_BADF`. `osl_closeFile` still closes the descriptor after that failed writeback and returns the original failure. This may surprise a caller expecting the first write to reject readonly access.
- Fidelity: Preserve the explicit source assumption and original deferred-error/close behavior. Tests open an actual readonly descriptor in the linked Emscripten filesystem; no fake error source, private state mutation or descriptor permission emulation. Whether callers ever provide such descriptors upstream is not established.


### CALC598: ENXIO maps to generic IO despite a distinct NXIO enum

- Source: `sal/osl/unx/file_error_transl.cxx`, `oslTranslateFileError`, and `include/osl/file.h`, `oslFileError`.
- Observation: The `ENXIO` case returns `osl_File_E_IO`, although the public enum also defines `osl_File_E_NXIO`. Whether this is deliberate normalization is not established; the distinct native errno cannot round-trip through this switch.
- Fidelity: Preserve `ENXIO -> IO` exactly. The direct conversion test uses pinned Emscripten libc ENXIO value60, independently of any fake filesystem error or provider. No mapping to NXIO is introduced.


### CALC599: seekable output wrapper narrows the requested position to32bits

- Source: `unotools/source/streaming/streamwrap.cxx`, `OSeekableOutputStreamWrapper::seek`, compared with `OSeekableInputStreamWrapper::seek`.
- Observation: Output converts signed64 `_nLocation` to `sal_uInt32` before `SvStream::Seek`; input instead converts it to `sal_uInt64`. An output seek to `0x100000002` therefore seeks to2. Whether this historical difference is intended is not established.
- Fidelity: Preserve both casts; real memory streams verify output narrowing without a multi-gigabyte allocation or injected position. Native assertion/overflow/invalid-pointer domains are not simulated.


### CALC600: shared stream wrapper dereferences a cleared stream after input closure

- Source: `unotools/source/streaming/streamwrap.cxx`, `OInputStreamWrapper::closeInput` and `OStreamWrapper::writeBytes`, `flush`, `truncate`.
- Observation: Input close clears the shared `m_pSvStream`. Output methods and truncate subsequently dereference that pointer without `checkConnected`; previously acquired output facets retain the same component. Unlike input methods, these calls can therefore reach a native null-pointer domain.
- Fidelity: Preserve the original missing guards; do not add a replacement NotConnected exception or claim JS TypeError as a native differential test. Tests verify shared facet identity and input disconnection, and avoid executing the undefined native domain.


### CALC601: direct pipe copy does not advance the source pointer before storing a remaining suffix

- Source: `svl/source/misc/strmadpt.cxx`, `SvDataPipe_Impl::write`.
- Observation: After bypass-copying a prefix into the attached read buffer, the code reduces `nRemain` but does not advance `pBuffer`. If input exceeds the attached destination's remaining capacity, the page suffix starts with the original input prefix. Source input adapter requests normally constrain the count; broader direct pipe callers are not established.
- Fidelity: Preserve the missing advance. The actual pipe test attaches3bytes, writes `[1,2,3,4,5]`, reads `[1,2,3]` directly and then retained `[1,2]`. No fake pointer or private state mutation.

### CALC602: nonseekable forward seek reports requested position without checking actual skipped count

- Source: `svl/source/misc/strmadpt.cxx`, `SvInputStream::SeekPos`.
- Observation: The forward fallback calls `readBytes` but ignores its result and reports `nPos`. Seeking beyond physical EOF can therefore move logical position past the actual input position. It also narrows the displacement to signed32.
- Fidelity: Preserve the report/narrowing; a genuine input-only wrapper over5bytes reaches physical5 while adapter seek reports9. Do not add an EOF/count correction.

### CALC603: output flush suppresses IOException without setting a stream error

- Source: `svl/source/misc/strmadpt.cxx`, `SvOutputStream::FlushData`.
- Observation: Missing output sets INVALIDDEVICE, but a genuine underlying IOException is caught and discarded without setting an error. A caller can consequently observe successful SvStream state after an underlying flush failure.
- Fidelity: Preserve this source asymmetry. A real readonly memory stream/output wrapper produces the IOException; after resetting the adapter error, Flush leaves the adapter error unset. No injected failure or provider replacement.


### CALC604: memory ZIP UInt8/UInt16 methods return signed scalar types

- Source: `package/source/zipapi/MemoryByteGrabber.hxx`, `ReadUInt8` and `ReadUInt16`.
- Observation: Their declared return types are `sal_Int8` and `sal_Int16`, although local assembly uses unsigned values and names suggest unsigned reads. On the selected compiler profile high-bit values narrow to negative results; streaming ByteGrabber ReadUInt16 instead returns unsigned16. Whether callers depend on this historical mismatch is not established.
- Fidelity: Preserve declared return casts; actual native sequence reads of FF/FFFF return-1 while ByteGrabber retains unsigned behavior. No caller correction, fake numeric provider or exception shim.


### CALC605: ZIP output position assumes the supplied stream supports seekability

- Source: `package/source/zipapi/ByteChucker.cxx`, constructor and `GetPosition`, compared with ByteGrabber seek methods.
- Observation: Construction queries XSeekable without throwing, but GetPosition dereferences the possibly empty reference without a guard. ByteGrabber explicitly throws IOException when XSeekable is absent. Nonseekable output can therefore reach a native null-pointer domain if position is requested.
- Fidelity: Preserve the missing guard. Genuine seekable output is tested; no JS assertion is claimed as a native undefined-behavior differential, and no fallback position is invented.


### CALC606: OSL mutex destruction frees native storage even after pthread destroy reports failure

- Source: `sal/osl/unx/mutex.cxx`, `osl_destroyMutex`.
- Observation: A nonzero `pthread_mutex_destroy` result is logged, then the mutex allocation is freed unconditionally. On a platform that reports a busy/in-use mutex, this can release storage still associated with that mutex. Whether real callers reach the erroneous lifetime domain is not established.
- Fidelity: Preserve the destroy/free order. The pinned non-pthread Emscripten libc uses real no-op pthread stubs and does not reproduce a busy failure; no fake mutex state or error injector is introduced. Native threaded/busy-lifetime/diagnostic behavior remains unqualified. Original acquire_002 single-thread assertions are retained, including its unbalanced recursion before scope destruction.


### CALC607: ZIP directory disk check uses the other disk field for its sentinel exception

- Source: `package/source/zipapi/ZipFile.cxx`, `findCentralDirectory`.
- Observation: The directory-disk condition is `nEndDirDisk != 0 && nEndDisk != 0xFFFF`; its second comparison uses `nEndDisk`, not `nEndDirDisk`. This can accept a nonzero directory disk when the first disk is FFFF, or reject the directory field sentinel when the first disk is zero. Intent is not established.
- Fidelity: Retain the original field choice. The original directory reader now accepts an actual ZIP64 byte image with disk FFFF and directory disk 7 through genuine native UNO streams; the focused ZipFile test records this outcome. Native multi-disk/service acceptance is not claimed.

### CALC608: empty ZIP directory leaves an unallocated zero-length interval

- Source: `package/source/zipapi/ZipFile.cxx`, `readCEN`.
- Observation: `unallocated` starts with `[0,nCenPos]`. With zero entries and directory position zero, the loop does not remove `[0,0]`; the final nonempty-vector check rejects it as a hole. A conventional empty ZIP can therefore reach the hole rejection. No special empty interval exception appears in this body; intent is not established.
- Fidelity: Preserve the initial interval and final rejection. The actual ZipFile reader rejects the conventional 22-byte empty ZIP with the original hole diagnostic through genuine native UNO streams. No replacement empty-package result is introduced.


### CALC609: ZIP eager ByteReader constructor has no zero-progress exit

- Source: `package/source/zipapi/ZipFile.cxx`, anonymous `XBufferedStream`.
- Observation: The fast constructor sizes the vector from available(), then loops while remaining>0 and subtracts the actual read count. A real provider returning zero before that advertised remainder is exhausted leaves this loop without progress; no zero-read break appears here, unlike the Sequence fallback.
- Fidelity: Preserve the original loop. No artificial zero-read provider or fabricated hang test is used; genuine inputs return the advertised bytes. Threaded/misbehaving provider behavior remains unqualified.


### CALC610: ZIP buffered EOF leaves its output Sequence unchanged

- Source: `package/source/zipapi/ZipFile.cxx`, anonymous `XBufferedStream`.
- Observation: The initial hasBytes guard returns zero before rData.realloc. Existing output content/length therefore survives EOF, unlike other input owners that resize to zero. Whether callers always respect the returned count is not established.
- Fidelity: Preserve the early return. Actual buffered input/Sequence tests verify unchanged previous output and original no-op closeInput.


### CALC611: ZIP buffered skip can move past end or wrap unsigned position

- Source: `package/source/zipapi/ZipFile.cxx`, anonymous `XBufferedStream`.
- Observation: skipBytes adds its signed count to size_t mnPos without bounding or validating it, provided the stream initially has bytes. Over-end positions remain observable and subsequent skips at EOF do nothing. Negative counts follow unsigned target arithmetic.
- Fidelity: Preserve the source arithmetic. Actual input tests exercise over-end positions and the pinned wasm32 unsigned-wrap profile. Physical native pointer/iterator and other target-width behavior remain unqualified.


### CALC612: STORED getDataStream selects RAW and omits payload CRC

- Source: package/source/zipapi/ZipFile.cxx and XUnbufferedStream.cxx.
- Observation: ZipFile::getDataStream selects UNBUFF_STREAM_RAW for STORED. XUnbufferedStream final CRC block runs only for !mbRawStream || mbWrappedRaw, so a plain STORED entry bypasses it. Matching CEN/LOC CRC fields can therefore differ from real stored payload CRC and still be read by this path. Raw-byte extraction itself intentionally does not validate decompressed CRC; intent of the STORED data-path omission is not established.
- Fidelity: Preserve mode selection and guards. A complete actual ZIP with both headers carrying the same wrong CRC rejects in DEFLATED mode and reads in STORED mode through original getDataStream. No stricter validation is inserted.


### CALC613: Empty eager data stream does not reach CRC validation

- Source: package/source/zipapi/ZipFile.cxx and XUnbufferedStream.cxx.
- Observation: XBufferedStream only reads while advertised available()>0; XUnbufferedStream CRC work also sits inside the nonzero-request block. A zero-length DEFLATED entry with nonzero header CRC can therefore produce an empty data stream without a payload CRC check.
- Fidelity: Preserve zero-request/constructor guards. Actual ZIP construction/read verifies the outcome; no synthetic empty decode/CRC call or service success provider is added.


### CALC614: Declared-size output can be accepted without final DEFLATE completion

- Source: package/source/zipapi/ZipFile.cxx and XUnbufferedStream.cxx.
- Observation: XUnbufferedStream breaks immediately when a nonzero inflate result fills the request (or compressed physical end is reached), before checking finished/error. Final validation checks logical size and CRC but does not require inflater finished(). A real non-final stored DEFLATE block containing all advertised plaintext can omit its next/final block and still satisfy size/CRC.
- Fidelity: Preserve this order. An actual incomplete DEFLATE byte image is rejected by independent strict Node inflateRawSync but accepted by the native stream with exact plaintext/CRC; an overstated size returns the decoded prefix and the next read fails on the remaining byte. No fake inflater status or private field forcing.


### CALC615: ZIP compressed remainder narrows to signed32 before chunk selection

- Source: package/source/zipapi/XUnbufferedStream.cxx; include/comphelper/documentconstants.hxx; package/source/manifest/ManifestExport.cxx.
- Observation: XUnbufferedStream keeps archive positions/end as signed64 but casts mnZipEnd-mnZipCurrent to sal_Int32 before checking <=0 and choosing a read chunk. A remainder of80000000 hex becomes negative before any source read.
- Fidelity: Preserve the narrowing/order. A genuine input stream with a public declared compressed extent80000000 hex takes the original broken-stream branch before reading; this is not a physical multi-gigabyte file/ABI acceptance claim.


### CALC616: Report MIME constants named OASIS retain Sun XML literals

- Source: package/source/zipapi/XUnbufferedStream.cxx; include/comphelper/documentconstants.hxx; package/source/manifest/ManifestExport.cxx.
- Observation: include/comphelper/documentconstants.hxx defines MIMETYPE_OASIS_OPENDOCUMENT_REPORT and REPORT_CHART as application/vnd.sun.xml.report and application/vnd.sun.xml.report.chart. ManifestExport.cxx lists16 other OASIS MIME values and does not include these report constants in that branch. Macro names therefore do not reliably identify the MIME namespace.
- Fidelity: Preserve literals and source exporter decisions. The OASIS manifest regression enumerates actual application/vnd.oasis.opendocument. values and asserts all16, preserving its original intended scope as legacy Sun XML constants are added. The missing legacy exporter path remains a separate admitted gap; no kernel MIME/manifest behavior is repaired here.


### CALC617: ZIP64 header and descriptor thresholds differ at FFFFFFFF

- Source: package/source/zipapi/ZipOutputStream.cxx, getTruncated and writeDataDescriptor; ZipFile.cxx readLOC_Impl.
- Observation: getTruncated sets the ZIP64 header flag for sizes >=FFFFFFFF, while descriptor widths switch only for sizes >=100000000. At the reserved32-bit sentinel boundary, LOC can contain ZIP64 extra fields but the descriptor still uses32-bit sizes. The reader selects64-bit descriptor sizes when the LOC extra is ZIP64. Intent of the differing predicates is not established.
- Fidelity: Preserve both thresholds. Actual public metadata/byte-output calls verify the16/24-byte descriptor and32-byte extra-field images on either side; this is not physical multi-gigabyte payload/native ABI acceptance. No stricter producer or reader correction is added.

### CALC618: Package buffer growth uses logical end rather than write position

- Source: package/source/zippackage/ZipPackageBuffer.cxx, writeBytes; package/inc/ZipPackageBuffer.hxx, realloc.
- Observation: Capacity demand is computed as m_nEnd plus input length even when overwriting at an earlier cursor. A one-byte overwrite at position0 in a full32768-byte buffer doubles its allocation although logical data still fits. The public realloc method changes only the Sequence, without synchronizing capacity/end/cursor fields; shrinking below accessible data is therefore an unsafe native caller domain.
- Fidelity: Preserve these calculations and public method behavior. Tests observe actual Sequence capacity growth and safe public realloc calls without forcing private state or invoking out-of-bounds accesses. No alternative memory allocator or manual JS buffer lifetime is introduced.

### CALC619: Parented rename removes container membership before validating the new name

- Source: package/source/zippackage/ZipPackageEntry.cxx, setName; ZipPackageFolder.cxx, removeByName; ZipContentInfo destructor.
- Observation: setName removes the old key first. Erasing ZipContentInfo calls clearParent, so a failed new-name validation leaves the old name detached; even a successful rename cannot reach the final parent insertion after that erase. replaceByName similarly removes the old value before validating its replacement.
- Fidelity: Preserve this order without rollback. Actual folder/child tests verify detached failed/successful rename and failed replacement using real generated exceptions and native UNO objects.

### CALC620: Moved ZipContentInfo temporary retains its raw child pointer

- Source: package/source/zippackage/ZipPackageFolder.cxx, doInsertByName and defaulted ZipContentInfo move constructor/destructor; ZipPackageEntry.cxx, doSetParent.
- Observation: emplace receives a ZipContentInfo temporary. Its default move transfers the RTL reference but leaves bFolder and the raw folder/stream pointer intact; its destructor unconditionally clears that child's parent. doInsertByName(..., true) then restores the parent, but doSetParent inserting an absent key uses false and can finish with the key present and its child parent null. Duplicate-key emplace also destroys the temporary.
- Fidelity: Preserve temporary destruction before the optional setParent call. Actual two-folder transitions and direct insertion tests cover present/absent keys and removal mode. Native hash iteration/ABI and invalid native pointer domains remain unqualified; no new parent rollback or dangling-pointer behavior is promised.

### CALC621: Shared-stream read methods omit the mutex used by other operations

- Source: package/source/zippackage/wrapstreamforshare.cxx, readBytes and both readSomeBytes overloads.
- Observation: Reads seek the shared source then delegate without acquiring m_xMutex, while skip/available/close/seek/position/length use MutexGuard. Concurrent native read calls could interleave their seek/read pairs despite having separate logical cursors.
- Fidelity: Preserve guard placement. Actual synchronous interleaved readers are tested, but true native thread races are not simulated and no extra synchronization guarantee is claimed.

### CALC622: Shared-stream available reports the shared source cursor

- Source: package/source/zippackage/wrapstreamforshare.cxx, available.
- Observation: Unlike read and skip, available delegates without first seeking to m_nCurPos. The reported count can therefore reflect another wrapper's latest read/seek or an initial source EOF even though this wrapper starts at zero.
- Fidelity: Preserve this delegation. Actual two-wrapper tests verify source EOF and differing positions; ordinary reads still reposition before delegation.

### CALC623: Shared-stream construction asserts a ByteReader even for otherwise valid seekable inputs

- Source: package/source/zippackage/wrapstreamforshare.cxx constructor; ZipPackageStream.cxx GetOwnSeekStream/getInputStream; package/inc/ZipPackageBuffer.hxx.
- Observation: GetOwnSeekStream only ensures XSeekable, but WrapStreamForShare additionally asserts a ByteReader crosscast. ZipPackageBuffer is a real XInputStream/XOutputStream/XSeekable implementation without ByteReader. In a release build, Sequence reads can work while the raw-pointer overload would dereference the null crosscast.
- Fidelity: Preserve the original interfaces and crosscast; do not add ByteReader to ZipPackageBuffer or manufacture a fallback. Actual Sequence-only operation is tested as a release-profile domain. Native debug assertion and raw null-pointer access are unqualified, not executed or claimed safe.

### CALC624: Seekable-wrapper constructor exception retains a reference to the failing object

- Source: comphelper/source/streaming/seekableinput.cxx, OSeekableInputWrapper constructor.
- Observation: A null component context triggers IllegalArgumentException with *this as Context from inside the constructor. Native construction failure destroys members/base and releases allocation, while the exception may retain that interface reference. The exact native exception-unwind/self-reference lifetime requires independent SDK auditing; dereferencing a failed-constructor Context must not be treated as a supported object lifetime.
- Fidelity: Preserve the original validation/message/Context/ArgumentPosition1 and native member cleanup. This invalid native lifetime domain is unqualified and not exercised through dangling-pointer access or fake state. Normal seekable identity with an absent context, and lazy wrapping with a real context, are tested.

### CALC625: Invalid file handles collapse into the general stream error

- Source: include/comphelper/errcode.hxx, SVSTREAM_INVALID_HANDLE; tools/source/stream/strmunx.cxx, both GetSvError overloads.
- Observation: SVSTREAM_INVALID_HANDLE aliases ERRCODE_IO_GENERAL. EBADF and osl_File_E_BADF therefore lose their distinct handle classification and return the same packed value as an unknown error. The displayed diagnostic cannot distinguish these cases from this code alone.
- Fidelity: Preserve the macro alias and both tables. A real MEMFS invalid-descriptor failure and every source table vector retain the general code; no more specific diagnostic is invented.

### CALC626: File allowed-path matching is a literal prefix rather than a path-component boundary

- Source: sal/osl/unx/file.cxx, isForbidden.
- Observation: The source compares strncmp(resolvedPath, allowedPrefix, prefixLength) only. An allowed path prefix such as /tmp/allowed also matches a sibling /tmp/allowed-other; there is no following-slash/end check.
- Fidelity: Preserve this original comparison when the requested security-hook port is approved. This is source review only: local security implementation/execution is pending explicit approval, and no stronger boundary rule or claimed sandbox guarantee is added.

### CALC627: An empty read allowlist disables all file-path checks

- Source: sal/osl/unx/file.cxx, setAllowedPaths and isForbidden.
- Observation: isForbidden returns false immediately when allowedPathsRead is empty, before choosing read/write/execute lists. An execute-only configuration therefore does not enforce its execute list. The setter also treats every one-character token as a mode, so a literal root / token is not registered as a path and can leave the read list empty.
- Fidelity: Preserve the original default/parser/early-return behavior after explicit approval. No local security implementation or runtime proof is claimed at this checkpoint; the concrete proposal describes the exact upstream path and the existing realm-local MEMFS boundary.

### CALC628: Locale registration identifies records by XOR hash alone

- Source: sal/rtl/locale.cxx, rtl_locale_register and rtl_locale_equals.
- Observation: The table is keyed only by the XOR of Language, Country and Variant string hashes; a matching key returns the existing record without comparing fields. Swapping Country and Variant produces the same key, so a subsequent registration can return different fields than requested. Equality then reports true because the returned records have identical addresses.
- Fidelity: Preserve the original hash-only lookup and identity equality. Tests exercise a real collision through the public registration API. JS garbage collection owns ordinary objects; existing RTL string reference operations retain the source observable lifecycle contract, without introducing a manual JS allocator.

### CALC629: Emscripten's native ASCII codeset has no alias in the selected locale table

- Source: sal/osl/unx/nlsupport.cxx, compose_locale/osl_getTextEncodingFromLocale and Linux/Emscripten nl_language_list; sal/osl/unx/thread.cxx, getThreadTextEncodingForInitialization.
- Observation: The pinned Emscripten libc reports CODESET ASCII for C/POSIX, but the selected LibreOffice table contains no ASCII entry. The locale query therefore returns DONTKNOW and thread initialization applies the original ASCII fallback. A one-character C language is also rejected by compose_locale, leaving an empty native locale name: native newlocale then consults its environment again. With no locale environment variables, the RTL process locale is C while the SDK libc defaults to C.UTF-8, producing UTF8 instead.
- Fidelity: Preserve the selected table, two/three-character composition rule, empty native locale name and thread fallback. Tests use actual libc environment/locale calls for C and unset environment, without a replacement locale provider. Other platforms' tables are not substituted.

### CALC630: Path access fallback accepts an existing regular file as a parent

- Source: sal/osl/unx/file.cxx, isForbidden.
- Observation: If realpath fails for a path such as allowed/file/child, fallback resolves allowed/file and appends /child without checking that the resolved parent is a directory. The prefix decision may allow the path even though opening it fails.
- Fidelity: Preserve the predicate's decision and let actual native open report its error. A real regular-file fixture exercises this result; the initial test expectation of rejection was corrected to match the source.

### CALC631: Allowed-path setup can return before refreshing the abort flag

- Source: sal/osl/unx/file.cxx, setAllowedPaths.
- Observation: A missing parent or length failure returns immediately after lists have already been cleared or partially populated. The assignment from SAL_ABORT_ON_FORBIDDEN is below the loop, so that return retains the previous abort flag rather than the current environment value.
- Fidelity: Preserve partial list state and the original environment-publication order. Native abort is tested in an isolated real runtime; no caller resumes native operations after that test.

### CALC632: Missing relative names can form a pointer before the path buffer

- Source: sal/osl/unx/file.cxx, setAllowedPaths/isForbidden/getParentFolder.
- Observation: lastIndexOf('/') returns -1 for a missing relative basename. The fallback can then pass getStr()+n to strcat, forming a pointer before the string buffer. For a missing root-level path, getParentFolder's n<1 rule instead resolves dot rather than slash.
- Fidelity: Preserve the source slash index, parent rule and valid-path fallback. The full active Forbidden::forbidden logical assertions are ported, including relative/empty inputs. Native physical out-of-bounds reads/compiler effects remain unqualified; passing logical assertions is not evidence for that undefined native domain.

### CALC633: File URL converters retain the first caller's thread encoding

- Source: sal/osl/unx/file_url.cxx, UnicodeToTextConverter_Impl::getInstance and TextToUnicodeConverter_Impl::getInstance.
- Observation: Each function-static converter captures osl_getThreadTextEncoding only in its constructor. Later thread-encoding changes do not rebuild it. The two directions initialize independently and can therefore use different encodings, despite conversion routines looking like current-thread helpers.
- Fidelity: Preserve first-use capture, independent converter instances and source null contexts. Isolated real ASCII/UTF8 tests verify cached failure and opposite-direction initialization without injecting or resetting a converter. Native multi-thread first-initializer races and shutdown are unqualified.

### CALC634: OStringBuffer setLength does not initialize newly exposed bytes

- Source: include/rtl/strbuf.hxx, OStringBuffer::setLength.
- Observation: The documentation promises null characters when length increases, but the body only reserves capacity or writes the new terminator and then updates length. It does not initialize the newly exposed range; the reserve branch also leaves termination at the new logical end to existing storage contents.
- Fidelity: Preserve the exact mutation/reserve order. Tests fill reserved bytes before observing them; JS zero-initialized allocations are not claimed as equivalent to native uninitialized storage. No extra zero-fill or repaired source default is added.

### CALC635: Emscripten security context retains mobile identity and home fallback

- Source: sal/osl/unx/security.cxx, osl_getCurrentSecurity and osl_psz_getHomeDir.
- Observation: The Emscripten branch shares the iOS-simulator fallback and explicitly stores mobile, Mobile User and /var/mobile, with native effective UID/GID. Home lookup prefers a matching current user's nonempty HOME only when access(HOME,0) succeeds; otherwise it returns the stored directory without checking that it exists. The hardcoded fallback can therefore name an absent directory in a browser runtime.
- Fidelity: The approved selected-profile current-security and byte-home bodies now preserve these values and precedence in the actual WASM runtime. Tests exercise unset, empty and nonexistent HOME fallbacks and dynamic existing paths. Public URL conversion remains unfinished; no host user-directory access is added.


### CALC636: Empty-folder ZIP failures lose diagnostics and retain partial output

- Source: package/source/zippackage/ZipPackageFolder.cxx, saveContents, pinned baseline 9bc445578031fecf56086729d8e4940c77e14d65; shared with WRITER573.
- Observation: Empty-subfolder serialization catches ZipException and IOException and throws a default RuntimeException without preserving the original message or cause. A failed write may already have transferred its entry to ZipOutputStream and emitted a partial local header; no rollback is attempted.
- Fidelity: Preserve the original exception translation and mutation order. Tests use genuine invalid paths, a read-only stream and a bounded writable SvMemoryStream; the latter retains the first two ZIP signature bytes after failure. No synthetic output provider or injected error flag is used.


### CALC637: HOME existence check accepts a regular file

- Source: sal/osl/unx/security.cxx, osl_psz_getHomeDir, pinned baseline 9bc445578031fecf56086729d8e4940c77e14d65; shared with WRITER574.
- Observation: For the current UID, a nonempty HOME is accepted when access(path,0) succeeds. The code does not require a directory or an absolute path. A regular file can therefore be returned as the home directory.
- Fidelity: Preserve access-only admission. The native MEMFS test sets HOME to a real file and observes the exact unchanged path; no fabricated security record or access result is supplied. Public Unicode/URL home conversion remains unfinished.


### CALC638: Tilde expansion encodes escaped HOME characters again

- Source: sal/osl/unx/file_url.cxx, osl_getFileURLFromSystemPath, pinned baseline 9bc445578031fecf56086729d8e4940c77e14d65; shared with WRITER575.
- Observation: Tilde expansion obtains an already encoded home URL, removes file:// and substitutes the remaining text before calling rtl_uriEncode with IgnoreEscapes. Percent escapes from HOME are encoded again: a real HOME `/tmp/home é` produces `file:///tmp/home%2520%25C3%25A9/child/name` for `~//child///name`.
- Fidelity: Preserve the original calls, slash index adaptation and encoding order. A genuine MEMFS directory/native HOME test observes this result; no browser URL or alternative decoder is substituted.

### CALC639: Public home lookup ignores system-path conversion failure

- Source: sal/osl/unx/security.cxx, osl_getHomeDir; shared with WRITER576.
- Observation: The function returns the byte-home lookup status after converting to Unicode, ignoring osl_getFileURLFromSystemPath's status. An accessible relative filename `file:public-home` supplied as native HOME yields true while leaving the output `file:public-home`, which the path conversion rejected.
- Fidelity: Retain the original status and output order. The test creates the actual MEMFS file and uses the genuine current-security handle; authentication and host filesystem operations are not involved.


### CALC640: The FQDN helper can return the short native hostname

- Source: sal/osl/unx/socket.cxx, getFullQualifiedDomainName and lcl_getLocalHostname; shared findings WRITER577/WRITER578/WRITER579.
- Observation: The helper accepts the canonical name returned by getaddrinfo without requiring a dot. The pinned Emscripten runtime returns `emscripten` for both the regular and FQDN paths. The file URL authority check therefore admits that exact short hostname (ignoring ASCII case), while still rejecting a final dot.
- Fidelity: Preserve both actual libc lookup paths and independent static caches; do not invent a domain suffix or substitute browser location.hostname. Tests observe the real pinned SDK result. No socket connection or external DNS lookup is introduced.

### CALC641: Reverse URL home recognition checks only the second path character

- Source: sal/osl/unx/file_url.cxx, getSystemPathFromFileUrl, pinned baseline 9bc445578031fecf56086729d8e4940c77e14d65.
- Observation: Home recognition checks path[1] for tilde and the next separator, without requiring path[0] to be slash. Consequently the relative URL `a~/child` also resolves through HOME.
- Fidelity: Retain the exact source predicate, URL-tail indexing and guarded recursion. A genuine MEMFS HOME test covers the relative spelling and expected resolved path.

### CALC642: The legacy CJK file URL QA literal contains UTF8 byte values as UTF16 units

- Source: sal/qa/osl/file/osl_File_Const.h, aTmpName10/aSysPath5; osl_File.cxx getSystemPathFromFileURL_005.
- Observation: The u-prefixed literal spells the UTF8 bytes of 未命名 using separate hexadecimal escapes, producing U+00E6, U+009C and further byte-valued UTF16 units instead of those three CJK codepoints. The fixture therefore does not itself verify the CJK text described in its comment.
- Fidelity: Port the exact original UTF16 units and actual directory setup/cleanup. Separate Unicode tests cover real non-ASCII and supplementary scalars; the legacy vector is not silently corrected.


### CALC643: File URL open removes trailing separators before opening a regular file

- Source: sal/osl/unx/file_url.cxx FileURLToPath, file_path_helper.cxx osl_systemPathRemoveSeparator and file.cxx openFile; shared with WRITER580.
- Observation: FileURLToPath removes trailing path separators before native open. Thus a URL ending in `/file///` can successfully open an existing regular file instead of preserving the native trailing-separator ENOTDIR distinction.
- Fidelity: Preserve original separator removal, capacity-check order and native open delegation. An actual MEMFS regular-file create/write/close/reopen/read test uses the trailing-separator spelling and observes the same bytes.


### CALC644: Directory item identity compares inode without the device

- Source: sal/osl/unx/file_stat.cxx, osl_identicalDirectoryItem; shared with WRITER581.
- Observation: After pointer and path equality fast paths, the UNIX implementation compares only st_ino, omitting st_dev. Equal inode numbers on different filesystems could therefore be treated as identical.
- Fidelity: Preserve the inode-only predicate and original lstat ordering. Actual MEMFS alias/different-file identity is tested; no second filesystem, host mount or fabricated inode/device provider is introduced. The cross-filesystem collision is source review only.

### CALC645: Directory item identity does not resolve symlink targets as documented

- Source: include/osl/file.hxx DirectoryItem::isIdenticalTo and sal/osl/unx/file_stat.cxx osl_identicalDirectoryItem; shared with WRITER582.
- Observation: The public comment describes resolving links to the target. The selected UNIX body uses lstat, so a symlink and its regular-file target have different inode identities. Same-pointer/path fast paths can also report identity after the pathname has been removed.
- Fidelity: Preserve the body. Real MEMFS symlink/target, dot-path alias and deleted-path cases exercise these results without a replacement identity provider.

### CALC646: FileStatus scalar getters can return retained invalid values

- Source: include/osl/file.hxx FileStatus getters and sal/osl/unx/file_stat.cxx osl_getFileStatus; shared with WRITER583.
- Observation: Status queries reset uValidFields but do not reset all stored values. Scalar getters return the stored attributes/size/time without checking validity. Reusing a status for a directory after a three-byte regular file leaves getFileSize()==3 with an invalid FileSize bit, contrary to the getter comment promising zero otherwise.
- Fidelity: Preserve constructor zeroing, selective publication and scalar getters; string/type getters keep their original validity guards. The actual file-to-directory reuse and independent returned filename/time values are tested.

### CALC647: Legacy file time QA uses a one-sided time difference

- Source: sal/qa/osl/file/osl_File.cxx, t_compareTime and FileStatus access/modify time tests; shared with WRITER584.
- Observation: t_compareTime returns signed(end-start milliseconds)<delta without an absolute-value or lower-bound check. Arbitrarily old timestamps can satisfy the comparison; these assertions alone do not establish closeness to current time.
- Fidelity: Port the exact signed borrow/truncation and UNIX delta=2000 predicate for the original assertions. Additional native stat metadata tests do not turn these source QA results into a stronger clock certificate.

### CALC648: UNIX attribute QA root expectations conflict with selected Emscripten access semantics

- Source: sal/qa/osl/file/osl_File.cxx getAttributes_001/_002; sal/osl/unx/file_stat.cxx set_file_access_rights; sal/osl/unx/uunxapi.cxx osl::access; pinned SDK libsyscall.js __syscall_faccessat. Shared with WRITER585.
- Observation: The source QA removes ReadOnly from its expectation when actual geteuid()==0. In the pinned Emscripten runtime geteuid() is zero, but access(W_OK) follows MEMFS node permissions without a root bypass. Modes0444 and0111 consequently produce ReadOnly: actual4673 versus expected4672 and actual9361 versus expected9360. Both original POSIX assertions fail when run verbatim on this SDK.
- Fidelity: The pinned native QA retains its original root-dependent expectations. The ported fixtures assert all original mode flags apart from ReadOnly, and check ReadOnly separately against the selected MEMFS permissions with the real SDK UID. Kernel access calls and SDK behavior remain as before. No host identity or filesystem access is involved.


### CALC649: Cheap stat publication marks attributes valid before access-right flags are computed

- Source: sal/osl/unx/file_stat.cxx set_file_attributes/set_file_access_rights; shared with WRITER586.
- Observation: Every stat publishes hidden/mode attributes and marks Attributes valid, but ReadOnly and Executable are computed only when the requested mask includes Attributes. On the selected SDK, a real mode0444 file queried for Type alone has valid Attributes without ReadOnly; an explicit Attributes query supplies ReadOnly.
- Fidelity: Preserve the source mask-dependent work and validity publication. Both actual metadata queries are tested; no permission/root bypass or extra eager access check is introduced.


### CALC650: The basename helper can mutate its const/shared input allocation

- Source: sal/osl/unx/file_path_helper.cxx, osl_systemPathGetFileNameOrLastDirectoryPart; shared with WRITER587.
- Observation: The const rtl_String input is const-cast into a sharing OString, then passed to in-place separator removal without detaching. Calling the basename helper on `a///` changes the logical length/terminator observed by other owners of that same allocation.
- Fidelity: Preserve original reference sharing, trim mutation and basename computation. A real OString copy observes the same trimmed length in the critical helper tests; no new defensive copy is substituted.

### CALC651: Public file copy uses a predictable destructive backup name

- Source: sal/osl/unx/file_misc.cxx, oslDoCopy; shared with WRITER588.
- Observation: copying over an existing destination renames it to destination + `.osl-tmp`, without reserving a unique name. An existing regular backup-name file is replaced and later unlinked. A rename failure other than ENOENT is reported as fixed EXIST. Copying a file onto itself renames away its own source, fails opening it and restores it.
- Preservation: retain source naming, error mapping and rollback ordering. Real MEMFS tests cover the collision, rename failure and same-path rollback. No host filesystem is mounted.

### CALC652: Public copy depends on global errno after higher-level stream failures

- Source: sal/osl/unx/file_misc.cxx, oslDoCopyFile; readwrite_helper.cxx, safeWrite.
- Observation: source-open failure returns current errno rather than translating the OSL return value; incomplete reads/writes use current errno or ENOSPC, and source-close errors are ignored. Destination open omits O_TRUNC/O_EXCL. The write loop retries EINTR and asserts a positive count after any nonnegative write.
- Preservation: retain these contracts and publish only actual captured SDK syscall errno from the JS file owner. Real descriptor/error tests cover EBADF and the nontruncating raw open. SDK interruption, zero-progress native write, allocation failure and concurrent source-size changes remain unqualified; no injected error provider is used.

### CALC653: SvFileStream constructor stores a system path but internal locking expects a URL

- Source: tools/source/stream/strmunx.cxx, filename constructor, Open and lockFile; shared Writer/Calc prerequisite.
- Observation: The filename constructor converts a file URL to a system path, then Open stores that path unchanged. Internal lockFile passes GetFileName directly to DirectoryItem::get, whose URL conversion rejects the system path; failed lookup returns true without registering a lock. Public Open called with an actual file URL can reach the table.
- Preservation: Keep original conversion/lookup order. Real two-stream tests distinguish constructor path bypass from direct URL Open denial; no lock provider or fake item is installed.

### CALC654: Read-lock numeric zero bypasses the source internal share table

- Source: tools/source/stream/strmunx.cxx, SvFileStream::LockFile; selected SDK fcntl.h; shared Writer/Calc prerequisite.
- Observation: Original nLockMode starts at zero and uses F_RDLCK for readonly DENYALL/DENYWRITE. The pinned selected SDK defines F_RDLCK=0 and F_WRLCK=1, so if(!nLockMode) returns true before the table. A stream without share denial likewise bypasses existing table entries. Readonly DENYREAD instead reports LOCKING_VIOLATION.
- Preservation: Retain actual selected constants and source decisions, with real open/lock tests. No substituted nonzero read-lock flag.

### CALC655: Readonly retry retains create/truncate flags and original stream mode

- Source: tools/source/stream/strmunx.cxx, SvFileStream::Open; shared Writer/Calc prerequisite.
- Observation: On write-open failure only the OSL Write bit is removed; Create/Trunc remain. OSL Create still selects O_RDWR, so a readonly existing file can fail the retry when Create is present but open successfully when NOCREATE is supplied. The public stream mode keeps originally requested WRITE (and clears only TRUNC), even after actual readonly fallback.
- Preservation: Preserve exact flags/mode publication. Real permission tests exercise both outcomes without simulating syscall failures.

### CALC656: Unsigned file-stream error sentinel advances the base cursor

- Source: tools/source/stream/strmunx.cxx, GetData/PutData; tools/source/stream/stream.cxx, ReadBytes/WriteBytes; shared Writer/Calc prerequisite.
- Observation: GetData/PutData return size_t(-1) on OSL errors. The unbuffered base stream adds the returned unsigned count to m_nBufFilePos. In wasm32 a real OSL ssize_t request overflow therefore returns 4294967295 and advances Tell by that count despite the packed error; GetSvError has no specific OVERFLOW mapping.
- Preservation: Keep sentinel and base bookkeeping. Tests invoke actual OSL admission above SSIZE_MAX, before any buffer dereference, without huge allocation or fake errno.

### CALC657: ResetError comment promises seeking but implementation only clears flags

- Source: tools/source/stream/strmunx.cxx, SvFileStream::ResetError; shared Writer/Calc prerequisite.
- Observation: The source comment says set filepointer to beginning of file, but the body only calls ClearError. Position is unchanged.
- Preservation: Preserve body and test EOF/error reset at end of the actual file without seeking.

### CALC658: COPY_ON_SYMLINK ignores copy failure after deleting the link

- Source: tools/source/stream/strmunx.cxx, SvFileStream::Open COPY_ON_SYMLINK branch; shared Writer/Calc prerequisite.
- Observation: After successful File::remove of a symbolic link, File::copy(target,url) status is ignored. The subsequent normal write/create open can create an empty replacement even when target copying failed.
- Preservation: Preserve source order and ignored status. A genuine unreadable MEMFS target produces the original successful-open/empty-replacement outcome while target bytes remain unchanged; no injected failure provider or host mount.

### CALC659: Temp directory selection treats an empty variable as present

- Source: sal/osl/unx/tempfile.cxx, osl_getTempDirURL; shared Writer/Calc prerequisite.
- Observation: TMPDIR/TEMP/TMP fallback tests only null getenv results. An empty higher-priority variable prevents fallback and produces invalid URL conversion; trailing slashes are removed except the final root slash. The function does not validate directory existence or accessibility.
- Preservation: Keep original precedence/default/conversion/output order. Real SDK environment tests cover empty, absent, root/trailing slash and normal access assertions.

### CALC660: Named TempFile can fall back to memory after filesystem creation fails

- Source: unotools/source/ucbhelper/tempfile.cxx, getTempNameBase_Impl/ConstructTempDir_Impl/TempFileNamed::GetStream; xtempfile.cxx constructor; shared Writer/Calc prerequisite.
- Observation: Directory creation status is ignored and a successfully converted base URL is cached. Failed exclusive naming yields an empty name, and GetStream then returns SvMemoryStream. OTempFileService checks optional owner presence rather than IsValid, so it can provide working IO with empty Uri/ResourceName after an actual creation failure.
- Preservation: Preserve default file-only branch and original fallback. Actual denied creation and cold empty-TMPDIR/retry tests use the real manager/runtime; no fake tempfile or private cache reset. Other constructors/Fast/directory owners remain unbound.

### CALC661: TempFile seek validates64 bits then narrows position to32

- Source: unotools/source/ucbhelper/xtempfile.cxx, OTempFileService::seek; shared Writer/Calc prerequisite.
- Observation: The source compares signed64 nLocation with signed64 TellEnd, but calls Seek(static_cast<sal_uInt32>(nLocation)). A valid location beyond4GiB therefore narrows before seeking.
- Preservation: Retain the UInt32 cast and source bounds/order. Ordinary real seek tests pass; the beyond4GiB observation is source review only, without huge MEMFS allocation or fabricated size/cursor.

### CALC662: TempFile type list contains XPropertySet twice

- Source: unotools/source/ucbhelper/XTempFile.hxx and xtempfile.cxx, OTempFileBase/getTypes; shared Writer/Calc prerequisite.
- Observation: OTempFileBase already declares XPropertySet, while OTempFileService::getTypes prepends the same type through OTypeCollection. The source collection does not deduplicate.
- Preservation: Preserve the original base order and duplicate. The registered real component exposes two XPropertySet entries in its actual type sequence; physical native ABI/compiled C++ oracle remains unqualified.

### CALC663: TempFile listener methods only assert and have no release body

- Source: unotools/source/ucbhelper/xtempfile.cxx, four property/veto listener methods; shared Writer/Calc prerequisite.
- Observation: Each listener method contains assert(false) and no registration/removal logic. Unknown property getters/setters similarly assert before throwing UnknownPropertyException. A normal release profile exposes no-op listener calls, while native debug assertion termination differs.
- Preservation: Bind post-assert release behavior and original UNO exceptions, without an invented listener registry. Source native debug assertion termination remains explicitly unqualified; tests use actual empty listener references and real property changes.

### CALC664: TempFile property table gives a sorted hint for unsorted entries

- Source: unotools/source/ucbhelper/xtempfile.cxx, getPropertySetInfo; shared Writer/Calc prerequisite.
- Observation: The source comment requires name sorting and supplies true to OPropertyArrayHelper, but initializes Uri, RemoveFile, ResourceName. The original helper diagnoses this ordering and still sorts it; getPropertyValues separately retains the original initializer order.
- Preservation: Keep the initializer, true hint and actual original helper behavior. Real descriptor/property tests assert alphabetical metadata, original handle order1/2/3 and DEFAULT_VALUE states, without fake metadata providers.

### CALC665: Selected SDK mkdir passes mode without applying host umask

- Source: sal/osl/unx/file_misc.cxx, directory mode helpers; pinned Emscripten4.0.19 src/lib/libsyscall.js __syscall_mkdirat; shared Writer/Calc prerequisite.
- Observation: The selected SDK calls FS.mkdir(path,mode,0) directly. Its MEMFS observations retain0777/0222 as requested rather than host-style0755/0200 after an assumed022 mask. This is a selected runtime distinction, not a correction to LibreOffice mode calculation.
- Preservation: Preserve original read/write/private mode derivation and actual native syscall behavior. Tests removed the unsupported host-umask assumption; no host filesystem is mounted and no synthetic permission policy is added.

### CALC666: Directory readdir null discards the distinction between EOF and read errors

- Source: sal/osl/unx/file_misc.cxx, osl_getNextDirectoryItem and osl_readdir_impl_; shared Writer/Calc prerequisite.
- Observation: Any null readdir result returns E_NOENT without checking errno. The C function leaves an existing output item intact on this path, while Directory::getNextItem releases and clears its item before calling it.
- Preservation: Keep both original contracts. Actual native EOF and C/wrapper slot tests pass; native readdir error delivery remains unqualified rather than being injected through a fake provider.

### CALC667: Opening an already-open Directory overwrites its previous cursor

- Source: include/osl/file.hxx Directory::open and sal/osl/unx/file_misc.cxx osl_openDirectory.
- Observation: The wrapper forwards its existing output slot; successful open assigns a new DirectoryImpl without closing the previous handle. An unsuccessful open leaves the old slot intact. This can leak the original cursor on repeated successful open.
- Preservation: Do not add an upstream-absent already-open guard or automatic close. Real failed-open preservation is tested; repeated-success leak behavior is source-reviewed and is not executed as a passing resource-lifetime fixture.

### CALC668: Recursive directory deletion skips links and leading-dot single-token files

- Source: comphelper/source/misc/directoryhelper.cxx, scanDirsAndFiles/deleteDirRecursively; shared Writer/Calc prerequisite.
- Observation: The scanner collects only directories and regular files. It skips symlinks, including dangling links. Splitting a regular filename like .hidden at its leading dot returns an empty basename, so that entry is also omitted. The subsequent parent removal fails while later siblings are still attempted.
- Preservation: Keep the type filter, empty-basename guard and accumulated true-on-error result. Real MEMFS fixtures verify remaining skipped entries and successful removal of later siblings, without injected statuses or fake providers.

### CALC669: Recursive deletion reconstructs a trailing-dot filename without its dot

- Source: comphelper/source/misc/directoryhelper.cxx, splitAtLastToken/scanDirsAndFiles/deleteDirRecursively.
- Observation: For name., the fresh extension remains empty and the basename becomes name. Deletion appends a dot only for nonempty extensions, so it attempts name instead. If both files exist, their set pairs coincide; name is removed and name. remains. Literal percent and space names are separately encoded by the original IgnoreEscapes mechanism and are not conflated.
- Preservation: Keep splitting, set equivalence and reconstruction unchanged. Actual scan/delete tests assert retained name. and error return; percent/space files are independently removed correctly.

### CALC670: Temporary parent validation accepts a regular file and may fail instead of falling back

- Source: unotools/source/ucbhelper/tempfile.cxx, ConstructTempDir_Impl and TempFileNamed parent constructor.
- Observation: An existing parent passes DirectoryItem::get without checking whether it is a directory. A regular-file parent is accepted, so creating its child fails and returns an empty name rather than selecting the default temporary directory. The original GetStream then uses its empty-name SvMemoryStream fallback.
- Preservation: Retain existence-only validation and original fallback ordering. Real regular-file parent tests assert invalid names and the actual native memory-stream owner; directory creation failure is also exercised without a fake syscall or private-state injection.

### CALC671: ZipFileAccess excludes an extra code unit from interior wildcard searches

- Source: package/source/zippackage/zipfileaccess.cxx, StringGoodForPattern_Impl.
- Observation: The reverse search uses substr(0, nEndInd - 1), although nEndInd already marks the excluded suffix boundary. Consequently *ab*c rejects abc but accepts ab-c.
- Preservation: Retain the shortened search prefix and exact UTF16 boundaries. Direct source-pattern tests cover both results without replacing the matcher with regular expressions.

### CALC672: ZipFileAccess distinguishes an empty pattern from a counted string beginning with NUL

- Source: package/source/zippackage/zipfileaccess.cxx, GetPatternsFromString_Impl and StringGoodForPattern_Impl.
- Observation: A truly empty string creates zero segments and matches nothing. A nonempty counted string beginning with NUL creates one empty segment because pointer parsing stops immediately; the matcher accepts every candidate. Embedded NUL also truncates the remaining pattern.
- Preservation: Retain the counted empty guard, NUL-terminated parser and one-empty-segment match behavior. Test the actual native string/sequence owners rather than normalized host strings.

### CALC673: File-UCP available can return a negative byte count

- Source: ucb/source/ucp/file/filinpstr.cxx and filstr.cxx, available.
- Observation: The implementation subtracts getPosition from getLength and caps only the upper bound at SAL_MAX_INT32. A legal seek beyond EOF therefore gives a negative result; seeking to8 in a5-byte file returns minus3.
- Preservation: Keep signed64 subtraction and signed32 return conversion without clamping to zero. Actual input and bidirectional file owners are tested over real MEMFS/OSL files.

### CALC674: File-UCP skipBytes silently ignores file errors

- Source: ucb/source/ucp/file/filinpstr.cxx and filstr.cxx, skipBytes.
- Observation: The method delegates the relative seek and discards its result. It does not check the open flag, so skipBytes after close returns without IOException while readBytes, seek and position queries fail. Negative displacements retain the original unsigned64 then signed64 call conversions.
- Preservation: Keep the unchecked relative seek and source conversion order. Public closed-stream tests verify the no-throw skip beside failing reads and position queries; no syscall error injection is used.

### CALC675: UCB Regexp equality omits fields that affect matching and serialization

- Source: ucb/source/inc/regexp.hxx, operator==; ucb/source/inc/regexpmap.hxx, add/find.
- Observation: Equality compares only kind, prefix and infix. It ignores the empty-domain flag, translation flag and reverse prefix. Consequently domain patterns using star and plus compare equal despite different empty-domain matches; translated and untranslated patterns with identical prefix/infix also collide. RegexpMap retains the first value and treats later equal patterns as duplicates.
- Preservation: Keep exact source equality, duplicate retention and lookup. Tests assert differing match results alongside equal patterns and actual native mapped value identity.

### CALC676: UCB serialization can omit a reverse-prefix literal required by its own parser

- Source: ucb/source/regexp/regexp.cxx, getRegexp and parse.
- Observation: Translated authority/domain patterns accept an explicitly quoted empty reverse prefix. Serialization omits that empty literal, but the corresponding parser branches require scanStringLiteral to succeed. The serialized form therefore fails to parse. Prefix translation allows the omitted literal and is unaffected.
- Preservation: Retain both serializer omission and branch-specific parser requirements. Source-derived tests verify accepted original forms and rejected canonical output without normalizing either behavior.

### CALC677: Persistence replacement and completion query bypass the stream mutex

- Source: package/source/xstor/switchpersistencestream.hxx and switchpersistencestream.cxx, SwitchPersistenceTo, CloseAll_Impl and waitForCompletion.
- Observation: Public IO, seek and logical endpoint methods guard m_pStreamData with m_aMutex, but persistence replacement and the completion query access the same unique owner without that guard. Concurrent replacement/completion versus guarded IO could race unless callers serialize those operations externally. This is a suspected contract hazard, not a demonstrated race; the selected non-pthread runtime and current tests cannot establish native thread safety or whether all callers provide external serialization.
- Preservation: Restore exactly the source guarded methods and retain unlocked replacement/completion/destructor paths. Do not add a broader lock or claim that main/Worker execution proves shared-memory race safety.

### CALC678: Fast temporary-service seek narrows before reporting an invalid offset

- Source: unotools/source/ucbhelper/tempfile.cxx, TempFileFastService::seek.
- Observation: The method casts a nonnegative signed64 location to UInt32, performs Seek, then compares the resulting position to the original location. Requesting 0x100000001 therefore seeks to1 and throws IllegalArgumentException afterward. A rejected seek can consequently change the stream position without requiring a file larger than4GiB.
- Preservation: Keep original cast, seek, comparison and error-check order. Actual MEMFS/SvFileStream tests assert the exception and changed position; do not add a pre-seek upper bound or rollback.

### CALC679: Deflater reset retains accumulated counter overflow

- Source: package/source/zipapi/Deflater.cxx, reset, doDeflateBytes and getTotalIn/getTotalOut.
- Observation: reset clears zlib counters and current input offsets, but does not clear nTotalIn64/nTotalOut64. On a platform with32-bit zlib totals, reusing an owner after a counter rollover can therefore report previous-stream multiples of4GiB in the next stream. This is a source inspection finding; no greater-than4GiB execution or private counter injection is claimed.
- Preservation: Keep the original accumulators across reset. Actual ordinary-size reset/reuse is tested through the real library API.

### CALC680: Retrying entry close after final output failure can commit unwritten totals

- Source: package/source/zipapi/ZipOutputEntry.cxx, processDeflated, doDeflate, finishDeflater, write and closeEntry.
- Observation: Deflate can report stream end before processDeflated writes its final compressed bytes. If that real output write throws, closeEntry exits before metadata/reset while the compressor remains finished. A later write silently skips input, and retrying closeEntry skips the failed output and updates entry totals/CRC before resetting. This is a suspected retry-contract hazard; normal ZipPackageStream catches the IOException and marks save unsuccessful rather than retrying, so this does not establish corrupted successful normal saves.
- Preservation: Keep the original order and finished-state behavior, without rollback, retry or a new error latch. A real readonly SvMemoryStream/OOutputStreamWrapper test proves the failure, unchanged initial metadata, skipped later input and retry totals.

### CALC681: Reversed attribute-import ranges still modify the end column

- Source: sc/source/core/data/documentimport.cxx, ScDocumentImport::setAttrEntries; sc/source/core/data/table2.cxx, ScTable::SetAttrEntries.
- Observation: The importer updates script hints in a start-to-end loop, but the table validates each endpoint without checking their order. With valid start3/end1, the hint loop and copy loop are empty while the end column still receives the moved attribute vector. Attribute data can therefore change without the corresponding hint when a caller violates the implied ordered-range precondition. This is an admission-contract suspicion, not evidence that normal XLSX callers supply reversed ranges.
- Preservation: Retain endpoint validation, loop ordering and final end-column assignment exactly; do not reorder or reject the range. Actual document tests assert that the vector is consumed, column1 changes and column3 stays unchanged.

### CALC682: Export-string ordering assumes a single BIFF buffer kind

- Source: sc/source/filter/excel/xestring.cxx, XclExpString::IsLessThan and IsEqual.
- Observation: Ordering selects both operands' buffers using only the left operand's BIFF mode. A nonempty Unicode value and a nonempty byte value therefore compare neither less than the other while remaining unequal. Introducing a byte value between two ordered Unicode values makes the induced equivalence nontransitive. This is a suspected comparator-domain contract hazard; normal export buffers use one workbook BIFF version, so no faulty normal XLSX ordering is demonstrated.
- Preservation: Keep the original left-mode selection and separate equality checks, without mode normalization or a new discriminator. Tests construct both modes through actual Unicode/encoded assignments and verify the original comparisons.

### CALC683: API font-family conversion treats a Windows-family byte as a VCL family enum

- Source: sc/source/filter/excel/xlstyle.cxx, XclFontData::Clear, GetScFamily, SetScFamily, GetApiFamily and SetApiFamily; sc/source/filter/inc/xlstyle.hxx; tools/fontenum.hxx and awt/FontFamily.idl.
- Observation: GetScFamily decodes Windows-family1 as ROMAN and2 as SWISS. GetApiFamily instead compares the same byte with VCL family enumerators, where1 is DECORATIVE and2 is MODERN. SetApiFamily also assigns those VCL enumerators directly, unlike SetScFamily. Thus setting API ROMAN3 gives a byte which GetScFamily reads as MODERN. This is a suspected cross-API conversion mismatch, not a demonstrated full XLSX export failure.
- Preservation: Retain both distinct conversion paths and defaults; do not normalize their storage. Tests use the genuine font-data value and native/API enums to assert the differing results.

### CALC684: Clearing font data retains complex-color metadata

- Source: sc/source/filter/excel/xlstyle.cxx, XclFontData::Clear; docmodel/source/color/ComplexColor.cxx, ComplexColor::setColor; include/docmodel/color/ComplexColor.hxx.
- Observation: Clear calls maComplexColor.setColor(COL_AUTO) rather than replacing the complex-color value. setColor updates RGB components, final color and discriminator but retains transformations and other representation metadata. A previously transformed font cleared this way can therefore remain unequal to a fresh cleared font, despite Clear's stated reset-all-members contract. This is a source/value-contract finding; no normal filter deduplication failure is established.
- Preservation: Use the original setColor call without clearing transformations or other fields. Actual copied font/color values demonstrate retained transformations and inequality after Clear.

### CALC685: Palette component merge can wrap its accumulated unsigned weights

- Source: sc/source/filter/excel/xestyle.cxx, lclGetMergedColorComp and XclListColor::AddWeighting/Merge.
- Observation: Endpoint bias multiplies a uint32 weight before computing the uint32 total and numerator. These operations wrap; for component0/weight4294967295 and component128/weight10, the unchanged native function returns213. A wrapped zero total would reach integer division by zero. This is an arithmetic-domain finding, not evidence that an ordinary workbook reaches such occurrence counts. The zero-divisor domain is not executed or admitted as a defined native result.
- Preservation: Retain original unsigned wrapping, endpoint bias and rounding without saturation or a replacement zero-weight fallback. Fifty-two cases, including defined overflow cases, match the unchanged source function compiled with undefined-behavior sanitization.


### CALC686: ValueRangeSet adjacency handling can invert the range order

- Source: oox/source/helper/containerhelper.cxx, ValueRangeComp and ValueRangeSet::insert; include/oox/helper/containerhelper.hxx, ValueRange::intersects.
- Observation: Inserting[4,5] after[1,3] finds the end iterator and then moves it to the adjacent previous range. Since intersects excludes adjacency, insertion takes the non-merge branch at that previous position, yielding[[4,5],[1,3]]. Reverse insertion leaves two separate ranges. This contradicts the class's ordered/consecutive-merge description and can invalidate a later lower_bound precondition. Twelve witnesses from the unchanged native declarations/function compiled with UBSan confirm the exact value results; no later search on the broken ordering, signed overflow or full document import failure is claimed.
- Preservation: Retain the original lower-bound predicate, previous-adjacency step and intersection/insert order. Do not sort, expand intersection or silently repair adjacency. The local range-set tests match all twelve compiled native witnesses.


### CALC687: Sheet-data range predicates assume worksheet-local references

- Source: sc/source/filter/oox/sheetdatabuffer.cxx, SheetDataBuffer::MergedRange::tryExpand and CellFormulaModel::isValidSharedRef.
- Observation: Merge expansion checks alignment, one row and the next column without checking the incoming sheet. A candidate on sheet1 can therefore expand for a right-neighbor address on sheet9 while retaining sheet1. Shared-formula admission checks only the start sheet, not the range end sheet. These are implicit same-worksheet preconditions in value helpers, not evidence that the normal WorksheetHelper supplies cross-sheet data or corrupts a workbook.
- Preservation: Keep the original predicates without an extra sheet equality/normalization rule. Tests use the actual ScAddress/ScRange and helper values to pin the original behavior.

### CALC688: The advertised Calc service catalog repeats the VBA globals name

- Source: `sc/source/ui/unoobj/servuno.cxx`, `aProvNamesId` and `ScServiceProvider::GetAllServiceNames`.
- Observation: `ooo.vba.VBAGlobals` occurs both in the main entries and the case-correct aliases with exactly the same spelling and provider enum. `GetAllServiceNames` copies every table row, so its 60-entry result advertises that service twice. The exact lookup still returns the same provider; no failure of ordinary workbook import is established.
- Preservation: Retain both original rows and original ordering. The unchanged compiled C++ catalog/lookup witness and actual UNO sequence test preserve the duplicate rather than deduplicating it.

### CALC689: R1C1 relative offsets accept a sign without digits

- Source: `sc/source/core/tool/address.cxx`, `sal_Unicode_strtol` and `lcl_r1c1_get_row`/`lcl_r1c1_get_col`.
- Observation: The scanner advances over an initial `+` or `-` and returns zero even if no digits follow. The R1C1 axis helpers distinguish a missing value by comparing the original input pointer with the returned pointer, so a bracketed sign alone is accepted as zero offset when the base coordinate is valid. For example, `R[+]C[-]` denotes the current base cell in this path. The compiled scanner witness confirms the sign-only pointer/value result; complete native parser/header execution is not claimed by that witness.
- Preservation: Keep the original scanner and axis conditions, including their acceptance of sign-only relative offsets. Critical tests exercise the actual document/address owners. Signed-overflow addition domains are excluded from qualification.

### CALC690: Text media types can override an explicit no-compression setting

- Source: `package/source/zippackage/ZipPackageStream.cxx`, `ZipPackageStream::setPropertyValue`.
- Observation: Setting `Compressed=false` records an explicit outside setting, but a later nonempty `MediaType` containing `text` or equal to `application/vnd.sun.star.oleobject` unconditionally sets compression back to true. Only the non-text fallback checks `m_bCompressedIsSetFromOutside`. This makes an explicit compression request depend on later metadata assignment order; no invalid package output or failed normal document save is established.
- Preservation: Keep the exact branch order and flag updates. Actual package/stream property tests retain false-then-text enabling compression and true-then-image retaining compression. Whole native package commit is not claimed executed by those state tests.

### CALC691: A trailing-slash folder lookup can cache its parent under the folder path

- Source: `package/source/zippackage/ZipPackage.cxx`, `ZipPackage::getByHierarchicalName`, trailing `bFolder` branch (`m_aRecent[sDirName] = pPrevious`).
- Observation: A fresh tree containing `a.xml` and `dir/a.xml` returns the actual `dir` folder for `dir/`, but records its parent under `dir`. A subsequent `dir/a.xml` cache hit can select the outer `a.xml`. This witness uses ordinary public factory, name, parent and hierarchy operations. No claim is made about a failed complete document import, undefined null-cache domains or native unordered-map layout.
- Preservation: Retain the original parent pointer and lookup/cache-validation order. The actual package-member tests pin the outer selection without injecting private cache state or replacing folder owners.

### CALC692: Disabling compression can leave a loaded DEFLATED member compressed

- Source: `package/source/zippackage/ZipPackageStream.cxx`, `ZipPackageStream::saveChild`, raw-stream seek prepass, changed-format branch and JPEG special case.
- Observation: The loaded member's raw input is nonseekable. With `Compressed=false`, the prepass does not call `ImplSetStoredData`, raw-copy selection fails for an originally DEFLATED entry, and the ordinary branch does not change its method to STORED. For non-JPEG media the entry is consequently deflated again, despite the explicit false property. A real member of the unchanged `hello.docx` fixture reproduces the DEFLATED output method. No complete native document save or universal byte-identical compression outcome is claimed.
- Preservation: Retain the original seekability checks, method assignment and JPEG-only correction. Tests independently inflate the actual emitted output and retain method8 for this witness. Do not insert an unconditional STORED assignment.

### CALC693: A new plain stream can retain Size minus one after a successful write

- Source: `package/source/zippackage/ZipPackageStream.cxx`, `saveChild`, `successfullyWritten` and `getPropertyValue`.
- Observation: Before ordinary saving, `m_nOwnStreamOrigSize` is assigned the current entry size. For a new DATA-mode stream this is minus one. Writing corrects the output entry size and copies it back, but `successfullyWritten` does not update that separate property snapshot. Thus the stream's `Size` property remains minus one while its ZIP record and central-directory size contain the actual length. This is a state/property witness; no full package reload failure is established.
- Preservation: Keep the snapshot and success update order unchanged. Actual empty and nonempty stream save tests assert the minus-one property alongside correct entry sizes and independently checked ZIP bytes.

### CALC694: A no-worker pool task can deadlock when it submits work to the same pool

- Source: `comphelper/source/misc/threadpool.cxx`, `ThreadPool::waitUntilDone`, `shutdownLocked` and `pushTask`.
- Observation: In the explicit no-worker branch, `waitUntilDone` retains `maMutex` while calling `ThreadTask::exec`; `shutdownLocked` also executes tasks under the caller's pool lock. A task that calls `pushTask` on that same pool attempts to acquire the same nonrecursive mutex. The ordinary worker implementation instead unlocks the pool mutex before executing work. This finding follows the original lock scopes; a hanging reentrant task is deliberately not executed by the local tests, and no normal document-operation deadlock is claimed.
- Preservation: Retain the source lock order and no-worker execution scopes. Do not release the pool lock around the callback to repair the suspected issue. The explicit no-worker profile remains distinct from the still-unported shared optimal worker backend.

### CALC695: InputStream presence can report success without a usable stream

- Source: `unotools/source/misc/mediadescriptor.cxx`, `impl_addInputStream`, initial map-presence branch.
- Observation: The function returns true whenever the InputStream key exists, before checking its type or nonempty interface value. A VOID item or integer therefore reports success although later XInputStream extraction yields no usable input. Public map/function tests reproduce these two value profiles; no normal document import failure is claimed.
- Preservation: Keep presence-only success and leave the descriptor untouched. Do not validate, replace or synthesize a stream in this branch. The actual-input test also retains the same interface and cursor.

### CALC696: A failed storage catalog read can suppress later validation

- Source: `package/source/xstor/xstorage.cxx`, `OStorage_Impl::ReadContents`, assignment to `m_bListCreated` before the enumeration loop.
- Observation: In OFOPXML mode a genuine package stream named `_rels` triggers the original IOException because relationships require a folder. The list-created flag is already true. A second ReadContents/HasChildren call returns the cached empty catalog without repeating that validation. Actual ZipPackage/ZipPackageFolder owners reproduce this internal storage witness; complete native document import failure is not claimed.
- Preservation: Keep the original flag timing and exception. Do not reset or defer the list-created flag on failure. The same timing also retains previously enumerated rows on later errors.

### CALC697: A failed package transfer can report an empty backup URL

- Source: `package/source/zippackage/ZipPackage.cxx`, `writeTempFile` and `DisconnectFromTargetAndThrowException_Impl`, and `include/unotools/tempfile.hxx`, `TempFileFastService_Base`.
- Observation: The temporary save uses TempFileFastService, which lacks XPropertySet. On a failed final transfer the throwing query for Uri and RemoveFile is caught, so the subsequent UseBackupException can have an empty TemporaryFileURL even though the package has switched to the temporary stream.
- Preservation: Keep the actual fast temporary stream and original property-query/error order. No backup URL is synthesized.

### CALC698: Renaming from a catalog row with tombstones can retain the old name

- Source: `package/source/xstor/xstorage.cxx`, `OStorage::renameElement` and its by-value `rVec`.
- Observation: With a removed destination followed by a staged rename into that destination, the destination row contains both the removed record and the renamed element. Renaming that live element again erases it from a copy of the row. Because the copy still contains the removed record, the old map entry remains and both names reach the same live element.
- Preservation: Keep the original catalog decisions and test the aliased lookup before commit or revert. Native duplicate-pointer destruction is undefined. JavaScript teardown releases the actual element once.

### CALC699: A lazy catalog read can clear staged relationships on a truncated storage

- Source: `package/source/xstor/xstorage.cxx`, `OStorage::setPropertyValue`, `OStorage_Impl::ReadContents` and `OStorage_Impl::Commit`.
- Observation: Setting the `RelationsInfo` property before first opening a truncated storage's catalog succeeds and marks it modified. Commit reads the catalog and clears the staged relationship information. Setting the same property after the catalog has been read persists the relationship part.
- Preservation: Keep the setter independent of catalog loading and retain the first-read TRUNCATE reset. The storage test verifies both orders against actual ZIP output.

### CALC700: Renaming a closed OFOPXML member can reopen it by the removed name

- Source: `package/source/xstor/xstorage.cxx`, unchanged-member branch of `OStorage_Impl::Commit` and `OStorage_Impl::OpenSubStream`.
- Observation: For a root or already committed folder, the unchanged-member branch removes the old package name and inserts the new one. It then opens the stream for relationship synchronization if no stream owner exists. The lookup still uses the old original name and raises `NoSuchElementException` before the catalog name is updated.
- Preservation: Keep the source lookup and mutation order. The test closes the actual stream owner through Revert and verifies the exception and the intermediate package catalog.

### CALC701: A widthless XLSX column model can bypass the sheet's default width

- Source: `sc/source/filter/oox/worksheetfragment.cxx`, `WorksheetFragment::importCol`, and `sc/source/filter/oox/worksheethelper.cxx`, `WorksheetGlobals::convertColumns`.
- Observation: An explicit column without a width gets a width of zero. The conversion visits that span as its own model and keeps the table's existing width. The SpreadsheetML default width is applied to the gaps before and after the span.
- Preservation: Apply original default and explicit column intervals independently. The native worksheet test checks a zero-width declaration at the far end of a sheet with an explicit default.

### CALC702: XLSX outline markers can omit a collapsed outer group

- Source: `sc/source/filter/excel/xetable.cxx`, `XclExpOutlineBuffer::UpdateColRow` and its constructor.
- Observation: When the new position is outside every group, the touched-level lookup leaves the zero fallback. The closure loop starts at fallback plus one, skipping Calc level zero. The constructor also seeds end positions for groups covering index zero while retaining the default false collapse cache.
- Preservation: The XLSX buffer retains both source cache rules. Worksheet export keeps independent row and column hidden state.

### CALC703: ODS outline display values and their reconciliation differ by axis

- Source: `sc/source/filter/xml/xmlrowi.cxx`, `sc/source/filter/xml/xmlcoli.cxx` and `ScTable::finalizeOutlineImport` in `sc/source/core/data/table7.cxx`.
- Observation: When an explicit display value is neither the literal true nor false, the row context marks the group collapsed while the column context leaves it open. Finalization checks hidden spans only for row outlines.
- Preservation: Keep the two source display predicates and the row-only finalization.

### CALC704: Importing a collapsed XLSX row group can also collapse a column group

- Source: `sc/source/filter/oox/worksheethelper.cxx`, `WorksheetGlobals::groupColumnsOrRows`, and `sc/source/ui/docshell/olinefun.cxx`, `ScOutlineDocFunc::HideMarkedOutlines`.
- Observation: The row import passes a range with both column coordinates set to zero. The shared hide-detail operation visits both axes. A previously imported column group containing column A can therefore also be collapsed when a row group closes.
- Preservation: Keep the original two-axis operation on the source cell range. The geometry test verifies the row marker and the effect on a group crossing column A.

### CALC705: The XLSX manual page-break record keeps 16-bit bounds

- Source: `sc/source/filter/excel/xepage.cxx`, `XclExpPageSettings` collection and `XclExpPageBreaks::SaveXml`.
- Observation: The exporter drops row breaks above 65535, even on an XLSX sheet with 1048576 rows. It also narrows the cross-axis maximum for column breaks to 65535. The XLSX importer accepts positive manual breaks at valid sheet positions and applies them across the entire axis.
- Preservation: Retain the source UInt16 cutoff and cross-axis maximum along with the separate 1023-record ceiling. The page-break test verifies those limits and keeps the higher position in the ODS and worker paths.

### CALC706: An invalid ODS named-expression base can change relative addressing

- Source: `sc/source/filter/xml/xmlimprt.cxx`, `RangeNameInserter::operator()`.
- Observation: The importer retains a named expression when its base address cannot be resolved. It replaces the entire base with A1 on the owning sheet, or A1 on the first sheet for a global name. The source notes that relative addressing may consequently change.
- Preservation: Keep the expression and use the original fallback base. The test observes the surviving hidden expression and its A1 base on the owning sheet.

### CALC707: The first ODS repeat-title span stores a zero sheet coordinate

- Source: `sc/source/filter/xml/xmlrowi.cxx`, `ScXMLTableRowsContext::endFastElement`, `sc/source/filter/xml/xmlcoli.cxx`, `ScXMLTableColsContext::endFastElement`, and `sc/source/ui/unoobj/cellsuno.cxx`, `ScTableSheetObj::getTitleRows` and `getTitleColumns`.
- Observation: A newly created header range leaves the API address's sheet at zero. A later header wrapper obtains the existing coordinates from a getter that supplies the actual sheet index. The core therefore can hold different embedded sheet indices for equivalent repeat positions on the same sheet. The print area API treats the owning sheet as authoritative.
- Preservation: Keep the default and getter behavior. Replay the source assertion from `testPrintRangeODS` on the second sheet and bind exported title rows and columns to the owning sheet.

### CALC708: Sheet-name quoting omits the last Excel column from the A1 ambiguity check

- Source: `sc/source/core/tool/compiler.cxx`, `lcl_TabContainsReference` and `ScCompiler::CheckTabQuotes`.
- Observation: A three-letter A1-style sheet name is considered ambiguous only when the column sorts strictly before XFD. XFD is itself the last valid Excel column.
- Preservation: Keep the strict comparison. The address formatting test checks that XFC1 is quoted and XFD1 is emitted without quotes.

### CALC709: The XLSX 1900 date system diverges for the first two months of 1900

- Source is `WorkbookSettings::getNullDate` in [workbooksettings.cxx](../../vendor/libreoffice-reference/sc/source/filter/oox/workbooksettings.cxx) and `Exc1904::SaveXml` in [excrecds.cxx](../../vendor/libreoffice-reference/sc/source/filter/excel/excrecds.cxx).
- Observation. The reader uses 30 December 1899 for the 1900 system and the Gregorian calendar. Serial 1 therefore represents 31 December 1899 in Calc, while Excel's 1900 calendar assigns serial 1 to 1 January 1900. The source explains that the one-day shift aligns dates after Excel's fictitious 29 February 1900. The reader chooses the epoch solely from `date1904`, even when `dateCompatibility` is `0`.
- Preservation. Keep both native epochs, the original numeric serials, and the transitional export's `date1904` attribute. The original `tdf165180_date1904.xlsx` tests round-trip the 1904 case and the default check retains 30 December 1899. [Epoch regression tests](../../apps/office/src/sc/source/filter/excel/excrecds.test.ts).

### CALC710: Explicit XLSX dates drop fractional seconds during serial conversion

- Source is `SheetDataBuffer::setDateCell` and `UnitConverter::calcSerialFromDateTime` in [sheetdatabuffer.cxx](../../vendor/libreoffice-reference/sc/source/filter/oox/sheetdatabuffer.cxx) and [unitconverter.cxx](../../vendor/libreoffice-reference/sc/source/filter/oox/unitconverter.cxx).
- Observation. The SAX converter supplies nanoseconds, but Calc computes the cell serial from days, hours, minutes and seconds alone. The same routine allows a negative difference after its diagnostic check when an explicit date predates the workbook epoch.
- Preservation. Retain the whole-second conversion, signed serial and original XF. The Strict and Transitional package tests cover fractional seconds and time zones, a pre-epoch date and invalid text that remains editable. [Explicit date regression tests](../../apps/office/src/sc/source/filter/oox/typed-date-cells.test.ts).

### CALC711: XLSX stores a spill formula and a different cached error token

- Source is `XclXmlUtils::GetFormulaTypeAndValue` and `lcl_GetErrorString` in [xestream.cxx](../../vendor/libreoffice-reference/sc/source/filter/excel/xestream.cxx).
- Observation. The exported formula can retain `#SPILL!` while its cached value is `#VALUE!`. The formula and cache carry different information until a reader recalculates it.
- Preservation. Keep the original cached token and formula. The XLSX regression checks both XML tokens and the resulting `Spill` error after reopening. [Scalar cell regression tests](../../apps/office/src/sc/source/filter/oox/typed-date-cells.test.ts).


### CALC-712 — Relationship XML diagnostics repeat the storage directory

Status: suspicious diagnostic identifier. Source expressions verified and the
result reproduced through the registered SAX service.

The upstream root storage reader passes `_rels/.rels` to the package helper.
The stream storage reader likewise passes `_rels/*.rels`. The helper prepends
`_rels/` before setting `InputSource.sSystemId`. A parse error in root
relationship metadata therefore reports `_rels/_rels/.rels` while the
actual ZIP entry is `_rels/.rels`. The string labels the parser input and the
ZIP lookup uses its own path. The duplication may be intended as an internal
diagnostic convention.

The port preserves both diagnostic identifiers. A registered-service test
asserts the root identifier on the resulting `SAXParseException`.

- [Storage root caller](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L500)
- [Per-stream caller](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/owriteablestream.cxx#L914)
- [Package helper](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/comphelper/source/xml/ofopxmlhelper.cxx#L81)
- [Registered parser regression](../../apps/office/src/sax/source/expatwrap/sax_expat.test.ts)


### CALC-713 — Malformed original relationship streams have different retry rules

Status: suspicious distinction between storage and part relationships. Source
behavior reproduced using malformed relationship parts in a real OOXML package.

`OStorage_Impl::ReadRelInfoIfNecessary` leaves `RELINFO_NO_INIT` when parsing
the original root relationship stream throws a UNO exception. Each later
getter opens and parses the original stream again. `OWriteStream_Impl` marks
the original part's stream `RELINFO_BROKEN` and retains that state. A malformed
replacement root relationship stream instead becomes `RELINFO_CHANGED_BROKEN`,
and its commit fails. All three getters report `Wrong relinfo stream!`.
The part stream can be nonseekable, which may account for its different retry
policy.

The port retains the original transition and failure at each call site. Tests
read the same malformed root and part twice, exercise failed commit of a staged
malformed replacement, and verify that reverting a change permits reading again.

- [Storage owner](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L487)
- [Part stream owner](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/owriteablestream.cxx#L903)
- [Native storage regression](../../apps/office/src/package/source/xstor/xstorage.relations.test.ts)


### CALC-714 — Custom document property stream getter prepends empty references

Status: source observation. The importer stream getter is pending in the port.

`DocumentPropertiesImport::getCustomPropertiesStreams` constructs a vector of
size `N` before appending all `N` stream references. A package with one custom
properties part therefore produces two entries, with an empty UNO reference
first. The separate `importProperties` method iterates the original streams
directly. Caller impact from the getter remains unverified.

Preserve the leading empty references when porting the getter.

- [Original stream getter](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/oox/source/docprop/ooxmldocpropimport.cxx#L205)
- [Original import loop](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/oox/source/docprop/ooxmldocpropimport.cxx#L177)


### CALC-715 — Storage reports children after all visible entries are removed

Status: source behavior reproduced using persisted entries staged for removal.

`OStorage_Impl::HasChildren` checks whether the catalog map is empty.
`OStorage_Impl::GetElementNames` skips removed entries. Removing every
persisted element can therefore leave `OStorage::hasElements()` returning
true while `getElementNames()` returns an empty sequence. The catalog keeps
removed entries to apply those mutations during commit.

The port retains this distinction and tests both internal results before commit.

- [Original presence check](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L453)
- [Original name enumeration](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L1457)


### CALC-716 — Seekable sibling readers share the cached part's position

Status: source behavior reproduced over two attached seekable readers.

`OWriteStream_Impl::GetTempFileAsInputStream` returns the same memory cache's
input facet when present, and `OInputSeekStream` seeks that facet directly.
Two seekable wrappers on one small part therefore share a position. A seek
through one wrapper changes the other's next-read offset. The port retains
the shared input identity and tests both directions.

- [Original cache input selection](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/owriteablestream.cxx#L584)
- [Original seekable input wrapper](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/oseekinstream.cxx)


### CALC-717 — StorageFactory distinguishes empty bytes from an empty ZIP

Status: source admission difference reproduced through the registered factory.

`CheckPackageSignature_Impl` accepts a zero-length stream for storage creation.
A nonempty stream must begin with a local-file header. It therefore refuses an
otherwise conventional empty ZIP containing only its end-of-central-directory
record. This check runs before ZIP directory parsing, independently of that
reader's separate empty-archive restriction.

The port preserves the storage creation admission and local-header test.

- [Original factory signature check](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xfactory.cxx#L43)
- [Factory regression](../../apps/office/src/package/source/xstor/xfactory.test.ts)

### CALC-718 — Private stream transfer can report success after a write fails

Status: source result reproduced through the original medium descriptor and a
caller-owned output stream.

`SfxMedium::Transfer_Impl` catches and discards UNO exceptions while copying
the temporary package to an `OutputStream` at a `private:stream` URL.
`SfxMedium::Commit` then returns based on the retained medium error. If the
copy fails with no previously reported error, `Commit` can return true even
though the caller did not receive the complete package. A missing output
stream takes a distinct branch that sets the general I/O error.

- [Original transfer branch](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sfx2/source/doc/docfile.cxx#L2476-L2528)
- [Medium regression](../../apps/office/src/sfx2/source/doc/docfile.storage.test.ts)

### CALC-719 — Lazy truncation can discard an already accepted root relationship stream

Status: source ordering preserved. A filter export regression verifies the
catalog is initialized before accepting the root relationship stream.

A direct `RelationsInfoStream` assignment to a root opened with `TRUNCATE`
sets the pending relationship stream. The initial `ReadContents` call
unconditionally clears that value and changes the relationship status. If the
caller assigns the property first, a later child open or commit can erase it.
The export binding forces catalog initialization before assigning the property,
as the relationship lookup in the source filter does before inserting a row.

- [Original storage initialization](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L591-L600)
- [Original root property setter](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L4361-L4382)
- [Filter regression](../../apps/office/src/oox/source/core/xmlfilterbase.test.ts)

### CALC-720 — Writable stream RelationsInfo replaces rows without marking them changed

Status: source property assignment preserved.

`OWriteStream::setPropertyValue("RelationsInfo")` extracts into the pending
relationship rows, but this branch does not change the relationship status.
The commit reads that status to determine whether to produce a relationship
member, so setting the property alone can leave the member unchanged. The
seekable `RelationsInfoStream` property takes a distinct path that sets
`RELINFO_CHANGED_STREAM`. The export binding uses that property.

- [Original writable stream property setter](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/owriteablestream.cxx#L2715-L2737)
- [Original per-part relationship commit](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/owriteablestream.cxx#L1419-L1499)

### CALC-721 — Raw STORED member reads bypass per-stream CRC

Status: original native read mode retained. Browser admission regression
checks payload CRC before passing the immutable package to native storage.

`ZipFile::getInputStream` uses the raw stream mode for a STORED member.
`XUnbufferedStream::readBytes` tests the CRC for decoded data and wrapped
raw streams, so an ordinary raw STORED member can deliver bytes with a
bad CRC. The browser importer keeps CRC verification at its package
admission boundary before using the native ZIP reader.

- [Original raw mode selection](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/zipapi/ZipFile.cxx#L833)
- [Original CRC condition](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/zipapi/XUnbufferedStream.cxx#L295-L309)
- [Browser admission regression](../../apps/office/src/package/source/zippackage/native-archive-admission.test.ts)

### CALC-722 — Storage relationship mutations leave the modification flag unchanged

Status: source staging behavior retained.

The `XRelationshipAccess` mutations on `OStorage` replace the relationship
value and set its relationship status to changed. These methods do not set
the storage's separate modification flag. A relationship-only change after a
successful transaction can therefore be skipped by the early return in
`OStorage_Impl::Commit` when no other operation dirties the storage. The
`XPropertySet` relationship property has a distinct modification path.

- [Original early return](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L938-L943)
- [Original relationship mutation](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/xstor/xstorage.cxx#L4740-L4785)

### CALC-723 — ZipStorage discards transaction failures

Status: original default retained. The browser export requests error propagation.

`ZipStorage::implCommit` catches `uno::Exception` and emits a diagnostic without
returning or throwing the error. A failed child transaction can therefore be
followed by a root commit. The browser export requests propagation through the
same child-first traversal so its Save or Download command receives the failure.

- [Original commit](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/oox/source/helper/zipstorage.cxx#L189-L200)
- [Disposed child regression](../../apps/office/src/oox/source/helper/native-storage.test.ts)

### CALC-724 — Block DEFLATE treats `available()` as end of input

Status: source read and finish conditions retained.

`ThreadedDeflater::deflateWrite` stops reading and marks its last block when
`XInputStream::available()` reaches zero. The UNO interface reports the
amount readable without blocking, so a nonseekable stream can temporarily
return zero before EOF. Seekable package-part inputs report their remaining
bytes and can use the block writer without that ambiguity.

- [Original block loop](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/package/source/zipapi/ThreadedDeflater.cxx#L89-L113)
- [Original `available()` contract](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/udkapi/com/sun/star/io/XInputStream.idl#L108-L116)

### CALC-725 — A nonnumeric shared string index can resolve to the first string

Status: source integer conversion and lookup behavior retained.

`SheetDataContext` converts a `t="s"` cell value with `OUString::toInt32`
before looking up the shared string. A nonnumeric value such as `bad`
converts to zero, so it can resolve to the first item. An index outside the
shared string table leaves a styled blank cell.

- [Original index conversion](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/sheetdatacontext.cxx#L224-L229)
- [Original shared string lookup](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/sheetdatabuffer.cxx#L138-L145)
- [Calc workbook regression](../../apps/office/src/sc/source/filter/oox/excelfilter.test.ts)

### CALC-726 — Rich-string run offsets count only LF after EditEngine normalizes line endings

Status: original position calculation retained.

`RichString::convert` sets the concatenated text in EditEngine before
`RichStringPortion::convert` calculates the attribute range for each
portion from its original text. The range code counts LF characters and
uses the original UTF-16 length. EditEngine converts CR and CRLF to LF
when it installs the text, so a standalone CR or a CRLF split between runs
can make the normalized paragraph coordinates differ from the calculated
range.

- [Original run range calculation](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/richstring.cxx#L109-L140)
- [Original EditEngine normalization](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/editeng/source/editeng/impedit2.cxx#L2859-L2872)

### CALC-727 — ODS tab and line-break handling depends on the text context

Status: paragraph and span dispatch retained for these elements.

`ScXMLCellTextParaContext` appends a tab or LF for `text:tab` and
`text:line-break`. `ScXMLCellTextSpanContext` submits pending styled text
before child dispatch and has no corresponding cases for these two
children. A tab or line break within a span can therefore be discarded.
The cell exporter emits EditEngine tab and line-break features at the
paragraph level so its own files retain the structural characters.

- [Original paragraph dispatch](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/celltextparacontext.cxx#L41-L84)
- [Original span dispatch](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/celltextparacontext.cxx#L144-L186)
- [Original cell text exporter](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlexprt.cxx#L3136-L3176)

### CALC-728 — SpreadsheetML font scheme does not replace the explicit family

Status: retained in cell and rich-text font import.

The Calc font parser reads `major` or `minor` into the font model. Its
font finalization copies the explicit font name to the API descriptor and
uses the source default font model when the name is absent. The theme
font scheme itself is imported and written independently. A workbook
whose declared family disagrees with the scheme can therefore keep the
explicit family when opened in Calc.

- [Original SpreadsheetML font parsing](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/stylesbuffer.cxx#L585-L627)
- [Original font finalization](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/stylesbuffer.cxx#L770-L785)

### CALC-729 — An unnamed ODF theme color set can disappear on reload

Status: retained in the ODF theme writer and importer.

The ODF writer omits `loext:name` on a color set whose name is empty.
The ODF theme importer creates a color set only when it encounters this
attribute. A color set can therefore be written with all twelve slots
and still disappear when the file is reopened.

- [Original ODF theme export](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/xmloff/source/core/xmlexp.cxx#L1724-L1767)
- [Original ODF color set context](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/xmloff/source/style/XMLThemeContext.cxx#L80-L114)

### CALC-730 — XLSX diagonal borders drop the theme reference

Status: reproduced in the SpreadsheetML border path.

The importer resolves the diagonal color, then copies the resolved line into
each enabled direction without attaching its complex color. The exporter
computes both directions' complex colors into local variables. The diagonal
priority branch copies only the selected style and palette color to the
serialized record. Both directions therefore keep the visible color as RGB
while losing their theme relation. The regular side edges retain the theme
and tint. The original diagonal stroke priority is preserved.

- [Original XLSX diagonal import](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/stylesbuffer.cxx#L1659-L1680)
- [Original XLSX diagonal export selection](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/excel/xestyle.cxx#L1729-L1757)
- [Calc Strict SpreadsheetML border regression](../../apps/office/src/sc/source/filter/oox/excelfilter.borders.test.ts)

### CALC-731 — ODF export truncates fractional cell rotation

Status: reproduced in the source Calc ODF angle handlers.

The importer rounds an angle to hundredths of degrees. The exporter divides
the signed integer value by 100 before constructing the ODF string. A 32.67
degree cell rotation therefore reopens as 32 degrees after saving to ODS.
Calc preserves the upstream truncation.

- [Original rotation-angle property handler](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlstyle.cxx#L1509-L1537)
- [Calc workbook regression](../../apps/office/src/sc/source/filter/oox/excelfilter.alignment.test.ts)

### CALC-732 — XLSX indent changes when both filters lack a reference device

Status: reproduced in the native space-width fallbacks.

Without a measured font, the XLSX importer assigns one millimetre per space
and the exporter assigns 45 twips per space. An indent of three Excel units
becomes 510 twips at import and four Excel units on export using the original
rounding. With the same measured font, both filters use its space advance and
the indent is stable. Calc preserves the two original fallbacks.

- [Original import space default](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/unitconverter.cxx#L90-L101)
- [Original export space default](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/excel/xlroot.cxx#L211-L239)
- [Original export indent conversion](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/excel/xestyle.cxx#L1466-L1477)

### CALC-733 — Unknown ODF cell protection tokens clear the locked flag

The native ODF handler clears the locked, formula-hidden and cell-hidden
flags before parsing the fallback two-part value. It then looks for
`protected` and `formula-hidden` in either part and reports success even
when neither part is recognized. For example, `bad lexical` becomes the
same Calc cell item flags as `none`. Calc retains the source behavior.
An unknown value without a space also reaches an out-of-range substring
copy. The native release fallback is unrecognized and produces the same
flags. A checked native build asserts on that copy.

- [Original ODF import fallback](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlstyle.cxx#L995-L1011)
- [Original substring fallback](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sal/rtl/strtmpl.hxx#L880-L892)
- [Calc workbook tests](../../apps/office/src/sc/source/filter/oox/excelfilter.alignment.test.ts)

### CALC-734 — ODS Save As requests retyping for mixed digest families

- Source. `sc/source/ui/docshell/docsh.cxx` checks the entire workbook against SHA-1, then Excel with secondary SHA-1, then SHA-256. `sc/source/filter/xml/xmlexprt.cxx` chooses among those formats individually for each sheet.
- Reproduction. A workbook with one protected sheet carrying a SHA-1 verifier and another carrying a SHA-256 verifier fails all three workbook-wide checks. Each sheet separately has a native ODF representation.
- Decision. Preserve the workbook-wide compatibility check before unattended saves and before ODS serialization through the shell filter. The explicit import and export routes retain the active workbook on rejection. Password retyping UI remains unimplemented.

### CALC-735 — The Base64 table treats a backtick as digit zero

- Source. `comphelper/source/misc/base64.cxx` lists zero at position 96 in the shared decoding table. The decoding loop ignores unrecognized characters but counts that table entry as a valid digit.
- Reproduction. A verifier containing a leading backtick followed by three uppercase A characters decodes to three zero bytes, just as four uppercase A characters do.
- Decision. Preserve the original digit table for Calc protection key import. The browser's standard Base64 encoder writes the canonical alphabet.

### CALC-736 — XLSX export omits a worksheet verifier after ODS double hashing

- Source. `sc/source/filter/excel/excrecds.cxx` requests an OOXML hash record and a single Excel verifier. `sc/source/core/data/tabprotection.cxx` returns an empty sequence for a stored Excel verifier double-hashed with SHA-1 when the requested format is a single Excel verifier.
- Reproduction. Import `ProtecteSheet1234Pass.xlsx`, save as ODS and reopen. The password verifier has the original ODF Excel plus SHA-1 digest types. XLSX export writes `sheetProtection` but cannot emit the original Excel verifier from this representation.
- Decision. Preserve the XLSX record writer's behavior. The active workbook retains its ODF hash. No plaintext password or inverse hash is created.

### CALC-737 — Enhanced protection uses an attribute for the security descriptor

- Source. `sc/source/filter/oox/worksheetsettings.cxx` describes a discrepancy with the OOXML schemas. LibreOffice imports the `securityDescriptor` attribute written by Excel 2013. `sc/source/filter/excel/excrecds.cxx` writes the same attribute.
- Reproduction. The unchanged `enhanced-protection.xlsx` fixture supplies the descriptor as an attribute on the ranges containing A5 and A6. LibreOffice treats both ranges as non-editable and preserves the attribute in XLSX output.
- Decision. Preserve the original representation and the blocked edit result for those ranges.

### CALC-738 — Grouped multi-marks retain the originating sheet in enhanced exception checks

- Source. `ScDocument::IsSelectionEditable` in `sc/source/core/data/document.cxx` visits each selected sheet. For multi-marks, `ScTable::IsSelectionEditable` in `sc/source/core/data/table2.cxx` calls `FillRangeListWithMarks` without passing the current tab. The resulting addresses retain the original marked tab, and enhanced exception checks compare tab coordinates.
- Reproduction. Group two protected sheets that both allow edits to A2:A3 through enhanced exceptions. A simple mark passes on both sheets. Converting that same mark to a multi-mark makes the second sheet compare its allowed range with addresses on the first sheet and reject the operation.
- Decision. Preserve the originating tab during the multi-mark check. Separate block checks use the sheet being tested, as upstream does.

### CALC-739 — Leftward formula-reference motion uses the merge height as a column span

- Source. The negative horizontal branch of `moveRefByCell` in `sc/source/ui/view/tabview2.cxx` compares the old column with the merge anchor column plus `GetRowMerge() - 1`. The initial block selection uses `GetColMerge()` for horizontal extents.
- Reproduction. Place the reference endpoint at the right edge of a one-row merge spanning B2:D2 and extend toward the left. The overlap walk reaches B2, and the height-based comparison keeps that candidate instead of stepping to A2. The view then expands it back to D2 when updating the merged reference.
- Decision. Retain the row-span comparison on both axes in the formula-reference path. A regression test records the observable endpoint for a non-square merge.

### CALC-740 — A low-level matrix merge can proceed without an opening token

`ScTokenArray::MergeArray` initializes its start index to zero and counts a
row when it reaches an array row separator. A direct token sequence containing
`1`, a row separator, `2`, and an array close reaches the matrix constructor
with dimensions 1×1. The population pass writes the first value. The second
write is outside the matrix dimensions and reaches the original diagnostic
branch in `ScMatrixImpl::PutDouble`. The native compiler reports a missing
opening delimiter separately. Calc retains both behaviors.

- [Native matrix merge](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/token.cxx#L2017-L2189)
- [Native coordinate write](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/scmatrix.cxx#L515-L523)
- [Calc regression](../../apps/office/src/sc/source/core/tool/token.matrix.test.ts)

### CALC-741 — An empty matrix element is written as a formula error token

`ScCompiler::CreateStringFromMatrix` writes `#N/A` for an empty matrix
element. The literal merger accepts a missing argument and creates an empty
matrix element. A formula error token fails the merger's value-type check.
The compiler reports bad array content on that token sequence. Calc preserves
the empty element, its native spelling, and the original admission check.

- [Native matrix serialization](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/compiler.cxx#L5724-L5769)
- [Native array token admission](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/token.cxx#L2027-L2051)
- [Calc regression](../../apps/office/src/sc/source/core/tool/token.matrix.test.ts)

### CALC-742 — Headless XLSX grid visibility uses the active sheet as a document-wide setting

LibreOffice normally retains each worksheet's grid setting in its view data
and enables document-wide grid visibility when opening XLSX. In true headless
mode, LibreOffice omits view data on export and copies the active worksheet's
grid flag into the document-wide option. The upstream comment notes that this
loses the distinction between sheets that use different grid settings. The
browser uses the interactive branch and retains the independent sheet settings
through the existing view data transport.

- [Native workbook view finalization](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/viewsettings.cxx#L582-L599)
- [Native headless regression](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/qa/unit/uicalc/uicalc.cxx#L52-L72)
- [Calc interactive regression](../../apps/office/src/sc/source/ui/view/viewdata.settings.test.ts)

### CALC-743 — The Calc view reader ignores the XLSX formula display property

`ViewSettings::finalizeImport` supplies the active worksheet's `ShowFormulas`
value when it creates the spreadsheet model's view data. The Sfx controller
passes that property sequence to `ScViewData::ReadUserDataSequence`. The Calc
reader consumes `HasColumnRowHeaders` and `ShowZeroValues` but has no
`ShowFormulas` branch. Its view writer also omits that property. The XLSX
exporter writes `showFormulas` from the document options, which the live Show
Formulas command can set. Calc retains this asymmetry.

- [XLSX view data creation](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/viewsettings.cxx#L578-L605)
- [Calc view data reader](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/viewdata.cxx#L4032-L4231)
- [XLSX view export](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/excel/xeview.cxx#L297-L301)
- [Calc regression](../../apps/office/src/sc/source/ui/view/viewdata.settings.test.ts)

### CALC-744 — Duplicate external cache coordinates keep the first value

`ScExternalRefCache::Table::setCell` describes overwriting an existing
coordinate, but it calls `emplace` on the row map. An existing coordinate
therefore keeps the first token. Calc preserves first insertion when reading
duplicate cached cells from an XLSX external link part.

- [Native cache insertion](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/docshell/externalrefmgr.cxx#L274-L298)
- [Calc regression](../../apps/office/src/sc/source/filter/oox/externallinkbuffer.test.ts)

### CALC-745 — External XLSX cache values consume a single text callback

`ExternalSheetDataContext::onCharacters` writes the first character callback
for a cached value and then resets the cell type. If the parser delivers
separate character callbacks within one value element, the later chunks are
discarded. Calc follows the same callback boundary.

- [Native cache value callback](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/externallinkfragment.cxx#L65-L86)
- [Calc regression](../../apps/office/src/sc/source/filter/oox/externallinkbuffer.test.ts)

### CALC-746 — Cached external `#SPILL!` uses the `#N/A` numeric payload

The SpreadsheetML error converter recognizes `#SPILL!`, while
`BiffHelper::calcDoubleFromError` has no corresponding case. The encoded
double retains its initial `#N/A` payload. Calc preserves this mapping
for external link cache values.

- [Native SpreadsheetML error mapping](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/unitconverter.cxx#L103-L110)
- [Native numeric error encoding](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/biffhelper.cxx#L59-L75)
- [Calc regression](../../apps/office/src/sc/source/filter/oox/externallinkbuffer.test.ts)

### CALC-747 — ODF external cache serialization drops the numeric error payload

`ScXMLExport::WriteExternalRefCaches` writes an external cache double as an
ODF float with decimal text. A NaN-encoded Calc error is written as `NaN`.
`ScXMLExternalRefCellContext` parses that text as a double without an error
discriminator. The restored cache retains NaN and loses the original error
code. Calc preserves this ODF behavior.

- [Native cache float serialization](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlexprt.cxx#L5198-L5205)
- [Native cache float import](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlexternaltabi.cxx#L253-L261)
- [Calc regression](../../apps/office/src/sc/source/filter/xml/xmlexternaltabi.test.ts)

### CALC-748 — Numeric matrix text depends on the GetString overload

The context-free `ScMatrixImpl::GetString` diagnoses numeric access and
returns an empty string when the number carries no error. The overload
receiving `ScInterpreterContext` formats the number with the native input-line
formatter. `ScInterpreter::GetStringFromMatrix` uses the contextual overload,
so concatenating an external range starting with the number 5 and the literal
`!` yields `5!`. Calc retains this overload selection.

- [Native external string operands](../../vendor/libreoffice-reference/sc/source/core/tool/interpr4.cxx#L2436)
- [Native matrix string overloads](../../vendor/libreoffice-reference/sc/source/core/tool/scmatrix.cxx#L694)
- [Calc regression](../../apps/office/src/sc/source/core/tool/external-reference-formula.test.ts)

### CALC-749 — Exact horizontal and vertical matrix lookups treat blank keys differently

In exact mode, the horizontal string search compares both string cells and
blank matrix cells. The vertical search uses `MatchStringInColumns`, which
compares only string blocks. An empty search string can match an unfilled
horizontal cell, while the same blank candidate is skipped by vertical lookup.
Calc retains both paths for external cache matrices.

- [Native matrix lookup](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/interpr1.cxx#L7698-L7721)
- [Native vertical string matcher](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/tool/scmatrix.cxx#L1473-L1501)
- [Calc regression](../../apps/office/src/sc/source/core/tool/lookup-formula.test.ts)

### CALC-750 — Shared VML uses asymmetric signed length rounding

The original VML measure decoder adds 0.5 before converting to a signed
integer. It also keeps the raw EMU value when a two-character unit is
unrecognized. The shared OOXML VML converter retains these source rules.

- [Original measure conversion](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/oox/source/vml/vmlformatting.cxx#L154-L210)
- [Shared VML conversion regression](../../apps/office/src/oox/source/vml/vmlshape.test.ts)

### CALC-751 — A mistyped ODF cursor property can reuse the previous coordinate value

`ScViewDataTable::ReadUserDataSequence` extracts both cursor properties into
one signed 32-bit temporary and uses it even when extraction fails. A
mistyped row can therefore take the previous column's raw value. Column
values also narrow to signed 16 bits before Calc applies its sheet bounds.
The local typed view reader retains both source rules.

- [Original cursor property reader](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/viewdata.cxx#L610-L634)
- [Calc regression](../../apps/office/src/sc/source/ui/view/viewdata.settings.test.ts)

### CALC-752 — A rejected rename can bypass the XLSX sheet name limit

The XLSX exporter checks proposed names against a case-sensitive set.
`ScDocument::RenameTab` then compares the proposed name to existing names
using transliteration. With a sheet named `ABCDEFGHIJKLMNOPQRSTUVWXYZ12345`
followed by one named `abcdefghijklmnopqrstuvwxyz12345 extra`, the exact-case
lookup accepts the second sheet's 31-unit prefix. The document rejects the
rename, and the exporter continues with the original overlength name. It
reserves the rejected candidate and does not try a numeric suffix for that sheet.
The same failure occurs when shortening a name makes an internal apostrophe
the last character. The local exporter retains both source behaviors.

- [Source candidate lookup and export validation](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/excel/xestream.cxx#L1206-L1268)
- [Source document rename check](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/data/document.cxx#L943-L963)
- [Source sheet name validation](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/data/document.cxx#L327-L358)
- [Calc regression](../../apps/office/src/sc/source/filter/excel/xlsx-sheet-names.test.ts)

### CALC-753 — The frozen-pane export bound uses relative counts for an absolute cell

The Excel importer adds each frozen count to the sheet view's first visible
cell to obtain an absolute fixed split position. On export,
`XclExpTabViewSettings` subtracts the first origin again to obtain each
relative split count. The correction of the second pane's starting cell
then compares its absolute coordinates directly with those relative counts.
For a first visible column E, a two-column split and a second origin of B,
the output starts the second pane at C although the absolute freeze boundary
is G. The local exporter preserves these calculations. The pinned
`freezePaneStartCell.xlsx` regression starts at A1 and retains its expected
F11 correction. Excel's handling of the non-A1 example has not been tested.

- [Original worksheet view import](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/oox/viewsettings.cxx#L374-L387)
- [Original XLSX pane export](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/excel/xeview.cxx#L330-L356)
- [Calc regression](../../apps/office/src/sc/source/ui/view/viewdata.settings.test.ts)

### CALC-754 — ODF view settings read sheet group membership and omit it on save

`ScViewDataTable::ReadUserDataSequence` applies `TableSelected` to the
live tab marks. The corresponding `WriteUserDataSequence` emits cursor,
pane, zoom and grid properties for the sheet and omits `TableSelected`.
As a result, a group read from view settings is reduced to the active
sheet after saving and reopening through this ODF settings path. The
browser implementation preserves this reader/writer asymmetry. XLSX
persists the group through its own `tabSelected` attributes.

- [ODF view settings writer](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/viewdata.cxx#L528-L608)
- [Native TableSelected reader](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/viewdata.cxx#L714-L719)
- [Calc regression](../../apps/office/src/sc/source/ui/view/viewdata.settings.test.ts)

### CALC-755 — Worksheet print annotations use different OOXML values on read and write

The original worksheet page settings importer enables Calc's print-annotations
item for `cellComments="asDisplayed"`. The exporter writes that same native
item as `cellComments="atEnd"`. Importing the exported value therefore leaves
the item off. The browser filter keeps both source decisions.

- [Import interpretation](../../vendor/libreoffice-reference/sc/source/filter/oox/pagesettings.cxx)
- [Export attribute](../../vendor/libreoffice-reference/sc/source/filter/excel/xepage.cxx)

### CALC-756 — XLSX dynamic header/footer height can come from the last exported variant

The XLSX importer calculates the maximum story height across the enabled
odd, even and first-page text. The exporter calls its text converter in
that same variant order, and every conversion replaces the stored height.
For a dynamic header or footer, the XLSX body margin uses the last separately
converted variant's height plus the shared body distance. A later shorter
or empty variant can therefore reduce the body margin. The exporter retains
the original ordering and height calculation.

- [Original import height and body distance](../../vendor/libreoffice-reference/sc/source/filter/oox/pagesettings.cxx)
- [Original worksheet export sequence](../../vendor/libreoffice-reference/sc/source/filter/excel/xepage.cxx)

### CALC-757 — A path-only XLSX header field can acquire a filename on round trip

LibreOffice imports bare `&Z` as the full document location. It also consumes
the trailing `&F` in a consecutive `&Z&F` pair because this XLSX import path
does not retain a separate path-only field. The exporter can write a native
path-only field as `&Z`, but writes the full-location field as `&Z&F`.
Calc retains that normalization. A path-only ODF field can still export as
`&Z` before the resulting XLSX is reopened.

- [Header/footer token import](../../vendor/libreoffice-reference/sc/source/filter/oox/pagesettings.cxx)
- [Native filename field export](../../vendor/libreoffice-reference/sc/source/filter/excel/xehelper.cxx)

### CALC-758 — A built-in XLSX name can return with the Calc prefix

Import converts `_xlnm.Database` to `Excel_BuiltIn_Database`. On export, the
native name manager reuses a built-in record only when a matching record
already exists and its formula matches. A database name with a deleted
reference in `tdf58243.xlsx` has no such record and is exported with the
Calc prefix. The browser export preserves that spelling and writes the
original invalid reference as the OOXML `#REF!` token.

- [Calc name creation during XLSX import](../../vendor/libreoffice-reference/sc/source/filter/oox/defnamesbuffer.cxx)
- [Native name matching and export](../../vendor/libreoffice-reference/sc/source/filter/excel/xename.cxx)

### CALC-759 — MINIFS and MAXIFS confuse finite extrema with no match

The original MINIFS result uses `double::max()` as its uninitialized
minimum and returns zero when that sentinel remains. MAXIFS does the same
with `double::lowest()`. A matched value equal to the relevant finite
sentinel therefore also returns zero. Calc preserves those strict
comparisons in the scalar worksheet-range path.

- [Original conditional aggregate wrappers](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx)
- [Conditional aggregate regression](../../apps/office/src/sc/source/core/tool/interpr1.conditional.test.ts)

### CALC-760 — XLSX comparison rules lose stop-if-true during realization

The native OOXML rule model reads `stopIfTrue` with a default of false and
compares it during deduplication. The ordinary comparison/formula realization
constructs a Calc condition entry without that flag. The cell style query
returns the style from the first matching entry. The represented Calc path
preserves that evaluation order and does not serialize the flag back into a
comparison rule. Whether the import is expected to retain Excel's style
composition for these rules needs separate upstream review.

- [Original rule model and realization](../../vendor/libreoffice-reference/sc/source/filter/oox/condformatbuffer.cxx)
- [Original first-match style query](../../vendor/libreoffice-reference/sc/source/core/data/conditio.cxx)

### CALC-761 — A conditional comparison can treat a formula error as zero

The original condition obtains an ordinary formula value via `IsValue()`
and `GetValue()`. The legacy value classifier admits error results and
`GetValue()` returns zero on a formula error. An ordinary equality rule
against zero can therefore match a cell containing a division-by-zero
formula. The same conversion applies to formula operands in comparison
rules. This behavior is retained and tested.

- [Original conditional comparison and formula dispatch](../../vendor/libreoffice-reference/sc/source/core/data/conditio.cxx)
- [Original formula value accessor](../../vendor/libreoffice-reference/sc/source/core/data/formulacell.cxx)
- [Conditional comparison regression](../../apps/office/src/sc/source/core/data/conditio.entry.test.ts)

### CALC-762 — OFFSET narrows columns before checking sheet bounds

The original OFFSET adds the signed32 column delta to the starting column,
narrows the result to `SCCOL`, then checks whether that column is valid.
In the native two's-complement build, adding 65,536 to column A therefore
wraps back to column A. The implemented formula keeps that ordering.
The native OOXML writer also changes a literal first argument such as
`OFFSET(9,1,0)` to a deleted reference on export, which can change the
error observed after reopening the formula.

- [Original reference arithmetic](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx)
- [Original OOXML token export](../../vendor/libreoffice-reference/formula/source/core/api/FormulaCompiler.cxx)
- [OFFSET regressions](../../apps/office/src/sc/source/core/tool/interpr1.reference.test.ts)

### CALC-763 — EDATE bounds its initial year estimate before calendar resolution

The Analysis add-in rejects a normalized day number when integer division
by 365 exceeds the signed16 year maximum. The estimate ignores leap days.
Consequently, some dates within the representable year range, including
31 December 32767, are rejected before the date can be resolved. Calc
preserves this check.

- [Original add-in date conversion](../../vendor/libreoffice-reference/scaddins/source/analysis/analysishelper.cxx)
- [EDATE regressions](../../apps/office/src/sc/source/core/tool/interpr1.reference.test.ts)

### CALC-764 — Color-scale equality only traverses the left operand

`ScColorScaleFormat::IsEqual` compares resolved numeric thresholds, types
and RGB colors in order. It reads a stop from the right operand for every
stop on the left, without first comparing the counts. A two-stop scale can
therefore compare equal to a matching prefix of a three-stop scale. In the
reverse direction, a matching prefix reaches an out-of-bounds read. Calc
retains the defined prefix comparison and returns false when the required
stop is absent.

- [Original color-scale equality](../../vendor/libreoffice-reference/sc/source/core/data/colorscale.cxx)
- [Calc color-scale owner](../../apps/office/src/sc/source/core/data/colorscale.ts)

### CALC-765 — Empty text becomes a numeric criterion for numeric cells

`ScConditionEntry::IsValid` uses the numeric operand when the stored
string is empty. With an explicit empty string and the original numeric
default of zero, a numeric value such as 10 matches a contains-text rule
while 153.6 does not. Calc preserves this behavior and the separate
case-insensitive text matching path for string cells.

- [Original condition evaluator](../../vendor/libreoffice-reference/sc/source/core/data/conditio.cxx)
- [Quoted and numeric criteria regressions](../../apps/office/src/sc/source/filter/oox/condformatbuffer.text.test.ts)

### CALC-766 — Last-week date rules include eight days on Sunday

`ScCondDateFormatEntry::IsValid` uses an inclusive interval from eight days
ago through yesterday when the current day is Sunday. On other weekdays,
the last-week interval spans seven days. The Sunday branch therefore
includes the preceding Saturday as well as the prior Sunday through
Saturday. Calc preserves the original boundaries.

- [Original date rule evaluator](../../vendor/libreoffice-reference/sc/source/core/data/conditio.cxx)
- [Calc date-rule boundary tests](../../apps/office/src/sc/source/filter/oox/condformatbuffer.date.test.ts)

### CALC-767 — Extended conditional rule order can change when ranges match

`ExtConditionalFormattingContext` sorts the extended condition models by
priority and retains the prior order of its parallel priority vector.
When an ordinary conditional group has the same range list,
`CondFormatBuffer::finalizeImport` reads both lists by index. An
out-of-order extended group can therefore associate a rule with another
rule's priority. Calc preserves the original import order and pairing.

- [Original extension parser](../../vendor/libreoffice-reference/sc/source/filter/oox/extlstcontext.cxx)
- [Original priority merge](../../vendor/libreoffice-reference/sc/source/filter/oox/condformatbuffer.cxx)

### CALC-768 — ODS drops the XLSX distinction for formula-backed text conditions

Extended SpreadsheetML stores the original text criterion as a formula.
The ODS condition import reconstructs a plain condition with the same
formula and retains its Calc evaluation. A subsequent XLSX export selects
the ordinary text rule serializer, which emits an empty criterion if
the formula begins with a reference. Calc preserves these original
sequences for the two file formats.

- [Original ODS condition reconstruction](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcondformat.cxx)
- [Original plain XLSX text condition export](../../vendor/libreoffice-reference/sc/source/filter/excel/xecontent.cxx)

### CALC-769 — Extended differential style indices restart on each sheet

`StylesBuffer::createExtDxf` appends to a workbook's extension vector,
while `CondFormatBuffer::finalizeImport` resets the extension style index
after each sheet. Later sheets can therefore read earlier sheets'
extended differential styles by index. Calc preserves the workbook
vector and sheet-local index lifetime.

- [Original workbook differential styles](../../vendor/libreoffice-reference/sc/source/filter/oox/stylesbuffer.cxx)
- [Original sheet finalization](../../vendor/libreoffice-reference/sc/source/filter/oox/condformatbuffer.cxx)

### CALC-770 — An unresolved parent falls back to the first style in the family

`XMLPropStyleContext::Finish` clears a parent name absent from the style
family. Calc's `ScStyleSheet::SetParent` then takes the first style in
the family when lookup fails, unless that would make the style its own
parent. The result depends on the family contents and iteration order.
Calc keeps this fallback and exercises it through the named-style ODS
import and export path.

- [Original XML style parent resolution](../../vendor/libreoffice-reference/xmloff/source/style/prstylei.cxx#L448)
- [Original Calc parent assignment](../../vendor/libreoffice-reference/sc/source/core/data/stlsheet.cxx#L110)

### CALC-771 — A currency value does not turn a General format into currency

In `ScXMLImport::SetType`, a currency code can replace the symbol of
an existing currency format. The override requires both the imported
and the current currency symbol to be nonempty. A currency-typed
cell with a General format therefore keeps General and exports as a
float. The ODS regression exercises both this case and the successful
replacement of an existing symbol.

- [Original value-type and currency checks](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlimprt.cxx#L898)

### CALC-772 — Numeric ODF durations can end without a component

The floating-day branch of `sax::Converter::convertDuration` succeeds
when it reaches the end of the source after the duration marker, including
when the last numeric component has no unit. A bare `PT` returns zero and
`PT1H99` returns one hour. Calc uses this numeric overload for
`office:time-value`.

- [Original floating duration scanner](../../vendor/libreoffice-reference/sax/source/tools/converter.cxx#L1080)

### CALC-773 — UNO StandardFormat differs from the formatter's standard flag

The `StandardFormat` property in the pinned number formats service
checks whether the key is the first in its language's format block. Other
builtin entries can be standard in `SvNumberformat::IsStandard` and
still return false to UNO. The ODS importer uses the UNO result when
choosing whether a value type may override the format. The short date
fixture exercises this distinction through import and subsequent editing.

- [Original UNO property](../../vendor/libreoffice-reference/svl/source/numbers/numfmuno.cxx#L695)
- [Original ODS format selection](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlimprt.cxx#L897)

### CALC-774 — A pending ODF cell range can use the following row's default style

`ScXMLTableRowContext` sets the current row's default before reading any
cells on that row. `ScMyStylesImportHelper` resolves an unstyled pending
range using the row default in effect when it flushes that range. The
first range of a new row can therefore cause a preceding row's cells
to receive the new row's style. Calc preserves this timing even when
the two ranges differ in their ODF value types.

- [Original row context](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlrowi.cxx#L97)
- [Original pending style application](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLStylesImportHelper.cxx#L230)

### CALC-775 — A declared column default can cross the declaration boundary

When an unstyled range starts within the declared columns and extends
beyond them, `AddDefaultRange` applies the final declared style through
the end of the range. A separate range starting beyond the declared
columns receives no default style or style-driven number-format
override from this path. Calc follows both original branches.

- [Original column fallback loop](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLStylesImportHelper.cxx#L240)

### CALC-776 — A repeated ODF formula is installed only at the first position

`ScXMLTableRowCellContext::AddFormulaCell` warns when the cell or row is
repeated and still inserts just one formula at the original address.
The repeated shape advances the cursor, while later ordinary cells
continue to honor their own repetition.

- [Original formula position admission](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcelli.cxx#L1431)

### CALC-777 — A blank matrix result can be stored as a numeric zero

An ODF member of a formula matrix can contain a numeric zero and an
empty text paragraph even when its visible result is blank. Calc
restores the empty-display flag and retains the member's reference to
the matrix master. The original matrix fixture checks this alongside
the cached error cases.

- [Original matrix fixture assertions](../../vendor/libreoffice-reference/sc/qa/unit/subsequent_filters_test.cxx#L786)
- [Original formula cache lexical recovery](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcelli.cxx#L1495)

### CALC-778 — Equal FREQUENCY cutoffs can exchange their result positions

The original numeric sort retains the source index of each cutoff but can
reorder equal values during partitioning. For sufficiently long sequences
it also swaps a random pair before partitioning. Since the cumulative
scan assigns the entire count to the first sorted instance of a duplicate
cutoff, equal input cutoffs can receive different counts depending on their
sort order. Calc preserves the original partitioning and pre-sort swaps.

- [Original numeric sort](../../vendor/libreoffice-reference/sc/source/core/tool/interpr3.cxx#L4606)
- [Original bin scan](../../vendor/libreoffice-reference/sc/source/core/tool/interpr5.cxx#L1883)

### CALC-779 — Hide counts selected hidden sheets against the visible minimum

`GetStateTable` and `HideTable` compare the number of visible sheets with
the entire sheet selection. Select Sheets permits a selection containing
both visible and hidden sheets. Hide can therefore be disabled even when
hiding the visible members would leave another sheet visible. Calc keeps
the original comparison.

- [Original Hide availability](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)
- [Original Hide execution](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx)

### CALC-780 — The tab color dialog records the previous color

`DoTableBackgroundDialog` applies the chosen color and appends the old
active sheet's color to the completed request. Typed slot execution
interprets that item as the color to apply. Calc preserves both values at
their respective request boundaries.

- [Original tab color dispatch and response](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)

### CALC-781 — A named Show request can record an already-visible sheet

`ShowTable` records every resolved name in its visibility undo action,
including a name that was already visible. The Show dialog lists hidden
sheets only, while the typed name argument can address a visible sheet.
Undoing that typed request can hide the previously visible sheet. Calc
preserves the original name lookup and history recording.

- [Original Show execution](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx)
- [Original visibility undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx)

### CALC-782 — Freeze can mark a document modified without adding a pane

The desktop `FreezeSplitters(true)` path marks the document modified
before computing the boundary. At the first visible cell, Freeze Panes
can leave both axes unsplit while still changing the modified state. The
desktop command preserves this ordering.

- [Original freeze and modified state](../../vendor/libreoffice-reference/sc/source/ui/view/tabview.cxx)

### CALC-783 — Show Details reveals the gaps between selected groups

`ShowMarkedOutlines` finds the first and last endpoints among the groups
fully contained in the marked range. It then shows the entire span between
those endpoints. Rows or columns that were hidden manually in a gap can
therefore become visible. Calc preserves the span and keeps filtered rows
hidden.

- [Original marked outline expansion](../../vendor/libreoffice-reference/sc/source/ui/docshell/olinefun.cxx)

### CALC-784 — Adjacent outline groups can emit an empty print-title wrapper

When a print title continues across two adjacent groups on the same axis,
the exporter closes the first group and immediately reopens the title.
It closes that title again before opening the next group. The two calls
emit an empty header wrapper at the common boundary. That wrapper leaves
the existing print title unchanged on import. Calc preserves this ordering
for both axes.

- [Original group and header export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)
- [Original column header import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcoli.cxx)
- [Original row header import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlrowi.cxx)

### CALC-785 — ODS column wrappers can omit the last sheet column

`GetCurrentColCount` caps the next column position at `MaxCol`. The group
and title contexts subtract one after obtaining that position, which limits
their final inclusive interval to `MaxCol - 1`. Individual column records
can still apply geometry to `MaxCol`. Calc preserves both results.

- [Original cursor accessor](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlsubti.cxx)
- [Original column wrapper import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcoli.cxx)

### CALC-786 — An empty leading ODS row wrapper can include the first row

Before the first row, the position used when opening a wrapper is `-1`.
The context adds one to obtain a start at zero. The closing accessor
returns zero for the same cursor position, so an empty leading title or
group can commit a one-row interval. Calc preserves both cursor readings.

- [Original row cursor accessor](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlsubti.hxx)
- [Original row wrapper import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlrowi.cxx)

### CALC-787 — ODS cell date fields use the current date after reopening

The cell date-field importer constructs a default `SvxDateField` and
ignores the stored `text:date-value` and displayed text. The exporter
writes today's date with the `N2` data-style reference. Calc preserves
the dynamic field and the original attribute behavior.

- [Original date field import](../../vendor/libreoffice-reference/sc/source/filter/xml/celltextparacontext.cxx)
- [Original edit-field export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

The [Calc field API](../../vendor/libreoffice-reference/sc/source/ui/unoobj/fielduno.cxx#L819)
also stores a fixed-date flag and a date value. The
[cell field evaluator](../../vendor/libreoffice-reference/sc/source/core/tool/editutil.cxx#L260)
uses the system date for every date field, including fields whose API
reports that they are fixed. Calc preserves this evaluation.

### CALC-788 — Signed ODS first page numbers narrow into an unsigned Calc item

The ODF handler accepts a signed 16-bit value after saturation. Calc's page
style setter stores that value in an unsigned item, so `-2` becomes `65534`
in the item set and appears as `-2` again through the signed export property.
Calc preserves both conversions.

- [Original first page number handler](../../vendor/libreoffice-reference/xmloff/source/style/PageMasterPropHdlFactory.cxx)
- [Original Calc page style setter and getter](../../vendor/libreoffice-reference/sc/source/ui/unoobj/styleuno.cxx)

### CALC-789 — A missing ODS settings element and a new Calc document select different search modes

Calc creates a new spreadsheet with wildcard matching enabled. The ODS
spreadsheet body nevertheless initializes the calculation settings at end
of import when the element is absent. This selects the historical ODF
regular expression default. The ODS exporter writes both search attributes
for a newly created spreadsheet, and omits them for the ODF default.

- [Original ODS default initialization](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlbodyi.cxx)
- [Original regex default and wildcard precedence](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLCalculationSettingsContext.cxx)
- [Original calculation settings export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

### CALC-790 — ODS iteration steps and two-digit year can wrap

The iteration child reads signed 32-bit steps with the fast attribute
integer parser before Calc's options setter narrows to unsigned 16 bits.
For example, `65537tail` yields a count of one. The two-digit year uses
the SAX number converter and separately narrows to unsigned 16 bits, so
`-1` becomes `65535`. Both values can be exported even when iteration is
disabled. Calc preserves the original conversions and export conditions.

- [Original iteration and year import conversions](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLCalculationSettingsContext.cxx)
- [Original iteration count setter](../../vendor/libreoffice-reference/sc/source/ui/unoobj/optuno.cxx)
- [Original calculation settings export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

### CALC-793 — Named argument admission depends on the last recognized member

- Upstream: `sfx2/source/appl/appuno.cxx`, `TransformParameters`, complex
  formal argument with individually named members.
- Observation: the loop replaces the conversion status for each recognized
  member. A trailing malformed member suppresses the assembled item even
  after earlier members converted. The same malformed member listed before
  a valid member can leave the assembled item admitted, with defaults for
  the member that failed. Unrecognized names do not change that status.
- Writer preserves this ordering for the represented `SearchItem.*` members
  of `.uno:ExecuteSearch`. This observation applies to the shared Sfx
  source. Calc-side dispatch was not changed in this checkpoint.

### CALC-794 — Failed aggregate SearchItem conversion retains successful writes

- Upstream: `svl/source/items/srchitem.cxx`, `SvxSearchItem::PutValue`,
  member zero with a thirteen-property sequence.
- Observation: each successfully converted property updates the item
  before the source counts the distinct successful names. A duplicate or
  malformed entry may make the function return false after changing the
  other properties.
- The shared item preserves the mutation order. The Writer dispatcher
  admits an aggregate argument only when conversion reports success.

### CALC-795 — An assertion can produce the empty region-end match described as a dollar anchor

- The shared `i18npool/source/search/textsearch.cxx` regular-expression
  backend describes a retained zero-length region-end match as a dollar
  anchor. Its conditions check only the match offsets.
- With transparent bounds, `(?=y)` matches at offset 1 in `xy` over the
  region from 0 to 1. The native ICU binding retains that empty match in
  both directions. See WRITER-709 for the corresponding Writer finding.

### CALC-796 — A complex-only regex can use the previous non-regex key

- The shared `i18npool/source/search/textsearch.cxx` regular-expression
  preparation can choose the stored complex key `sSrchStr2`, even though regex
  setup does not populate that key. Reusing the search object can retain the
  previous non-regex complex key.
- The shared search owner preserves the pattern selection and skips the regex
  second pass. See WRITER-710 for the original source path and behavior.

### CALC-797 — EditEngine Replace All can revisit a zero-width paragraph-end match

- In `editeng/source/editeng/impedit4.cxx`, the Replace All loop starts its
  next search at the position returned by insertion. `ImpSearch` accepts a
  successful zero-width match from the shared text search.
- For a paragraph-end assertion and nonempty replacement, the new insertion
  position can be the new paragraph end, allowing the same assertion to match
  again. An empty replacement can leave the position unchanged. The port
  retains the source loop. This finding follows from the source branches and
  has not been exercised as an unbounded native operation.

### CALC-798 — A1 repeat fields can reject their own absolute spelling

The repeat parser counts the leading dollar sign against its endpoint
length limit. A row such as `12345` is accepted and displayed as
`$12345`, which the same dialog then rejects. The same mismatch affects
three-letter columns. Calc preserves the parser limits and absolute
display.

- [Original A1 repeat parsing and formatting](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/areasdlg.cxx)

### CALC-799 — A trailing repeat-range separator accepts one endpoint

The repeat parser accepts `1:` as row 1 because it validates the last
endpoint only when the trailing buffer is nonempty. A leading separator
or multiple separators are rejected. Calc preserves this spelling.

- [Original repeat range parsing](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/areasdlg.cxx)

### CALC-800 — Print-range undo omits removed sheet-local names

Replacing the print area removes sheet-local names flagged as print
areas. The undo snapshot records explicit areas, the entire-sheet flag
and repeat titles, so undo restores those settings and leaves the names
removed. Calc preserves these snapshot contents.

- [Original print range change](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx)
- [Original name removal and print snapshot](../../vendor/libreoffice-reference/sc/source/core/data/table1.cxx)

### CALC-801 — Fit-to-width and height compares the current width twice

The Sheet tab's scaling output compares the current width against both
saved dimensions. With default-backed items and an unchanged scaling
mode, a height-only edit can therefore be skipped when the saved
dimensions match. Different saved dimensions can also cause an
unchanged pair to be emitted. Calc uses the original comparison.

- [Original Sheet scaling item output](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/tptable.cxx)

### CALC-802 — Unchecked fit dimensions can reset a different scaling mode

The Sheet tab checks whether both fit-dimension fields are disabled
when it collects settings, even if another scaling mode is selected.
After unchecking both dimensions, selecting a specific total page count
can still restore percentage scaling at 100%. Calc preserves that
condition.

- [Original Sheet tab item-set collection](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/tptable.cxx)

### CALC-803 — Standalone header/footer dialog ignores separate first-page content

The standalone `SID_HFEDIT` resource choice reads the flags for sharing left
and right content. When both sections share sides, the standalone editor
can omit first-page content even if Page Style enables a separate first
page. Calc preserves the same resource choice. The nested editor opens the
first-page variant based on the checkbox in Page Style.

- [Original standalone resource selection](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh4.cxx)
- [Original nested resource selection](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/tphf.cxx)

### CALC-804 — File fields can leave the preset selection stale

The file field menu inserts Title, File Name or Path/File Name without
updating the preset selection. The adjacent field buttons mark the edited
content as customized. Calc preserves the file menu behavior.

- [Original header/footer field handlers](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/scuitphfedit.cxx)

### CALC-805 — Reset can retain edits to a previously empty variant

The content editor returns immediately when the original item set contains
no header or footer item for the active page variant. Reset can therefore
retain newly entered text in a first-page variant with no saved content.
Calc preserves the same item-state check.

- [Original header/footer Reset](../../vendor/libreoffice-reference/sc/source/ui/pagedlg/scuitphfedit.cxx)

### CALC-806 — Quick text conditions wrap literal input without escaping quotation marks

The quick conditional-format editor encloses a text operand in quotation
marks before passing the result to the formula compiler. It leaves embedded
quotation marks untouched, so literal input containing a quotation mark can
change the resulting formula text. Calc preserves that construction.

- [Original quick conditional-format accept handler](../../vendor/libreoffice-reference/sc/source/ui/condformat/condformateasydlg.cxx)

### CALC-807 — A named expression can acquire a range classification from one reference token

Manual name admission assigns the absolute position or area flag from the
first reference token. The expression can include other tokens, such as an
arithmetic operator or another reference. Calc preserves first-reference
classification for manual entry and checks the actual token array when
resolving a navigable range.

- [Original ScRangeData::CompileRangeData](../../vendor/libreoffice-reference/sc/source/core/tool/rangenam.cxx)

### CALC-808 — Moving an unchanged name can collide with an existing scope entry

Manage Names performs the duplicate-name check when the spelling changes.
Moving a name with the same spelling into a scope that already contains it
can remove the original definition while the existing destination definition
remains. The browser keeps the source change in the draft until confirmation
and includes it in the manager's single Undo action.

- [Original ScopeChanged and NameModified handlers](../../vendor/libreoffice-reference/sc/source/ui/namedlg/namedlg.cxx)

### CALC-809 — Cancel in Create Names keeps names processed before the conflict

The Cancel response to a replacement prompt stops the remaining header and
corner labels. The source still installs the names already added to its draft.
The browser follows that behavior and records the resulting scope as one undo
action.

- [Original CreateOneName and CreateNames](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx)

### CALC-810 — Right-edge row labels can suggest overlapping data

For a row label range spanning more than one column at the sheet's right
edge, the source default data range ends just before the last column. This
can overlap the rest of the label range until the data range is adjusted on
Add. Calc preserves the source default and subsequent adjustment.

- [Original SetColRowData and AdjustColRowData](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/crnrdlg.cxx)

### CALC-811 — Calculate options can replace a Formula page recalculation request

The Formula item requests recalculation when conversion or string-reference
settings change. If the same Options submission also returns a Calculate
item, Calc replaces that request with the Calculate comparison. Date base
and automatic label lookup are absent from that comparison. Calc preserves
the source ordering and recalculation conditions.

- [Original ScModule::ModifyOptions](../../vendor/libreoffice-reference/sc/source/ui/app/scmod.cxx)

### CALC-812 — Formula to Value can record an empty undo action

The source operation records its TableValues snapshot and marks the document
modified even when an editable selection contains no formulas. The core
conversion leaves the snapshot empty in that case. Calc preserves the same
command and undo behavior for an editable selection.

- [Original conversion operation](../../vendor/libreoffice-reference/sc/source/ui/operation/ConvertFormulaToValueOperation.cxx)
- [Original column conversion and empty-result check](../../vendor/libreoffice-reference/sc/source/core/data/column4.cxx)

### CALC-813 — Formula preview reparses a standalone label

The source quick-help evaluator encloses a standalone column or row label
in parentheses and compiles it again so it acts as a range. The source
marks the resulting text with an ellipsis, which prevents Enter from
pasting the result into the draft. Calc preserves the reparse and the
associated insertion restriction.

- [Original formula preview helper](../../vendor/libreoffice-reference/sc/source/ui/app/inputhdl.cxx)

### CALC-814 — Text Import can report failure after inserting some cells

When multiline clipboard text overflows the sheet, the source keeps the
portion that fits and reports that the clipboard contents could not be
pasted. The source marks this case with an overflow TODO and notes that the
user can undo the partial insertion. Calc preserves the partial insertion,
error message and Undo action.

- [Original clipboard Text Import completion](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun5.cxx#L793)

### CALC-815 — Paste Only Numbers stores result errors as tokenless formulas

Copying an erroneous formula as a number creates a formula cell with no
formula tokens. Calc sets both the compiler error and the result error to
carry the cached error through the clipboard. The source setter marks this
dual use of the compiler error as a FIXME. Calc preserves the tokenless cell
and both error fields across Paste, Undo and Redo.

- [Original clipboard error conversion](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L1405)
- [Original hard formula error setter](../../vendor/libreoffice-reference/sc/source/core/data/formulacell.cxx#L2785)

### CALC-816 — Transpose rotates only the first endpoint of an external range reference

The source token iterator admits both local and external range references.
The formula cell recognizes only the local double-reference token when
deciding to rotate a second endpoint. Calc preserves that distinction in
the reference transformation.

- [Original formula clipboard reference rotation](../../vendor/libreoffice-reference/sc/source/core/data/formulacell.cxx#L3934)
- [Original reference token iterator](../../vendor/libreoffice-reference/formula/source/core/api/token.cxx#L1761)

### CALC-817 — The Paste Special All checkbox can reopen unchecked

The source saves the All checkbox to the registry on confirmation. Its
in-memory previous-content mask stores the individual checkboxes without
the full All flag. Later openings in the same session use that mask, so
All can reopen unchecked even after the previous paste used it. Calc
preserves the session behavior.

- [Original Paste Special preference and content mask handling](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/inscodlg.cxx#L204)

### CALC-818 — A disjoint mark can make Text to Columns use the cursor cell

The source checks for a multi-mark inside its simple-mark branch. A
selection stored entirely as a multi-mark reaches the cursor branch and
can process the active cell alone. Calc preserves that behavior for
command availability and execution.

- [Original Text to Columns range selection](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh2.cxx#L76)

### CALC-819 — Moving merged contents can retain only the first rich-text cell

The source collects the formatted text of every cell and separately saves the
first rich-text cell. When the anchor has no display text and a rich-text cell
was found, the source installs that edit object. The other collected values
never reach the anchor even though the covered cells have been cleared. Calc
preserves the same branch, including the rich-text object and its fields.

- [Original merge contents routine](../../vendor/libreoffice-reference/sc/source/core/data/documen3.cxx#L2056)

### CALC-820 — Redo can retain contents that Merge Cells initially emptied

The merge history stores whether contents were moved to the anchor. It does
not retain the separate choice to empty the covered cells. Undo restores
those values. Redo reapplies the merge attributes and only repeats the move
operation when that flag was set. Calc preserves the resulting hidden values.

- [Original merge operation](../../vendor/libreoffice-reference/sc/source/ui/operation/MergeCellsOperation.cxx)
- [Original merge history](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L671)

### CALC-821 — An API merge across multiple occupied cells can do nothing

The source only executes a merge that needs a content decision in the
interactive dialog callback. The API guard skips that callback even when
the caller supplies the typed MoveContents argument. Calc preserves the
no-op for the native view command. The direct document operation accepts
an explicit content policy.

- [Original merge view dispatch](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1273)

### CALC-822 — Grouped split expansion only repeats when the last sheet expands it

The source overwrites the loop's expansion flag while visiting each selected
sheet. An earlier sheet can enlarge the rectangle and a later sheet can
clear the flag, so the enlarged rectangle may never be rescanned on the
earlier sheet. Calc keeps the same loop and tab traversal.

- [Original split view dispatch](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1360)

### CALC-823 — The current cell style can ignore the unallocated end of a selection

The native range and disjoint-selection queries only inspect allocated
columns. A marked range containing a styled cell and implicit Default cells
in unallocated columns can therefore report the styled cell's style. The
single-cursor query resolves Default when the cursor moves into that same
unallocated area. Calc preserves both results for the Styles menu.

- [Original area and selection queries](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L3165)
- [Original cursor and selection dispatch](../../vendor/libreoffice-reference/sc/source/ui/view/viewfunc.cxx#L1555)

### CALC-824 — A password prompt can record sheet unprotection without changing protection

The callback for the original no-argument sheet command completes the
copied request with a false protection item after the prompt, including
when the password is incorrect or the prompt was canceled. The sheet
changes only after successful verification. Calc preserves the request
completion and the unchanged sheet state in those cases.

- [Original password prompt callback](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh3.cxx#L301)

### CALC-825 — Grouped Protect Sheet history can discard previous protection

Protect Sheet applies the new configuration to the entire selected tab
group. Its history owns the newly applied configuration, and Undo clears
the protected state on those tabs. A previously protected member of the
group therefore loses its original settings when that action is undone.
Calc preserves the source operation and its history.

- [Original grouped protect operation](../../vendor/libreoffice-reference/sc/source/ui/view/viewfunc.cxx#L2805)
- [Original sheet protection history](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx#L1355)

### CALC-826 — Select Unprotected Cells can include a cell that rejects input

The original unlocked-range scan checks the Protected item flag. The
input editability test also treats Hide All as protection on a protected
sheet. The command can therefore mark a cell whose Protected flag is
clear and whose Hide All flag is set, while input still rejects edits.
Calc preserves both predicates.

- [Original unlocked range scan](../../vendor/libreoffice-reference/sc/source/core/data/column4.cxx#L913)
- [Original protected attribute predicate](../../vendor/libreoffice-reference/sc/source/core/data/attarray.cxx)

### CALC-827 — Select Unprotected Cells omits unlocked default-column tails

The original command scans only allocated columns. If the shared default
column carries an unlocked run, its implicit instances in later columns
are absent from the selection. Calc preserves the allocation boundary.

- [Original sheet selection traversal](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L2047)

### CALC-828 — A localized Number format can appear checked without toggling to General

The Number shortcut checks the built-in table offset for its checked state.
Its execute handler compares the full key with 4. On a noninitial language
block the button can therefore stay checked after repeated use. Calc retains
both checks.

- [Original Number state](../../vendor/libreoffice-reference/sc/source/ui/view/formatsh.cxx#L1942)
- [Original Number command](../../vendor/libreoffice-reference/sc/source/ui/view/formatsh.cxx#L273)

### CALC-829 — The Time shortcut omits the end-input step

The Time shortcut applies its category while the active cell edit is still
open. Other category shortcuts close the edit before applying their formats.
Calc preserves the Time shortcut's omission from the end-input switch.

- [Original input termination and Time case](../../vendor/libreoffice-reference/sc/source/ui/view/formatsh.cxx#L247)

### CALC-830 — The number format category of a selection can depend on its shape

Each contiguous marked run is checked for a uniform format key. A run with
different keys is classified as General, even when both formats belong to
the same category. Separate runs with the same formats can still produce
that category. Calc preserves the range lookup and category aggregation.

- [Original category aggregation](../../vendor/libreoffice-reference/sc/source/ui/view/formatsh.cxx#L2093)
- [Original column format lookup](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L362)

### CALC-831 — A mixed number category can show General without applying it

The panel clears its category selection for an invalid state and resets its
cached category to index 0. Selecting General then changes the visible
selection, but the handler sees the cached index 0 and sends no command.
Calc retains the original comparison and the displayed selection.

- [Original category change handler](../../vendor/libreoffice-reference/sc/source/ui/sidebar/NumberFormatPropertyPanel.cxx#L86)
- [Original mixed category update](../../vendor/libreoffice-reference/sc/source/ui/sidebar/NumberFormatPropertyPanel.cxx#L214)

### CALC-832 — Number Format options ignore an unterminated final field

The format shell assigns each option when it finds a comma. A missing
trailing comma leaves the corresponding option at its zero default.
The normal sidebar builds the terminated string, and a direct native
request retains the same parsing rule.

- [Original native request parser](../../vendor/libreoffice-reference/sc/source/ui/view/formatsh.cxx#L410)
- [Original sidebar options request](../../vendor/libreoffice-reference/sc/source/ui/sidebar/NumberFormatPropertyPanel.cxx#L108)

### CALC-833 — The cell popup contains an unmatched default-style command

The cell popup declares `.uno:DefaultCellStylesmenu`. The Calc command
catalogue registers `.uno:DefaultCellStyles`. Calc retains the original
popup identifier and records its missing registration in the resource
disposition.

- [Original cell popup](../../vendor/libreoffice-reference/sc/uiconfig/scalc/popupmenu/cell.xml#L45)
- [Original Calc command catalogue](../../vendor/libreoffice-reference/officecfg/registry/data/org/openoffice/Office/UI/CalcCommands.xcu#L3005)

### CALC-834 — Conditional rank percentages truncate before admitting a tie group

Calc computes the number of eligible values by truncating the numeric
population times the percent divided by 100. A small nonzero percentage
can therefore select zero values. Once a tied value enters the selected
range, its entire group matches, even when the result exceeds the requested
count. The ODS rule keeps the original operand and evaluation.

- [Original rank and percentage conditions](../../vendor/libreoffice-reference/sc/source/core/data/conditio.cxx)

### CALC-835 — Conditional duplicates exclude blanks from the cache but test an empty cell as zero

The original cache skips unoccupied cells. A condition with a numeric
operand class nevertheless evaluates an empty cell as zero, so an empty
target cell can match the duplicate condition when the same format range
contains two numeric zeros. Empty string results take the string branch.

- [Original cell content and duplicate conditions](../../vendor/libreoffice-reference/sc/source/core/data/conditio.cxx)

### CALC-836 — A legacy conditional style transfers its format to the first matching sheet

Applying two ranges with the same automatic cell style on different sheets
only installs the format on the first sheet. After handing off its format,
the style can still join an equal format already present on a subsequent
sheet. It cannot create a new one there. Calc preserves the source transfer
and equality checks.

- [Original legacy style format application](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlstyli.cxx)
- [Scope and precedence regression](../../apps/office/src/sc/source/filter/xml/ods-legacy-conditions.test.ts)

### CALC-837 — An empty extended conditional format element gates legacy maps

Creating a sheet's `calcext:conditional-formats` context clears that sheet's
conditional formats and sets an importer-wide flag. Even if the element is
empty, the flag suppresses legacy conditional maps on that sheet and on
later sheets. Earlier sheets that have already applied their maps retain
their formats. Calc keeps this ordering.

- [Original extended element constructor](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcondformat.cxx)
- [Original automatic style import gate](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlstyli.cxx)

### CALC-838 — A formula name gets a reference type flag from its first reference token

`ScRangeData::CompileRangeData` sets the position or area flag from the
first reference token it finds, including when the surrounding expression
performs arithmetic. The source has a FIXME about requiring exactly one
reference at this point. Calc keeps the original flag assignment and uses
the separate single-token `IsReference` check when choosing the ODS element.
For example, `[.$B$2]+1` has the position flag and exports as a named
expression.

- [Original named expression compilation and reference checks](../../vendor/libreoffice-reference/sc/source/core/tool/rangenam.cxx)
- [ODS name scope and serialization regression](../../apps/office/src/sc/source/filter/xml/ods-named-expressions.test.ts)

### CALC-839 — Data-bar equality conflates different threshold types

`ScDataBarFormat::IsEqual` compares a threshold's color and value only
when the two threshold types agree. It also leaves the configured
minimum and maximum lengths out of the comparison. Calc preserves both
behaviors.

- [Original data-bar equality](../../vendor/libreoffice-reference/sc/source/core/data/colorscale.cxx)
- [Calc data-bar regression](../../apps/office/src/sc/source/filter/xml/ods-data-bars.test.ts)

### CALC-840 — ODS data bars normalize zero maximum length and drop the comparison mode

An explicit zero maximum length imports as 100. The threshold reader
accepts `calcext:greater_equal`, but the data-bar export writes only the
value and type of each threshold. Calc keeps the source import and export
behavior.

- [Original data-bar and threshold import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcondformat.cxx)
- [Original data-bar export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

### CALC-841 — A centered data bar with two zero limits computes a non-finite length

The middle-axis geometry divides the bounded cell value by the greater
of the two absolute limits. Both limits can be zero. The model preserves
the resulting non-finite length.

- [Original data-bar axis geometry](../../vendor/libreoffice-reference/sc/source/core/data/colorscale.cxx)

### CALC-842 — Conditional styles overwrite the cell protection visibility flags

`handleConditionalFormat` writes `bHidden` and `bHideFormula` from the
first resolved conditional style on a protected sheet. The adjacent
upstream TODO questions the interaction with the flags normally derived
from the cell pattern. The conditional paint port preserves the first
resolved style and leaves the protection assignment to the remaining
protected-cell rendering work.

- [Original conditional paint and protection flags](../../vendor/libreoffice-reference/sc/source/core/data/fillinfo.cxx)

### CALC-843 — ODS icon-set visibility uses different import and export locations

The icon-set reader negates a present `calcext:show-value` attribute.
The exporter queues `calcext:show-value="false"` after starting the icon
set, so the value appears on the first formatting entry. The reader
treats the set as showing cell values when the attribute is absent from
the parent. Calc keeps the native ODS behavior. Worker transfer retains
the model's visibility flag.

- [Original icon-set import context](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcondformat.cxx)
- [Original icon-set output](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

### CALC-844 — ODS icon sets and the editor can reset custom settings

The exporter writes the custom flag and ordered custom icon pairs.
The icon-set import context reads the set type, visibility, and formatting
entries. The editor constructs fresh settings from the selected type and
threshold rows. Custom and reversed settings can therefore reset during
ODS reopen or editor acceptance. Calc preserves these source paths.

- [Original icon-set parser](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcondformat.cxx)
- [Original icon-set editor](../../vendor/libreoffice-reference/sc/source/ui/condformat/condformatdlgentry.cxx)

### CALC-845 — An icon-set clone keeps the threshold formula's source document

The icon-set data copy constructor clones each color-scale threshold
without a destination document. The format clone can therefore own a
different document from its threshold formulas. Calc preserves the
source-document binding for this copy operation.

- [Original icon-set and threshold copy constructors](../../vendor/libreoffice-reference/sc/source/core/data/colorscale.cxx)

### CALC-846 — Rich-text word mode exports through the strikeout attribute

The shared text mapper imports underline, overline and strikeout word
modes into one `CharWordMode` value. Calc's edit attribute map associates
that item only with `style:text-line-through-mode` on export. An
underline-only run can therefore acquire a line-through mode attribute
when saved. Calc preserves the shared item and the original export
attribute.

- [Original shared text property map](../../vendor/libreoffice-reference/xmloff/source/text/txtprmap.cxx)
- [Original Calc edit attribute map](../../vendor/libreoffice-reference/sc/source/filter/xml/editattributemap.cxx)
- [Original edit-run export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

### CALC-847 — A font charset token can succeed without producing a value

The shared XML font charset handler supplies an encoding only for
`x-symbol` and reports success for other tokens. The defaulting pass
does not supply the missing-charset default when that handler reports
the property present. Calc preserves that behavior for inline font
members in cell and edit styles.

- [Original charset conversion](../../vendor/libreoffice-reference/xmloff/source/style/fonthdl.cxx)
- [Original font member defaults](../../vendor/libreoffice-reference/xmloff/source/text/txtimppr.cxx)

### CALC-848 — The ODF height contains a separately exported body distance

The original header/footer dialog adds the body distance before writing
the nested size item. Calc's UNO page style then publishes that item
height unchanged and publishes the body distance separately. The ODF
mapper uses both values independently. Calc retains the original item
contract and keeps the height and margin as authored in ODS.

- [Original size calculation in the header/footer dialog](../../vendor/libreoffice-reference/svx/source/dialog/hdft.cxx)
- [Original Calc page style property map](../../vendor/libreoffice-reference/sc/source/ui/unoobj/styleuno.cxx)
- [Original ODF page master property map](../../vendor/libreoffice-reference/xmloff/source/style/PageMasterStyleMap.cxx)

### CALC-849 — A left or first-page variant requires an earlier right-page declaration

The shared master-page importer accepts left and first-page content only
after it has processed the ordinary header or footer in the same master.
It ignores the variant when the ordinary element is omitted or appears
later. Calc preserves the original ordering gate.

- [Original master-page child ordering](../../vendor/libreoffice-reference/xmloff/source/text/XMLTextMasterPageContext.cxx)
- [Original Calc master-page child specialization](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlstyli.cxx)

### CALC-850 — The cached workbook source can export an empty href

When the external source has no relative name after export preparation,
`ScXMLExport::WriteExternalRefCaches` passes that same empty relative name to
`GetRelativeReference`. The converter leaves empty strings alone. The cache
table name still contains the original workbook URL and sheet, while its
`table:table-source` has an empty `xlink:href`. Calc follows that fallback
when the browser document has neither a stored relative reference nor a
relative source workbook name.

- [Original external cache export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)
- [Original relative reference conversion](../../vendor/libreoffice-reference/xmloff/source/core/xmlexp.cxx)

### CALC-851 — Setting an unresolved state can create an empty thread

`ScPostIt::SetResolved(false)` allocates thread data even for a legacy note
that has never had a thread. Extended ODF export subsequently writes an
empty root GUID and person ID for that note. Calc keeps this allocation
and emits the same root attributes.

- [Original resolved-state setter](../../vendor/libreoffice-reference/sc/source/core/data/postit.cxx)
- [Original annotation metadata export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx)

### CALC-852 — A repeated annotation transfers its thread only to the first note

The repeated-cell importer calls `SetAnnotation` for each position. Classic
caption content can create a note at each position, while
`SetAnnotation` moves the single thread object into the first note it
creates. Calc preserves this ownership transfer.

- [Original repeated-cell and note import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcelli.cxx)

### CALC-853 — Auto-filter setup always reports failure for a global anonymous range

The database-range importer applies the native auto-filter flags, but its
helper returns false even when it placed the buttons. The global
anonymous branch therefore always inserts the range in the document
collection. Calc keeps the global owner and still applies the flags.

- [Original global anonymous database range import](../../vendor/libreoffice-reference/sc/source/filter/xml/xmldrani.cxx)

### CALC-854 — The database range selection attribute is read without applying it

The database-range context recognizes `table:is-selection`. Conversion
into `ScDBData` leaves the selection flag at its default. ODS export
writes the attribute only when the native range flag is true. Calc
reproduces this import and export behavior.

- [Original database range parsing and conversion](../../vendor/libreoffice-reference/sc/source/filter/xml/xmldrani.cxx)
- [Original database range attribute export](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLExportDatabaseRanges.cxx)

### CALC-855 — The last XML filter condition sets the search and case flags for all conditions

Each condition updates the same query-level case flag and resets the
shared search mode before handling its own operator. As a result, a
comparison after a regexp condition can drop regexp matching from all
earlier conditions. Calc retains the last condition's flags.

- [Original filter condition conversion](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlfilti.cxx)

### CALC-856 — The nonempty condition can lose its special query item

The importer creates a nonempty-cell item for `!empty`, then processes
its ordinary value. The corresponding early return applies to `empty`
only. The value processing overwrites the nonempty item type, so Calc
retains the resulting ordinary comparison.

- [Original filter operator and condition conversion](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlfilti.cxx)
- [Original empty and nonempty condition tests](../../vendor/libreoffice-reference/sc/source/core/tool/queryentry.cxx)

### CALC-857 — StarOffice database criteria walk the database row count

The four-column criteria importer uses the database range height as its
iteration limit. The worksheet range view reads the requested offsets
from the sheet, so a shorter criteria range can read adjacent cells
while trying the StarOffice form. The Excel criteria grid remains the
fallback when the StarOffice interpretation fails.

- [Original database criteria and internal range view](../../vendor/libreoffice-reference/sc/source/core/tool/doubleref.cxx)

### CALC-858 — Fieldless DCOUNT can omit matching rows with an empty criterion-field cell

For a missing result field and an internal range, DCOUNT restricts the
direct cell iterator to the first query field. The iterator yields only
existing cells, so matching rows with an empty cell in that field can
be omitted from the result.

- [Original field resolution and DCOUNT loop](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx)

### CALC-859 — A malformed ODF version can select the legacy formula grammar

The Calc body importer converts the version attribute with a numeric
prefix parser and compares the number with 1.2. It does not require the
conversion to consume the entire attribute. This intentionally accepts
a micro version such as `1.2.3`, but it also means an invalid version
prefix can produce zero and select the legacy grammar for unqualified
formulas. Calc keeps the native numeric conversion and threshold.

- [Original storage grammar selection](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlbodyi.cxx#L69)
- [Original formula namespace fallback](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlimprt.cxx#L1571)

## CALC-860: Reject validation drops its stored alert text on ODS export

Status: suspicious source behavior, preserved.

The pinned [Calc validation import](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlcvali.cxx#L248)
maps `table:message-type="reject"` to the native None alert. The
[message handler](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/xmlcvali.cxx#L404)
still retains its title, body and display flag. The
[ODS exporter](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/filter/xml/XMLStylesExportHelper.cxx#L405)
passes empty strings to the message writer for that alert, even when the
stored title or body is what made the exporter emit the element.

An imported reject alert with title `Limit`, paragraph `Try a smaller value`
and display enabled retains all three properties in the model. Its next ODS
export writes the reject type and display flag with an empty message. The
intent for disabled or dormant alert text is unverified. The Calc filter
preserves the source behavior, and the Worker transport carries the original
model properties until ODS export.

## CALC-861: Subtotal function names are asymmetric between ODS import and export

Status: suspicious source behavior, preserved.

The [ODS subtotal field importer](../../vendor/libreoffice-reference/sc/source/filter/xml/xmldrani.cxx#L795)
first resolves the attribute through the older `sheet::GeneralFunction`
lookup. [The native subtotal conversion](../../vendor/libreoffice-reference/sc/source/core/data/dputil.cxx#L395)
maps `count` to `SUBTOTAL_FUNC_CNT2` and `countnums` to `SUBTOTAL_FUNC_CNT`.
[The exporter](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLConverter.cxx#L163)
writes those two native values as `countnums` and `count`, respectively.
The exporter also produces `median`, which the older import lookup does not
recognize. The port follows the native direction-specific mappings.

## CALC-862: An explicit subtotal cell and a one-cell range aggregate differently

Status: suspicious source behavior, preserved.

With the nested subtotal exclusion enabled, the
[numeric range iterator](../../vendor/libreoffice-reference/sc/source/core/data/dociter.cxx#L219)
skips a formula cell marked as a subtotal or aggregate. A direct single-cell
operand follows [the scalar reference branch](../../vendor/libreoffice-reference/sc/source/core/tool/interpr6.cxx#L646),
which checks row visibility and then admits the numeric value without the
nested-subtotal check. For example, if A1 is 10 and A2 contains
`=SUBTOTAL(9;A1)`, `=SUBTOTAL(9;A2)` reads 10 while
`=SUBTOTAL(9;A2:A2)` excludes A2. The represented aggregate paths keep
the two native branches distinct.
### CALC-863 — An omitted SyntaxStringRef can become an explicit setting on re-export

The ODS content importer assigns the combined Calc A1 and Excel A1 convention
when the document has no explicit string-reference setting. It changes the
address convention directly and leaves the explicit-setting flag clear.
The configuration exporter writes the convention anyway because it differs
from the native Calc A1 convention. Opening that export invokes the UNO
setter and marks the same convention explicit. Calc keeps the original
import, export and explicit-setting behavior.

- [Original ODS fallback](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlimprt.cxx#L1339)
- [Original configuration setter and getter](../../vendor/libreoffice-reference/sc/source/ui/unoobj/confuno.cxx#L384)

### CALC-864 — Sheets linked to the same file can share the first sheet's export settings

Calc retains each sheet's filter name, options and refresh delay. During
normal link registration, it creates one sheet link per file URL. Export
looks up that shared link by URL, so the first connected sheet can supply
its filter name, options and delay for later sheets even when those sheets
carry different values. The individual link mode and source sheet name
still come from the sheet being saved. Calc preserves this ordering for
ODS persistence.

- [Original registration and duplicate detection](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh6.cxx#L318)
- [Original linked-sheet ODS export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx#L4077)


### CALC-865 — Ruby guides are collected without a cell storage destination

- Source: `sc/source/filter/xml/celltextparacontext.cxx` `ScXMLCellTextRubyContext`, `ScXMLCellRubyBaseContext` and `ScXMLCellRubyTextContext`; `sc/qa/unit/subsequent_filters_test3.cxx` `testTdf129940`.
- LibreOffice sends the ruby base, including individually styled spans, into the ordinary Calc paragraph. `ScXMLCellRubyTextContext` collects the pronunciation and its style in its parent, but the parent never transfers them to cell storage. As a result, ODS export emits the base as ordinary cell text with its formatting.
- The Calc reader retains that behavior and uses native EditEngine span items for the base. The original fixture's A1, B1 and C1 strings and the two distinct C1 span sizes survive Worker transfer and ODS reopening.


### CALC-866 — Duplicate scalar metadata can remain in the DOM after editing the first entry

- Source: `sfx2/source/doc/SfxDocumentMetaData.cxx` `getChildNodeByName`, `SfxDocumentMetaData::init`, `SfxDocumentMetaData::setMetaText` and `SfxDocumentMetaData::serialize`.
- Scalar property lookup claims the first matching immediate DOM element. Updating that property edits the selected node, while native SAX export traverses the whole preserved DOM. An invalid file with duplicate scalar elements can therefore still carry its later stale entry after save.
- Ordinary ODF package filtering uses the same native property selection and DOM serialization. Browser shell titles continue to use the selected value returned by the Writer filter.

### CALC-867 — Omitted external area dimensions remain zero

The native area-link source initializes both dimensions to zero. A present
dimension that fails parsing falls back to one. A missing dimension stays zero,
so the registration produces an end coordinate one cell before the start on
that axis. Calc retains the resulting native range and writes its zero span.

- [Original area source defaults and attributes](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLCellRangeSourceContext.cxx#L31)
- [Original area link registration](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlcelli.cxx#L999)

### CALC-868 — Only the first external area at a cell is exported

The native area-link collection accepts separate registrations that begin at
the same cell. The export traversal sorts those links by destination and
writes only the first registration for that cell. Calc keeps the list order in
its Worker graph and uses the first registration when writing ODF.

- [Original export selection](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLExportIterator.cxx#L277)

### CALC-869 — Repeated external area links can inherit the first refresh interval

The native cell comparison allows horizontally adjacent single-column external
areas with equal source, filter, options, height, and cell contents to share an
ODF repeated cell. The area-link comparison omits the refresh interval. When
the links differ only in that interval, the export writes the interval from
the first cell. Calc preserves this comparison and writeback rule.

- [Original area-link comparison](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLExportIterator.cxx#L243)
- [Original cell repeat comparison](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx#L3936)

### CALC-870 — AutoSum uses the same subtotal selection offset for every selector

The native input window selects the inferred formula range starting three
UTF-16 positions after the opening parenthesis for every SUBTOTAL formula.
For selectors 10 and 11, that position is the argument separator rather than
the beginning of the range. Calc preserves the native selection offsets.

- [Original AutoSum selection](../../vendor/libreoffice-reference/sc/source/ui/app/inputwin.cxx#L814)
- [Original subtotal selector mapping](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L476)

### CALC-871 — Consolidation export can reuse the source list for a missing target sheet

The exporter writes the source ranges into a string and then passes that same
string to the target-address formatter. The formatter only assigns its output
when the target sheet exists. A consolidation descriptor whose target sheet is
missing can therefore export its source list as the target address. Calc
preserves this behavior and admits the descriptor on import only when the
target parses as an address.

The source-area array also uses the original token count described in CALC-349.
Its size is capped at 65,535, and failed range reads leave the corresponding
areas at their default coordinates.

- [Original consolidation export](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlexprt.cxx#L5230)
- [Original address formatter](../../vendor/libreoffice-reference/sc/source/core/tool/rangeutl.cxx#L620)
- [Original consolidation admission](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLConsolidationContext.cxx#L77)

### CALC-872 — The table background complex-color entry is mapped but skipped

The table-family background complex-color map has no element import flag.
The generic style property context also has a complex-color branch only for
the character color child. The table background theme metadata is therefore
ignored while the scalar background color and transparency are imported.
Calc preserves that behavior.

- [Original table import map](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlstyle.cxx#L174)
- [Original element import gate](../../vendor/libreoffice-reference/xmloff/source/style/xmlprcon.cxx#L55)
- [Original generic style property context](../../vendor/libreoffice-reference/xmloff/source/style/StylePropertiesContext.cxx#L30)

### CALC-873 — Ordinary ODS filter import can overwrite the non-empty criterion

The filter condition importer returns immediately after setting the empty-field
criterion. For `!empty`, it sets the non-empty flag and continues through
ordinary value parsing, which can overwrite the flagged item. Calc preserves
the order of these assignments and the resulting export value.

- [Original operator and item assignment](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlfilti.cxx#L352)
- [Original non-empty query setter](../../vendor/libreoffice-reference/sc/source/core/tool/queryentry.cxx#L111)

### CALC-874 — An empty tracked string paragraph loads as a numeric zero

The tracked previous-cell importer distinguishes an empty cell from a cell
with a paragraph before it inspects the paragraph text. A paragraph with
no characters clears the empty-cell flag. The scalar assignment then falls
back to the numeric member, which defaults to zero, even if the previous
cell is declared as a string. Calc preserves the original distinction
between an empty cell element and an empty paragraph.

- [Original paragraph admission and scalar assignment](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLTrackedChangesContext.cxx#L811)
- [Original previous-cell scalar initialization](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLTrackedChangesContext.cxx#L725)

### CALC-875 — A tracked date or time without a paragraph can save as a float

The tracked previous-cell context stores a date or time as a numeric cell and
retains the paragraph as its input spelling. The import helper returns a
populated cell before it reaches the date and time spelling fallback. The
content action therefore retains the General-format input spelling when the
paragraph is absent. Export recognizes that spelling as a number and writes
the scalar as a float. Calc follows the same assignments.

- [Original previous-cell scalar assignment](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLTrackedChangesContext.cxx#L860)
- [Original cell creation and fallback](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingImportHelper.cxx#L53)
- [Original content action constructor](../../vendor/libreoffice-reference/sc/source/core/tool/chgtrack.cxx#L1244)
- [Original value attribute selection](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingExportHelper.cxx#L213)

### CALC-876 — The first tracked cell paragraph reads its space count from the paragraph

The simple text path in the first tracked cell paragraph obtains the repeat
count for a space element from the paragraph's attributes. A standard
`text:s text:c="5"` therefore yields one space in that path. Once the
paragraph switches to formatted edit text, the shared text importer uses the
space element's own attributes. Calc follows the original transition.

- [Original tracked first-paragraph child handling](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLTrackedChangesContext.cxx#L657)

### CALC-877 — The tracked rejection context dispatches to a move without ranges

The rejection context starts a move action and reads the ordinary change
metadata without supplying source or target ranges. The move loader returns
an empty action for those missing ranges, and the track import drops the
entry. Calc preserves that result for the rejection marker.

- [Original rejection dispatch](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLTrackedChangesContext.cxx#L1327)
- [Original move construction](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingImportHelper.cxx#L431)
- [Original handling of malformed actions](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingImportHelper.cxx#L774)

### CALC-878 — A tracked sheet deletion skips inline generated cells and cutoffs

The deletion context reads deleted cell and cutoff children for row, column
and sheet deletions. The import helper admits generated cell snapshots only
for row or column deletions and moves, and resolves cutoff references only
for row or column deletions. A sheet deletion can still reference an
existing deleted action ID. Calc follows both native paths.

- [Original deletion context](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLTrackedChangesContext.cxx#L1223)
- [Original generated snapshot branch](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingImportHelper.cxx#L345)
- [Original deletion dependency dispatch](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingImportHelper.cxx#L625)

### CALC-879 — ODS normalizes an exponent made only of blank digits

The ODF number-style exporter saves at least one mandatory zero digit in an
exponent. A native format ending in `E+??` therefore reopens as `E+?0`
after an ODS save. The importer also applies this limit to an authored
blank-exponent digit count. Calc preserves the original normalization.

- [Original scientific export](../../vendor/libreoffice-reference/xmloff/source/style/xmlnumfe.cxx#L757)
- [Original scientific import](../../vendor/libreoffice-reference/xmloff/source/style/xmlnumfi.cxx#L807)
- [Original regression](../../vendor/libreoffice-reference/sc/qa/unit/subsequent_export_test5.cxx#L560)

### CALC-880 — A repeated row style is scheduled as one height range

The XML row context decides whether to keep a saved optimal height using
the upper index of the repeated range. A range ending after row index 200
can keep its saved height for the whole span, including any rows at or below
that index. Calc follows the source range-level decision.

- [Original row-style mapping](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlstyli.cxx#L245)
- [Original repeated-row scheduling](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlrowi.cxx#L215)

### CALC-881 — A 3D ODS label range retains only its starting sheet

The label range importer converts the parsed address to a published
`CellRangeAddress`. Both endpoints consequently use the starting sheet,
even when the authored address qualifies the second endpoint with another
sheet. Calc preserves the source conversion on import and export.

- [Original label range importer](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlimprt.cxx#L1207)
- [Original address conversion](../../vendor/libreoffice-reference/sc/inc/convuno.hxx#L87)

### CALC-882 — The ODF label intersection operator is stored as whitespace

The formula scanner converts `!!` to a space token. Calc evaluates that
token as an intersection when its neighboring source tokens are labels,
and the OpenFormula exporter emits `!!` again for those neighbors.
Calc preserves the same representation and interpretation.

- [Original scanner and source comment](../../vendor/libreoffice-reference/sc/source/core/tool/compiler.cxx#L2389)
- [Original label intersection compilation](../../vendor/libreoffice-reference/formula/source/core/api/FormulaCompiler.cxx#L1534)
- [Original OpenFormula serialization](../../vendor/libreoffice-reference/formula/source/core/api/FormulaCompiler.cxx#L2660)

### CALC-883 — The ODS recalc prompt checks the OOXML preference's read-only status

The desktop ODS load path reads `ODFRecalcMode` to decide whether to prompt,
but checks whether `OOXMLRecalcMode` is read-only before hiding the option
to remember the answer. The native noninteractive path broadcasts to
volatile cells and does not use either prompt control. The browser ODS
loader follows that noninteractive path.

- [Original ODS load and preference checks](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh.cxx#L584)

### CALC-884 — VLOOKUP and HLOOKUP use literal comparison for matrix strings

The lookup calculates the document's search type for a string key. A
worksheet range uses that search type, while a matrix uses its own
literal string comparison even in exact mode. The upstream source has a
TODO for regex on matrix strings. Calc preserves the same distinction.

- [Original worksheet and matrix lookup branches](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L7664)

### CALC-885 — FIND and SEARCH use UTF-16 input offsets and return code-point positions

The optional start argument is checked against the string's UTF-16 length
and applied as a one-based code-unit offset. The resulting match starts
at a code-unit offset, which the function converts to a one-based
code-point position for the result. A match after a supplementary
character can therefore have a returned position smaller than the
supplied start. Calc preserves both units and the distinct FIND and SEARCH
argument conversion paths.

- [Original ScFind](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L11759)
- [Original ScSearch](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L12095)

### CALC-886 — The IFNA fixture disagrees with its expected value for an omitted first operand

The pinned fixture saves `Err:511` (parameter expected) for
`IFNA(;[.J19])`, while the adjacent expected-value cell contains zero.
Calc preserves the error recorded for the omitted first operand.

- [Original FODS fixture](../../vendor/libreoffice-reference/sc/qa/unit/data/functions/logical/fods/ifna.fods#L2148)

### CALC-887 — Number-format cancellation follows the remaining add list

- Pinned source: `svx/source/items/numfmtsh.cxx`, `~SvxNumberFormatShell`, `AddFormat` and `RemoveFormat`.
- Observation: Add writes to the formatter immediately and records its key in the add list. Remove places the key in a deferred delete list and erases it from the add list. Re-adding a removed key clears the delete entry and places the existing key back in the add list.
- Impact: Cancel after Add followed by Remove leaves the newly allocated format in the formatter. Cancel after Remove followed by re-adding an existing format deletes that original format. The normal single Add and single Remove cancellation paths behave as expected.
- Local preservation: keep the original list transfers and guard on acceptance. The focused shell cases assert both observed outcomes.

### CALC-888 — Visiting the Background tab can make a partial-alpha brush opaque

- Pinned source: `cui/source/tabpages/backgrnd.cxx`, `SvxBkgTabPage::Reset` and `FillItemSet`, and `svx/source/unodraw/unobrushitemhelper.cxx`, `setSvxBrushItemAsFillAttributesToTargetSet`.
- Observation: Reset splits the partial-alpha brush into an opaque RGB color and a separate drawing transparency item. The solid branch compares the RGB color with the complete prior brush color and writes a brush from the RGB color alone when they differ.
- Impact: accepting a visited Background page can replace partial opacity with an opaque solid of the same RGB. A matching opaque brush retains its original metadata. Cancel and dialogs where Background is unvisited leave opacity alone.
- Local preservation: use the same split and full-color comparison through the native brush exchange, with a targeted dialog and history case.

### CALC-889 — Visiting Alignment can change a uniform justification method on a mixed selection

The pinned `lcl_SetJustifyMethodToItemSet` in `cui/source/tabpages/align.cxx` derives the outgoing method from the active combo row even when that row was untouched. A combined selection may retain an explicit Distribute method while its horizontal alignment is mixed. The inactive row resolves to Auto, so accepting the visited page changes both cells' methods and preserves their distinct alignment values.

Calc preserves this exchange rule. The regression combines a justified cell and a left-aligned cell with the same stored method, then checks the unvisited and visited acceptance paths and grouped history.

### CALC-890 — Exact half-turn paints at 179.5 degrees

The pinned `ScOutputData::DrawRotated` clamps angles within half a degree of horizontal to avoid excessive skew. The half-turn branch chooses the upper edge only for angles strictly above 180 degrees. An exact 180-degree cell therefore paints at 179.5 degrees with inside-cell rotation even if the cell stores a different reference edge.

Calc preserves the stored angle and reference while applying the original paint decision. The mounted grid regression checks the exact half-turn.

### CALC-891 — Formula hints read through the cell's Hide formula flag

Status: suspicious source behavior on protected sheets. Native hint behavior
is retained.

[ScGridWindow::RequestHelp](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/gridwin5.cxx#L207)
obtains the formula with `ScDocument::GetFormula` when Formula indicator and
hint is enabled.
[ScColumn::GetFormula](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/core/data/column3.cxx#L3240)
then reads the formula cell directly. Neither path checks the sheet's cell
protection or the Hide formula attribute. The formula marker uses the same
lookup in `ScOutputData::DrawFormulaMarks`.

For example, a protected formula cell containing `=1+2` can supply that
expression as its hint with Hide formula enabled. The formula hint setting
defaults to off. Whether this behavior is intentional has not been confirmed.
The browser grid uses the same formula lookup for the indicator and hint.

### CALC-892 — ODF styles that share a format key also share its title

The ODF number-style importer reuses a matching formatter entry and
writes a nonempty `number:title` to that entry. If two styles resolve to
the same format key and carry different titles, the last one resolved
replaces the title for both. An imported title on a built-in entry is
also lost on export, which writes titles only for user-defined formats.
Calc retains the shared formatter entry and the original export rule.

- [Original format key reuse](../../vendor/libreoffice-reference/xmloff/source/style/xmlnumfi.cxx#L1666)
- [Original title assignment](../../vendor/libreoffice-reference/xmloff/source/style/xmlnumfi.cxx#L1715)
- [Original title export](../../vendor/libreoffice-reference/xmloff/source/style/xmlnumfe.cxx#L1181)

## CALC-893: Transient comment captions use the application authorship setting

`ScViewData::ReadUserDataSequence` reads `ShowNoteAuthor` into the document
view. `ScNoteUtil::CreateTempCaption` reads the application configuration for
`NoteAuthor` when deciding whether to insert the author and date. A document
can therefore restore its unchecked View control while the temporary caption
still shows the author under the current application defaults. Applying
Options updates both owners through `ScModule::ModifyOptions`. Calc keeps
these two owners separate for the browser module and the document.
[View settings import](../../vendor/libreoffice-reference/sc/source/ui/view/viewdata.cxx)
[Temporary caption](../../vendor/libreoffice-reference/sc/source/core/data/postit.cxx)

## CALC-894: A left-clipped merged comment marker still looks up the visible cell

The pinned `ScOutputData::DrawNoteMarks` calls `ExtendOverlapped` in its
first-visible-column overlap branch. It computes the merged start into local
coordinates and still calls `GetNote` with the visible column index. A note
stored on the off-screen anchor is therefore absent from that marker pass.
Calc admits the marker when the canonical anchor is in the painted pane.
[Marker paint loop](../../vendor/libreoffice-reference/sc/source/ui/view/output.cxx)

## CALC-895: Marked comment visibility checks the range's first sheet during execution

When a mark spans sheets, the state query for Show Comment and Hide Comment
checks editability on each note's own sheet. The execution case finds the
containing range and uses its start sheet for the same check. One editable
note can enable the command, after which the first sheet's editability can
also admit a later protected note. Calc preserves both native lookups.
[Cell-shell state](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh.cxx)
[Cell-shell execution](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx)

## CALC-896: Direct and marked comment commands complete the native request differently

Show Comment and Hide Comment can change a cursor caption without calling
`Done` in the cell shell. Their marked path calls `Done` when it visits an
editable note, including when the note already has the requested visibility.
The whole-sheet explicit commands also leave the request open. Calc keeps
these outcomes in the cell-shell methods and leaves outer dispatch completion
with Sfx.
[Cell-shell execution](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx)

## CALC-897: An unmatched comment ID leaves the current selection as the deletion target

The pinned Delete Comment case calls `SetTabNoAndCursor` when the request
has a nonempty comment ID. If the lookup fails, the helper leaves the sheet
and cursor in place. The subsequent note-only deletion then uses the
current selection. Calc preserves the original lookup and dispatch order.
[Cell-shell request](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx)

## CALC-898: Typed comment edits recreate the caption and discard its visibility

The pinned cell shell sends a request with a Text argument through
`ReplaceNoteTextOperation`. The operation releases the current note and
creates a hidden caption while carrying forward the note ID. The new note
uses the supplied author and date or their creation defaults. Its previous
formatting and discussion metadata are also discarded. Editing through
`FuText` updates the existing caption. Calc preserves the different outcomes
for typed replacement and interactive caption editing.
[Typed replacement](../../vendor/libreoffice-reference/sc/source/ui/operation/ReplaceNoteTextOperation.cxx)
[Caption completion](../../vendor/libreoffice-reference/sc/source/ui/drawfunc/futext3.cxx)

## CALC-899: Literal validation lists skip blanks before the Allow Empty Cells check

The pinned `ScStringTokenIterator` skips empty string tokens in explicit
lists. For formula and range lists, `GetSelectionFromFormula` keeps the
first empty value. The grid then removes empty entries if the rule
disallows them. A literal list therefore cannot offer an empty item even
when an equivalent reference list can. Calc preserves both paths.
[Validation list collection](../../vendor/libreoffice-reference/sc/source/core/data/validat.cxx)
[Grid list filter](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx)

## CALC-900: Validity time wraparound compares normalized operand text

The pinned Validity dialog converts recognized time values to decimal strings
and compares those strings with `compareTo` when deciding whether to swap
the endpoints and invert Between or Not Between. This comparison also runs
if an endpoint is a formula or the formatter leaves the input unchanged.
Calc retains the original text comparison in the dialog result conversion.
[Validity result handling](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh2.cxx)

## CALC-901: Validity compares formula-produced text with its surrounding quotes

The pinned interactive validation code converts a scalar formula string
result into display text with surrounding quotes and doubled embedded
quotes. It then uses that representation for text length checks, list
matching, and temporary text values in custom validation. The equivalent
plain input reaches those checks with its original text. Calc preserves
this distinction.
[Input formula validity conversion](../../vendor/libreoffice-reference/sc/source/core/data/validat.cxx)

## CALC-902: Detective counts covered cells toward the invalid-data limit

The pinned `ScDetectiveFunc::MarkInvalid` suppresses circles for overlapped
merged cells but still increments the count for those positions. It reports
overflow as soon as the count reaches 1,000, including when the sheet has
exactly 1,000 invalid positions or fewer than 1,000 visible circles. Calc
preserves the count and the original overflow condition.
[Detective scan](../../vendor/libreoffice-reference/sc/source/core/tool/detfunc.cxx)

## CALC-903: Remove Dependents searches the current sheet for formula targets

The pinned Detective inserts outgoing markers for dependent formulas on
other sheets. Its depth search for Remove Dependents scans formulas on
the current sheet only. A marker whose dependents are all on other
sheets therefore survives Remove Dependents. Remove All Traces deletes
that marker with the other drawing objects on its page. Calc preserves
this distinction.
[Dependent insertion and removal](../../vendor/libreoffice-reference/sc/source/core/tool/detfunc.cxx)

## CALC-904: Removing a dependent range arrow can remove sibling arrows

At the deepest displayed dependent level, the pinned `FindSuccLevel`
passes the referenced range's starting cell to `DeleteArrowsAt`. This
removes every dependent arrow starting at that cell, including one to a
different formula. Calc uses the same drawing anchor for removal.
[Dependent-level deletion](../../vendor/libreoffice-reference/sc/source/core/tool/detfunc.cxx)

## CALC-905: Detective uses the last formula result when searching a range for errors

The pinned `ScDetectiveFunc::HasError` updates its error code for every
formula in the range in sheet, column and row order. It returns the final
formula's error code. A successful formula after an earlier error makes
the range behave as error-free for arrow colouring and Trace Error
recursion. Calc preserves the last-formula rule.
[Error lookup and drawing](../../vendor/libreoffice-reference/sc/source/core/tool/detfunc.cxx)

## CALC-906: Copying the Detective operation list clears its error flag

The pinned `ScDetOpList` copy constructor copies all command entries but
sets the cached error-command flag to false. Removing entries also leaves
the append-only flag untouched. Undo of Remove All Traces restores a
copied list, so a later non-formula edit may skip automatic error refresh
until another error operation is appended. Calc preserves the flag
transitions.
[Detective operation list](../../vendor/libreoffice-reference/sc/source/core/tool/detdata.cxx)
[Detective undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undocell.cxx)

## CALC-907: Trace Error continues at local coordinates after an incoming sheet link

The pinned `InsertErrorLevel` draws an incoming marker for a referenced
error on another sheet and then recurses using only that error cell's
column and row. The recursive search stays on the current Detective
sheet. Calc preserves the original coordinates and sheet scope.
[Trace Error recursion](../../vendor/libreoffice-reference/sc/source/core/tool/detfunc.cxx)

## CALC-908: Detective Fill Mode can trace the old cursor on a protected sheet

The pinned auditing shell first attempts to move the cursor, then runs
the selected trace command at the current cursor. The cursor move can
be refused by protected-cell selection options. The trace then applies
to the original cursor. Calc preserves that ordering.
[Auditing command](../../vendor/libreoffice-reference/sc/source/ui/view/auditsh.cxx)
[Cursor protection](../../vendor/libreoffice-reference/sc/source/ui/view/select.cxx)

## CALC-909: Cut and Paste preserves a partially intersecting reference range

The pinned `ScTokenArray::AdjustReferenceOnMove` relocates a double
reference only when the original move source contains the whole
referenced range. Partial intersection leaves the original range
coordinates intact, including cells that Cut has now emptied. Calc
preserves the containment rule.
[Formula reference move](../../vendor/libreoffice-reference/sc/source/core/tool/token.cxx)

## CALC-910: Clear Cells can remove Detective drawings through the Objects checkbox

The pinned drawing layer excludes note captions from Objects deletion and
explicitly questions whether it should also exclude Detective drawings.
The delete action currently removes those drawings when they lie in the
selected cells. Calc preserves this behavior for the represented Detective
arrows and validation circles and restores them with deletion Undo.
[Drawing object deletion](../../vendor/libreoffice-reference/sc/source/core/data/drwlayer.cxx)

## CALC-911: Undoing a deleted database range can leave its AutoFilter buttons absent

The pinned Define Database Range dialog clears the removed range's header
flags before replacing the database collection. Its bulk undo restores the
database record, including its AutoFilter setting. The history entry uses
empty individual range names, so it skips the branch that can reinstall the
header buttons. Calc preserves this behavior.
[Database dialog commit](../../vendor/libreoffice-reference/sc/source/ui/docshell/dbdocfun.cxx)
[Database undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx)

## CALC-912: AutoFilter can infer a retained header using the wrong axis

When replacing an anonymous database range, the pinned document shell's
header-preservation branch compares the new range's columns with the old
range's rows. This can retain or lose a header flag for unrelated rectangle
coordinates. Calc preserves the native comparisons.
[Database range discovery](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh5.cxx)

## CALC-913: Declining the header still creates AutoFilter buttons

The pinned AutoFilter header question invokes ApplyAutoFilter after both
answers. A non-Yes response leaves the range without a header, even though
the buttons are installed in the first row. The checked command state
requires a header. Calc preserves these outcomes.
[AutoFilter toggle](../../vendor/libreoffice-reference/sc/source/ui/view/dbfunc.cxx)
[AutoFilter command state](../../vendor/libreoffice-reference/sc/source/core/data/documen3.cxx)

## CALC-914: Standard Filter treats the localized Empty labels as reserved values

The Standard Filter value editor compares the entered text with the localized
Empty and Not Empty labels. It builds the corresponding null test whenever the
text matches, including when a user types the literal text or selects an
identically spelled cell value. Calc preserves this interpretation.
[Standard Filter value handler](../../vendor/libreoffice-reference/sc/source/ui/dbgui/filtdlg.cxx)
[Filter labels](../../vendor/libreoffice-reference/sc/inc/strings.hrc)

## CALC-915: Bottom-percent filter uses an inclusive boundary one row beyond the count

The native TopTenQuery code rounds the percentage count down. Bottom percent
uses that count directly as a zero-based index and retains values less than or
equal to the value at that index. It can retain one extra row before accounting
for ties. Calc preserves this offset.
[Rank threshold preparation](../../vendor/libreoffice-reference/sc/source/core/data/table3.cxx)

## CALC-916: Standard Filter color selection drops the automatic color sentinel

The Standard Filter color list uses an RGB-only string as its item identifier,
including for the Automatic font and No Fill options. Its selection handler
parses that identifier as an opaque RGB color. Picking either option can
therefore test for opaque white instead of the original automatic color. Calc
preserves the dialog conversion. The AutoFilter color menu passes the original
color value directly.
[Standard Filter color handlers](../../vendor/libreoffice-reference/sc/source/ui/dbgui/filtdlg.cxx)
[RGB conversion](../../vendor/libreoffice-reference/tools/source/generic/color.cxx)

## CALC-917: Standard Filter validates a range destination and then parses it as one cell

The Standard Filter dialog validates the text before the first colon when a
copy destination includes a range. When constructing its query item, it parses
the complete text as an address and falls back to in-place filtering when that
parse fails. The reference picker supplies a single cell, so it avoids this
mismatch. Calc preserves the address handling.
[Destination validation](../../vendor/libreoffice-reference/sc/source/ui/dbgui/foptmgr.cxx)
[Standard Filter query output](../../vendor/libreoffice-reference/sc/source/ui/dbgui/filtdlg.cxx)

## CALC-918: Copying filter results to the source origin bypasses the destination cell snapshot

When the copy destination is the first source cell, QueryOperation treats the
undo capture as an in-place query. The query descriptor still requests source
row copying, and ScUndoQuery uses that descriptor when deciding whether to
clear and restore destination cells. This can leave the undo action without
the original cell contents for a same-origin copy. Calc retains the snapshot
rule for this case.
[Query operation capture](../../vendor/libreoffice-reference/sc/source/ui/operation/QueryOperation.cxx)
[Query undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx)

## CALC-919: The tdf147830 test expects a filtered row beyond the fixture database range

The Advanced Filter fixture stores its table as `Tabelle1.A1:Tabelle1.S28`.
Its repeated empty rows begin immediately below that range. The pinned UI test
nevertheless expects zero-based row 29 to be hidden. The current source's
anonymous range extension follows contiguous data, and the Calc fixture
projection leaves the empty rows outside the table visible. The adapted test
preserves the assertions for the populated database rows.
[Native fixture and test](../../vendor/libreoffice-reference/sc/qa/uitest/calc_tests6/tdf147830_advanced_filter.py)
[Database area extension](../../vendor/libreoffice-reference/sc/source/core/tool/dbdata.cxx)

## CALC-920: Unrecognized conditional color themes still install an empty format

The parameterized Color Scale and Data Bar commands convert the signed theme
index to an unsigned index and only add a rule for a matching theme. Both
branches still call `ReplaceConditionalFormat` with the empty format and can
replace an existing rule group on the same selection. The Icon Set command
instead clamps the signed index. Calc retains these differences.
[Native conditional-format dispatch](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx)

## CALC-921: A dismissed conditional-format overlap question can open the new format editor

The overlap callback tests only for `RET_YES`. Every other response, including a
window dismissal that delivers a non-Yes result, follows the new overlapping
format branch. The new rule is still staged in the editor. Calc maps closing
the question or pressing Escape to that branch.
[Native overlap response](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx)

## CALC-922: Scenario write-back allocates one column past the source extent

`ScTable::CopyScenarioFrom` asks for the column whose index equals the source
column count and then copies columns strictly below that count. The extra
allocation can request a column beyond the sheet limit when the source has
allocated every column. Calc preserves the extra allocation within the valid
sheet and the original content copy bound.
[Native scenario table copy](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx)

## CALC-923: Protected base sheets leave the scenario protection checkbox editable

`ScNewScenarioDlg` says in a comment that the control is disabled for a
protected base sheet, but the constructor only clears its checked state.
Calc preserves the unchecked, editable control.
[Native scenario dialog](../../vendor/libreoffice-reference/sc/source/ui/dbgui/scendlg.cxx)

## CALC-924: Undoing scenario creation leaves the previously active scenario inactive

`ScUndoMakeScenario::Undo` deletes the new sheet without restoring the active
flags or two-way contents changed by `CopyScenario` at creation. Undo can
therefore leave an existing scenario frame without an active label. Calc
preserves the original scenario creation history.
[Native scenario creation undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx)

## CALC-925: Redo of a hidden scenario can select a different visible sheet

`ScUndoMakeScenario::Redo` requests the destination sheet even when ordinary
creation hid it and left the source sheet selected. `ScTabView::SetTabNo` then
searches forward before falling back to the previous visible sheet. Calc keeps
that selection order.
[Native scenario redo](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx)
[Native visible-sheet selection](../../vendor/libreoffice-reference/sc/source/ui/view/tabview3.cxx)

## CALC-926: Scenario properties accept a name already used by another sheet

The Edit Scenario dialog skips the uniqueness check used during creation.
The document rejects the attempted rename, but the document shell still saves
the new comment, color and flags. Redo repeats the same sequence. Calc retains
this behavior.
[Native dialog validation](../../vendor/libreoffice-reference/sc/source/ui/dbgui/scendlg.cxx)
[Native scenario modification](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh5.cxx)

## CALC-927: Scenario properties open with Copy entire sheet unchecked

The edit dialog initializes Copy entire sheet to false and does not restore
the saved CopyAll flag. Accepting the unchanged dialog can therefore clear the
flag while the scenario sheet remains visible. Calc preserves the original
option and visibility behavior.
[Native scenario dialog initialization](../../vendor/libreoffice-reference/sc/source/ui/dbgui/scendlg.cxx)

## CALC-928: The Navigator Delete key allows deletion of a protected scenario

The context menu suppresses Delete and Properties when both the base sheet and
the scenario are protected. The Delete key calls the same confirmation without
checking protection. Calc preserves this keyboard behavior.
[Native scenario window](../../vendor/libreoffice-reference/sc/source/ui/navipi/scenwnd.cxx)

## CALC-929: DeleteScenario resolves a sheet name without checking scenario membership

The document shell dispatch resolves the typed ScenarioName to any existing
sheet and calls the single-sheet deletion path. The Navigator supplies only
scenario names. Calc preserves the typed command behavior.
[Native scenario dispatch](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh4.cxx)

## CALC-930: Single-sheet deletion does not capture sheet protection and RTL for Undo

The single-sheet document function stages visibility, link data, tab color and
scenario properties. It does not stage sheet protection or RTL, although the
multi-sheet path does and the shared undo action reads those properties. Calc
preserves the single-sheet path for Navigator deletion.
[Native single-sheet deletion](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx)
[Native multi-sheet deletion](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx)
[Native tab undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx)

## CALC-931: Typed sheet rename checks protection on the displayed sheet

The typed Name command tests protection and group selection on the displayed
sheet before resolving its optional one-based Index. The document function
checks workbook editability and does not recheck protection on the indexed
sheet. The Name property also reports its value when interactive Rename Sheet
is disabled. Calc preserves both dispatch contracts.
[Native rename dispatch and state](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)
[Native document rename](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx)

## CALC-932: The Delete Sheet command can remove the last visible group while hidden sheets remain

The native menu state compares the selected count with the total number of sheets
and checks only the current number of visible sheets. All visible sheets can
therefore be selected and deleted together when an unselected hidden tab
remains. The view reveals a surviving sheet when it has no visible target.
Calc preserves this state and view behavior.
[Native deletion state and selection](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)
[Native fallback tab selection](../../vendor/libreoffice-reference/sc/source/ui/view/tabview3.cxx)

## CALC-933: Typed sheet removal can remove a protected tab from an editable active tab

Menu admission tests protection on the displayed sheet. The typed Index path
then selects the requested target without checking target protection, whereas
interactive removal omits protected marked sheets. Its question uses the
original mark count and can include the protected tabs that survive. Calc
preserves the two native paths and restores sheet protection through vector
deletion undo.
[Native tab-view removal](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)
[Native vector undo preparation](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx)

## CALC-934: The new-sheet count control admits a final group the document rejects

The Insert Sheet dialog sets its upper bound to MAXTAB minus the current
count plus one. The single-sheet method admits that final position, while
the grouped method validates the resulting count as a tab index and requires
one more slot. Calc retains that distinction.
[Native count control](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/instbdlg.cxx)
[Native single and grouped sheet insertion](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx)

## CALC-935: After selection can insert before the last selected sheet

The After branch starts with active tab plus one and searches past the last
selected tab for an insertion position. When the highest marked tab is the
last sheet and a lower tab remains active, the scan has no elements. The
insertion uses active tab plus one, which can precede a marked sheet. Calc
preserves that position.
[Native blank-sheet insertion placement](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)

## CALC-936: The dialog records single sheet insertion before checking name uniqueness

The Insert Sheet dialog checks the name syntax. For a syntactically valid
single name, the tab-view handler records the name and one-based index and
completes the request before the document attempts insertion. A duplicate
therefore closes the dialog and reports a document error after completing
the request. Calc preserves this order.
[Native dialog and tab-view insertion](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)
[Native document insertion error](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx)

## CALC-937: The sheet direction setter toggles and does not check sheet protection

The SheetRightToLeft slot declares a RightToLeft boolean argument. The
handler sets the selected tabs to the opposite of the active sheet's current
direction without reading this argument. The document function also contains
an unresolved protection comment and applies the direction to protected
sheets. Calc preserves both paths.
[Native direction slot](../../vendor/libreoffice-reference/sc/sdi/scalc.sdi)
[Native toggle execution](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwshf.cxx)
[Native sheet layout operation](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx)

## CALC-938: The equal-day change filter ends just after midnight

The Equal and Not Equal date modes set the end time with the encoded value
23595999. The current native time format reads that value as 23,595,999
nanoseconds rather than the end of the day. The Equal mode therefore accepts
only the first 23.595999 milliseconds of the selected day. Calc preserves
that boundary.
[Native date filter normalization](../../vendor/libreoffice-reference/sc/source/core/tool/chgviset.cxx)
[Native encoded time accessors](../../vendor/libreoffice-reference/include/tools/time.hxx)

## CALC-939: The Show Changes dialog displays only the first saved range

The format persists a range list and filtering tests each stored range.
The modeless dialog initializes its range edit from the list's first entry.
Accepting the untouched dialog therefore replaces a multi-range filter with
the first range. Calc preserves this round trip.
[Native Show Changes dialog initialization and acceptance](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/highred.cxx)

## CALC-940: Highlighting toggles can alter the staged formula display flag

[ScTpContentOptions::CBHdl](../../vendor/libreoffice-reference/sc/source/ui/optdlg/tpview.cxx#L406)
initializes its destination to `ViewOption::FORMULAS`. Both the Column/Row
highlighting and Highlight cell in edit mode controls connect to the handler,
while the flag dispatch has no case for either control. Their values are also
stored separately as application preferences by
[`FillItemSet`](../../vendor/libreoffice-reference/sc/source/ui/optdlg/tpview.cxx#L157).

For example, enable Column/Row highlighting while Formulas is off, then change
Page breaks. The first toggle stages `FORMULAS=true` in the local options and
the second makes `FillItemSet` emit those options. The Formulas checkbox still
shows its old value until reset or reopening. This follows the pinned source
handlers. The represented View page keeps its native item mapping. The
highlighting controls are outside this slice, so there is no local replacement
for their upstream dispatch.

## CALC-941: The argument-free status bar action reapplies the current visibility

[`SfxViewFrame::MiscExec_Impl`](../../vendor/libreoffice-reference/sfx2/source/view/viewfrm.cxx#L3408)
sets its argument-free `SID_TOGGLESTATUSBAR` value to the layout manager's
current visibility, then shows or hides the bar according to that same value.
An argument-free request leaves both visible and hidden bars in their original
state. This implementation preserves that request behavior. The Calc View menu
supplies an explicit boolean for the user's intended checked state.

## CALC-942: Selection count is clamped to allocated columns

[`ScTable::UpdateSelectionFunction`](../../vendor/libreoffice-reference/sc/source/core/data/table3.cxx#L3226)
clamps the selected end column to allocated column storage before dispatching
`SUBTOTAL_FUNC_SELECTION_COUNT`. The column implementation counts selected
visible rows even when some cells in the visited column are empty. Selecting
only unallocated columns contributes zero to the metric. This implementation
keeps the original storage boundary and distinguishes that metric from the
geometric row/column count shown in the neighboring status field.

## CALC-943: Changing sheets resets the cell selection lock but keeps the header lock

[`ScTabView::LockModifiers`](../../vendor/libreoffice-reference/sc/source/ui/view/tabview.cxx#L2103)
sets both the cell and header selection engine masks. The ordinary sheet
switch in
[`ScTabView::SetTabNo`](../../vendor/libreoffice-reference/sc/source/ui/view/tabview3.cxx#L1975)
resets the cell engine. The status mode reads the cell engine while header
gestures use the independent header engine. A switch can therefore show
Standard selection while an unchanged header lock still permits adding or
extending header selections. The implementation retains the two masks and
the original reset boundary.

## CALC-944: Selected horizontal page moves mirror RTL while ordinary page moves use sheet order

In [the ordinary horizontal page slots](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh4.cxx#L204),
Page Right passes the positive repeat and Page Left passes the negative repeat.
[The selected slots](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh4.cxx#L262)
first reverse the horizontal repeat for an RTL sheet and then use it to extend
the block. On an RTL sheet with three complete columns per page, an ordinary
Page Right from column G moves to J, while Select Page Right extends the
range from G to D. A selection lock that routes to the selected slot has the
same effect. This may follow an intended distinction between sheet order and
visual selection. The implementation retains both source directions.

## CALC-945: Marked traversal treats protected cells differently by axis

[The vertical traversal](../../vendor/libreoffice-reference/sc/source/core/data/table1.cxx#L1667)
calls `SkipRow` with the sheet protection flag, even when the caller passed
`bUnprotected = false`. [The horizontal traversal](../../vendor/libreoffice-reference/sc/source/core/data/table1.cxx#L1706)
tests cell protection only when the caller requested an unlocked destination.
A marked walk can therefore skip a locked cell in the vertical direction even
when the same source contract would admit it in the horizontal direction.
This may reflect a distinction between input and cursor selection. The Calc
port retains both rules.

## CALC-946: Move direction policy can override the Move Selection checkbox sensitivity

[ScTpLayoutOptions::Reset](../../vendor/libreoffice-reference/sc/source/ui/optdlg/tpview.cxx#L774)
sets the Enter movement checkbox sensitivity from the read-only state of
MoveSelection. After loading the direction, it sets the sensitivity of
that same checkbox again using the read-only state of
MoveSelectionDirection. Consequently, different policy states can leave the
checkbox enabled when its own setting is read-only, or disabled when only the
direction is read-only. The source direction control also has a separate
sensitivity rule in AlignHdl. The represented browser profile has no
administrative read-only settings, so this condition is dormant in its
General page.

## CALC-947: Enter clears the clipboard even when paste does not change the sheet

[ScGridWindow::KeyInput](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L3852)
calls the clipboard paste operation and then clears the clipboard and the copy
border unconditionally. The paste operation can return without changing the
sheet after the user declines the overwrite warning. With Enter Paste Mode
active, refusing that warning can therefore consume the copied cells. Calc
preserves the terminal paste-mode behavior. Its asynchronous browser clipboard
adapter checks that the payload has not been replaced before attempting to
clear it.
## CALC-948: Two-digit AutoSum subtotal selectors enter the range selection

[ScInputWindow::AutoSum](../../vendor/libreoffice-reference/sc/source/ui/app/inputwin.cxx#L814)
sets the range selection start to the opening parenthesis plus three for every
subtotal. This selects the separator as well as the range with the two-digit
VAR and VARP selectors `10` and `11`. For example, the selection in
`=SUBTOTAL(10;A1:A3)` starts at `;A1:A3`. Replacing it can consume the separator.
The formula bar retains the original selection endpoints.

## CALC-949: Subtotal extrema and variance handle single references differently from ranges

[ScInterpreter::ScMin](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L3740),
[ScMax](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L3897),
and [GetStVarParams](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L4055)
read a single referenced cell directly. Their double-reference branches instead
construct ScValueIterator with the subtotal flags. A hidden cell can contribute
through a single reference even when selector `101` through `111` excludes it
from a range. The interpreter retains the source distinction in these
statistical operations.

## CALC-950: The position of a matrix argument can change an extrema error

[ScInterpreter::ScMin](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L3740)
and [ScMax](../../vendor/libreoffice-reference/sc/source/core/tool/interpr1.cxx#L3897)
store a matrix's encoded error in the last-read value. An ordinary scalar
argument popped next can overwrite that value before the final error check.
For the matrix `[1, #VALUE!, 1]` and the scalar `2`, MIN reports the error
when the matrix is the first argument, and returns 2 when the matrix is last.
The statistical interpreter retains this reverse-stack behavior.


## CALC-951: The Name Box can suggest defining an existing named formula

[ScPosWnd input classification](../../vendor/libreoffice-reference/sc/source/ui/app/inputwin.cxx#L2454)
looks for names that resolve to a range. A document-scoped named formula that
returns a scalar fails this lookup. If its name has valid syntax and the current
selection is rectangular, the Name Box suggests defining a new range for the
same name. The [Enter handler](../../vendor/libreoffice-reference/sc/source/ui/app/inputwin.cxx#L2573)
then sees the existing definition and leaves the workbook unchanged. Calc retains
that classification and the duplicate-name guard.

## CALC-952: A multi-sheet named area selects only its first sheet

[ScRangeUtil::MakeRangeFromName](../../vendor/libreoffice-reference/sc/source/core/tool/rangeutl.cxx#L346)
uses the start sheet for both endpoints of the returned range. A named reference
from `First.C4` to `Second.E6` therefore resolves to `First.C4:E6` in the Name Box.
Calc keeps the original column and row endpoints and uses the first sheet for
the selection. The named expression itself still refers to both sheets.

## CALC-953: A leading sign changes whether cell input keeps rich formatting

[Cell-shell input dispatch](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/cellsh3.cxx#L240)
routes an input status with an EditTextObject into the string overload of
EnterData when the visible input starts with equals, plus or minus. When
[checkFormula rejects a signed number](https://github.com/LibreOffice/core/blob/9bc445578031fecf56086729d8e4940c77e14d65/sc/source/ui/view/viewfunc.cxx#L685),
that overload calls applyText without the EditTextObject. An otherwise
identical unsigned edit goes through the EditTextObject overload.

With General number formatting, superscripting part of `+123` and committing
can therefore store an ordinary numeric cell while the same operation on
`123` keeps the rich cell. This follows the pinned dispatch and admission
order. The source does not establish whether the difference is intentional.
The Calc cell input retains that distinction.

## CALC-954: One cell edit can add separate input and formatting Undo steps

[ScInputHandler::EnterHandler2](../../vendor/libreoffice-reference/sc/source/ui/app/inputhdl.cxx#L3628)
dispatches the input status before applying a cursor-only pattern for
uniform character attributes. The comment at that call asks whether the
format action should be combined with input. The input action has already
finished by then, so one Undo can restore the cell format while leaving
the newly entered value in place. The next Undo restores the prior value.
Calc keeps that ordering. Mixed character formatting remains part of the
input object.

## CALC-955: Shrink can produce a smaller font from a larger starting height

[EditView::ChangeFontSize](../../vendor/libreoffice-reference/editeng/source/editeng/editview.cxx#L1632)
uses the previous standard size at or below the maximum entry in the
font size table. Above the last entry, the scan reaches the terminator
and falls back to a ten-percent reduction. At the upper end, 96 pt
therefore becomes 88 pt while 97 pt becomes 87.3 pt. Calc preserves the
native choice of branch when the worksheet cell edit view owns the
command.

## CALC-956: Reset Attributes at the caret can leave the next character formatted

[ScEditShell](../../vendor/libreoffice-reference/sc/source/ui/view/editsh.cxx#L135)
passes the collapsed edit selection through to
[EditDoc::RemoveAttribs](../../vendor/libreoffice-reference/editeng/source/editeng/editdoc.cxx#L3800).
An existing hard attribute that ends at the caret keeps its endpoint.
[ContentNode::ExpandAttribs](../../vendor/libreoffice-reference/editeng/source/editeng/ContentNode.cxx#L87)
can then expand that attribute across characters inserted at the caret.
For example, if only `ab` in `abcd` has text shadow, placing the caret
after `b`, invoking Reset Attributes and typing `!` leaves shadow on
`ab!`. Calc preserves the distinction between clearing a pending caret
attribute and continuing the preceding hard attribute.

## CALC-957: Maximum positive character spacing can wrap to a negative value

The [Position page](../../vendor/libreoffice-reference/cui/uiconfig/ui/positionpage.ui#L20)
accepts spacing from −1000 pt to 1000 pt.
[SvxCharPositionPage::FillItemSet](../../vendor/libreoffice-reference/cui/source/tabpages/chardlg.cxx#L3015)
converts that input to the edit pool metric and narrows it to a signed
16-bit value. Calc's [edit pool](../../vendor/libreoffice-reference/sc/source/core/data/poolhelp.cxx#L45)
uses hundredths of a millimeter. In that pool, entering 1000 pt produces
35278 before narrowing and −30258 in the stored item. Calc preserves
this narrowing in the browser Position page.

## CALC-958: Optical sizing in a cell edit is omitted from its ODS text run

The [EditEngine pool](../../vendor/libreoffice-reference/editeng/source/editeng/eerdll.cxx#L165)
registers optical sizing, and the [Position page](../../vendor/libreoffice-reference/cui/source/tabpages/chardlg.cxx#L3063)
can put it into the selection. The Calc-specific
[ODS edit attribute table](../../vendor/libreoffice-reference/sc/source/filter/xml/editattributemap.cxx#L16)
has no entry for that item. Calc retains it in the active document and
uses it for browser glyph paint. ODS serialization follows the pinned
attribute table, so reopening an ODS file loses that setting.


## CALC-959: Insert Current Time treats an actual null-date value as blank

[ScViewFunc::InsertCurrentTime](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun6.cxx#L404)
uses the cell's numeric value to decide whether a date-formatted cell
has a date to combine with the current time. A stored date equal to the
workbook's null date has the same numeric value, zero, as a blank cell.
Both take the time-only branch and receive the standard time format.
Calc preserves the zero-value test.

## CALC-960: Unicode notation uses whole draft text at a later paragraph's caret

[ScEditShell::Execute](../../vendor/libreoffice-reference/sc/source/ui/view/editsh.cxx#L345)
reads the entire EditEngine text when the edit caret has no selected
range, then scans from the caret's paragraph-relative index in that
text. The replacement range stays in the caret's paragraph. For
example, with `U+0041` in the first paragraph and `second` in the
second, toggling at the end of `second` replaces it with `A`. With
an explicit selection of `second`, the command reads the selected text
instead. Calc preserves the original text source and position rule.

## CALC-961: Unicode notation accepts isolated surrogate code units

[ToggleUnicodeCodepoint::StringToReplace](../../vendor/libreoffice-reference/i18nutil/source/utility/unicode.cxx#L1235)
uses the Unicode code-point range predicate, which includes surrogate
values. [The RTL insertion helper](../../vendor/libreoffice-reference/include/rtl/character.hxx#L493)
writes those values as single UTF-16 units even though the string-buffer
API documents scalar values. The input `U+d800` can therefore produce a
lone high surrogate in the edit draft. The browser port preserves this
round trip in the shared converter.

## CALC-962: Title case clips the first word using the final paragraph's offset

[ImpEditEngine::TransliterateText](../../vendor/libreoffice-reference/editeng/source/editeng/impedit4.cxx#L2977)
clamps the first paragraph's first selected word to the end index of
the complete selection. When that endpoint is in another paragraph,
its offset belongs to the other paragraph. Selecting all of
`aBC def\nz` and applying title case produces `ABC Def\nZ` instead
of lowering the rest of the first word. Calc retains the original
paragraph-relative comparisons.

## CALC-963: Title case appends the low surrogate of a supplementary initial character twice

[transliterate_titlecase_Impl](../../vendor/libreoffice-reference/i18npool/source/transliteration/transliteration_body.cxx#L250)
extracts the first code point but starts the lowercase tail at UTF-16
index one. If the first character occupies two units, that index is
inside the same character. The title-case path and its source offsets
retain the extra low surrogate.

## CALC-964: Cycle Case targets the worksheet beneath a changed edit draft

[The worksheet shell stays active below the edit shell](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh4.cxx#L882).
[Cycle Case belongs to the worksheet shell](../../vendor/libreoffice-reference/sc/sdi/cellsh.sdi#L275),
while the [edit shell only binds the direct modes](../../vendor/libreoffice-reference/sc/sdi/editsh.sdi#L82).
The command can change the stored cell while a modified draft at the
same address remains visible. [The input handler ignores that refresh](../../vendor/libreoffice-reference/sc/source/ui/app/inputhdl.cxx#L4435),
so subsequently accepting the draft can replace the converted value.

## CALC-965: The typed Optimal Row Height slot keeps remembered padding in different units

The typed row-height command converts its hundredths-of-a-millimeter
argument to twips for sizing but writes the original argument to
`ScGlobal::nLastRowHeightExtra`. The metric dialog reads that field as
twips and stores live dialog results in twips. The corresponding column
slot stores the converted twips. Calc preserves the mismatch.

- [Original typed row-height and dialog paths](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh3.cxx#L645)
- [Original typed column-width path](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh3.cxx#L750)

## CALC-966: AutoOutline uses the first accepted formula on each summary row or column

The formula scan stops after the first successful group insertion for
each row when deriving row groups, and for each column when deriving
column groups. Two formulas on the same summary column can refer to
different disjoint spans and only the earlier formula supplies a group.
The same rule applies across a summary row. Calc preserves this order
and stopping condition.

- [Row and column outline scans](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L4116)
- [Formula scan stops at the first matching element](../../vendor/libreoffice-reference/sc/inc/mtvfunctions.hxx#L400)

## CALC-967: Matrix fragment checks advance differently in marked selections

When a marked row interval starts partway through a formula storage
block, the marked-selection scan advances its logical row by the block
end index, including the initial offset. The rectangular block scan
advances by the number of rows it visited and subtracts that offset.
The marked-selection path can therefore skip a later matrix and admit
a selection that the corresponding rectangle rejects. Calc retains
both source paths and their distinct outcomes.

- [Rectangular matrix edge scan](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L114)
- [Marked selection matrix fragment scan](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L195)

## CALC-968: Grouped matrix entry records history for the active block only

The live matrix operation installs a master and members on each marked
sheet. It builds the undo document from the view's original range,
which can name just the active sheet even when other sheets are
grouped. Redo explicitly marks only that range's first sheet. Calc
retains the source distinction between live group insertion and the
recorded range.

- [Matrix entry snapshot and insertion](../../vendor/libreoffice-reference/sc/source/ui/operation/EnterMatrixOperation.cxx#L74)
- [Matrix redo marks one sheet](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk.cxx#L2072)

## CALC-969: Matrix redo omits the automatic spill check

An inferred input area checks for occupied cells before filling matrix
members. Undo records the area and source formula, while redo invokes
matrix insertion with the default spill check disabled. Redo can
therefore overwrite a cell that blocked the initial spill. Calc
retains these source entry and redo arguments.

- [Matrix insertion checks blockers only when requested](../../vendor/libreoffice-reference/sc/source/core/data/documen4.cxx#L381)
- [Matrix redo insertion](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk.cxx#L2082)

## CALC-970: Collapsing a blocked matrix removes foreign matrix references

The blocker scan compares the origin of each matrix reference with the
declared master. A reference from another matrix therefore counts as a
blocker. The collapse loop then deletes every reference cell inside the
declared range, including the foreign reference that triggered the
collapse, despite the comment describing only the master's own members.
Calc retains both source predicates.

- [Blocker ownership test](../../vendor/libreoffice-reference/sc/source/core/data/documen4.cxx#L317)
- [Collapse reference deletion](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh5.cxx#L558)

## CALC-971: Repeating a pasted matrix origin uses the empty formula string

Pasting an array origin passes compiled tokens and an empty formula
string to matrix entry. History keeps both and uses the tokens on redo.
Repeat instead calls the view with only the recorded empty string.
Calc retains the source dispatch for both operations.

- [Clipboard origin entry](../../vendor/libreoffice-reference/sc/source/ui/view/cliputil.cxx#L319)
- [Matrix redo and repeat](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk.cxx#L2072)

## CALC-972: Cut history skips spill reconciliation done by the live Cut command

Cut reconciles expanded and blocked matrices after deleting the source
cells. Undo of Cut restores the source and broadcasts its cells, but
does not run the same shell reconciliation. This can restore a blocker
inside the expanded range if the live Cut had released the spill and the
formula does not depend on the blocker cell. Calc preserves the original
history and the live Cut boundaries.

- [Live Cut reconciliation](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L259)
- [Cut undo and redo body](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk.cxx#L885)

## CALC-973: Single-range paste skips the multi-range spill reconciliation

The normal single-range paste returns after updating the document and
its view. The separate paste-to-multiple-ranges path explicitly checks
spilled arrays. If a normal paste empties a blocker that is outside the
formula's input dependencies, no corresponding shell reconciliation
runs. Calc retains this distinction for the single-range path.

- [Single-range paste returns](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1667)
- [Paste-to-multiple-ranges reconciliation](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L2032)

## CALC-974: Successful disjoint-destination paste returns false

The single-source paste-to-multiple-ranges branch updates the workbook,
records its history action and runs the post-paste hook, then returns
false. Calc preserves that return value. The browser uses the existing
shell change generation to publish an applied clipboard action.

- [Multi-range paste return](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L2005)
- [Clipboard caller](../../vendor/libreoffice-reference/sc/source/ui/view/cliputil.cxx#L391)

## CALC-975: Disjoint paste Undo snapshots only the marked range's sheet

The native destination loop applies the paste to every selected sheet.
Its undo document has slots for all selected sheets, but each snapshot
uses the original block's sheet endpoints, and the document copy loop
only visits those endpoints. Undo clears the pasted destinations on all
selected sheets, so a pre-existing value on an uncaptured sheet can be
lost. Calc follows the native snapshot and restore ranges.

- [Disjoint paste snapshots](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1911)
- [Document snapshot sheet loop](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L2232)
- [Paste Undo iterates selected sheets](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk.cxx#L1117)

## CALC-976: Multi-range copy checks array fragments starting at the second block

The source initializes its geometry from the first selected block and
starts the loop at the following block. Matrix-fragment admission is
inside that loop. The first block can therefore split an array while the
same fragment in a later block is rejected. Calc retains the source
loop's admission order.

- [Initial geometry and fragment check](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L476)

## CALC-977: Formats-only multi-source paste can clear destination values

The native multi-source copy deletes the destination's contents before
inserting copied cells whenever Skip Empty Cells is off. It does so
even if the insertion flags request only attributes. The corresponding
Undo snapshot then contains only attributes. Calc retains the original
deletion and snapshot masks for this route.

- [Multi-source pre-delete](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3200)
- [Multi-source undo snapshot](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1751)

## CALC-978: Rectangular paste can warn about occupied filtered destination cells

The original rectangular paste checks the complete worksheet rectangle for
replacement. The later native document copy visits only the working list
of visible destination ranges. Cells populated exclusively in filtered
rows therefore trigger the overwrite warning even though those cells
retain their contents. Calc preserves the warning geometry and copy geometry.

- [Overwrite uses the complete display rectangle](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1344)
- [Document copy receives the visible destination ranges](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1498)

## CALC-979: A larger-source confirmation can leave the filtered destination too short

Native rectangular paste asks for confirmation when the visible destination
has fewer rows than the clipboard. After acceptance it adjusts the filtered
selection only when its physical height is at most the clipboard height.
If the physical range is taller, only the visible rows in the existing
range receive data, even when fewer than the clipboard contains. Calc
preserves the separate visible-row and physical-height tests.

- [Larger-source confirmation and physical height guard](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1250)

## CALC-980: Skip Empty can clear a destination opposite a packed empty cell

During rectangular paste with Skip Empty, the column pre-delete step reads
the occupied spans in the original clipboard coordinates, including
filtered rows. The subsequent copy compacts visible rows. A filtered
populated cell can therefore clear a destination that eventually
corresponds to an empty visible source cell. Calc preserves the order and
coordinate contracts of the native deletion and copy.

- [Column pre-delete reads original source spans](../../vendor/libreoffice-reference/sc/source/core/data/column4.cxx#L152)
- [Document copy filters source row runs](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L2874)

## CALC-981: Pasting only numbers from a merged range can split the destination merge

The rectangular paste checks the source merge and destination overlap
before the insertion mask is applied. It can unmerge the destination
even when the clipboard command requests numbers only. The subsequent
paste does not reinstall the source merge because attributes are excluded.
The native list action still groups the unmerge with the paste.

- [Destination unmerge precedes mask-based copying](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1400)
- [The actual insertion uses the requested mask](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1498)

## CALC-982: Clipboard overlap checks all selected sheets but unmerges only the start sheet

The rectangular paste preflight tests for overlap across selected sheets.
When it finds any, it opens the attribute iterator on the start sheet
only. A merge on another selected sheet can therefore trigger unmerge
processing on the start sheet but is not scanned by that processing.
Calc retains the scope of both source operations.

- [Overlap query over selected tabs](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1007)
- [The unmerge iterator is bound to the start sheet](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1401)

## CALC-983: Arithmetic paste can change filtered destination rows

Rectangular paste sends only visible target runs to the native clipboard
copy. Its later arithmetic phase still mixes the entire display range
with the original destination snapshot. A number in a filtered row
therefore mixes with its unchanged value. Add doubles that number.
Calc retains these separate copy and arithmetic ranges.

- [Clipboard copy uses the filtered destination list](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1498)
- [Arithmetic uses the complete display range](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1530)

## CALC-984: Empty destination operands use different ordering for formulas and numbers

With a blank original destination in an allocated snapshot column, numeric subtraction computes zero
minus the pasted number. The formula case builds the pasted formula
as its left operand and zero as its right operand. Calc preserves that
ordering for the other noncommutative operation as well.

- [Empty source branch in the native mix handler](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L1872)

## CALC-985: Transposed All links can omit cells in a consecutive empty source run

The transpose handler visits each row of an empty block. With All and
As Link enabled, it calls the link helper with the first source row of
the block on every iteration. An unfiltered empty run of multiple rows
therefore creates only the reference to its first row. Calc keeps the
source run address and iteration order.

- [Empty block link writes the run start](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L991)

## CALC-986: Paste as Link into disjoint targets uses ordinary cell copies

The disjoint destination handler receives the link request and stores it
in the Undo options, then passes false for the actual clipboard copy.
The resulting cells do not reference the original source addresses.
Calc preserves that destination-specific call contract.

- [Disjoint target copy explicitly disables link mode](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1943)
- [Undo options retain the requested link mode](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1986)

## CALC-987: Single-row link pastes can link empty cells with a selective mask

The optimized single-row paste constructs source references before the
ordinary content mask checks. An allocated empty source cell in that row
can therefore become a link without All enabled, while the ordinary
clipboard scan skips empty cells. Calc preserves that optimization order.

- [Single-row context builds the link before inspecting source content](../../vendor/libreoffice-reference/sc/source/core/data/clipcontext.cxx#L196)
- [Ordinary content scan skips empty cells first](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L1275)

## CALC-988: Workbook unlock request completes after a rejected password

After the password dialog is accepted, the workbook protection slot calls
Unprotect, appends a false protection argument and marks the request done.
It uses the same completion when password verification fails. The browser
slot preserves the completion and refreshes the checked state from the
unchanged document.

- [Workbook unlock request completion](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh3.cxx#L1548)
- [Document password verification](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx#L1996)

## CALC-989: Cancelling the change comment dialog keeps edits committed during navigation

Previous and Next apply the edited comment before selecting a different
action. Cancel discards the draft for the current action and keeps edits
already applied during navigation. These comment updates have no dedicated
Undo action. Calc preserves both behaviors.

- [Navigation commits the current comment](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/redcom.cxx#L149)
- [Document comment update and native Undo note](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh3.cxx#L643)

## CALC-990: Inline line breaks and tabs disappear when an ODS change comment is reopened

The change tracking exporter writes an entire comment into one paragraph.
It represents tabs and line breaks with inline ODF elements. The plain
content import context expands spaces and skips those two inline elements.
A comment therefore loses them on an ODS roundtrip. Paragraph boundaries in
imported comments still supply line breaks. Calc preserves this behavior.

- [Original change comment serialization](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLChangeTrackingExportHelper.cxx#L125)
- [Original inline element handling](../../vendor/libreoffice-reference/sc/source/filter/xml/xmlconti.cxx#L39)

## CALC-991: New Style validates the raw name before removing leading spaces

The naming dialog checks for a reserved name or an existing user style
using the raw input. After acceptance, GetName strips leading ASCII spaces.
A name whose trimmed form already exists can therefore reach style
replacement without the expected warning. Calc preserves this order.

- [Original raw name validation](../../vendor/libreoffice-reference/sfx2/source/dialog/newstyle.cxx#L33)
- [Original name returned after stripping leading spaces](../../vendor/libreoffice-reference/include/sfx2/newstyle.hxx#L67)

## CALC-992: Updating a mixed cell-style selection creates an empty Undo entry

When no uniform style is selected, the update command still finishes and
queues style-modification history with empty before and after snapshots.
Undo and Redo leave the workbook styles as they were. Calc preserves
the original history entry.

- [Original update branch and history flag](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsha.cxx#L1281)
- [Style edit history registration](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsha.cxx#L1776)

## CALC-993: The active cell can enable a selection list that has no entries

The command state checks for any string or edit cell in the column,
including the active cell. The text collector then excludes the active
cell. A column whose sole text value is in the active cell enables the
command without displaying a popup. Calc preserves both decisions.

- [Whole-column selection data check](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3926)
- [The column collector skips the active cell](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L2929)

## CALC-994: Formula completion omits names scoped to the current sheet

The compiler resolves a sheet-local name before looking in the workbook's
name collection. Formula AutoInput enumerates the workbook collection, so
a valid sheet-local name can evaluate successfully and be absent from the
completion list. Calc preserves the original completion scope.

- [Names collected for formula completion](../../vendor/libreoffice-reference/sc/source/core/data/documen3.cxx#L1691)
- [Formula name lookup with local precedence](../../vendor/libreoffice-reference/sc/source/core/tool/compiler.cxx#L3799)

## CALC-995: The Function Wizard Structure tree consumes one argument for an IF jump token

The wizard compiler emits an ordinary FAP token with the argument count.
The token's parameter count query takes the jump opcode branch before
reading that count. The Structure tree consumes one child while walking
RPN backward. For `=IF(1;"a;b";"c")`, the IF node consumes the final
argument. The formula editor and calculation still use all three
arguments. Calc preserves the token query and tree traversal.

- [Original FAP token construction](../../vendor/libreoffice-reference/formula/source/core/api/FormulaCompiler.cxx#L2001)
- [Original jump opcode parameter count](../../vendor/libreoffice-reference/formula/source/core/api/token.cxx#L96)
- [Original Structure tree traversal](../../vendor/libreoffice-reference/formula/source/ui/dlg/formula.cxx#L592)

## CALC-996: A hidden destination row changes how Fill Down handles an empty source

The original simple fill clears the destination area in advance when there are
zero hidden rows and columns. A hidden row or column switches to individual
writes. In the individual-write branch, an empty source skips the content
write and still applies the source pattern to visible targets. With empty A1,
hidden A2 and value 19 in A3, filling down over A1:A3 keeps 19 in upstream.
Showing A2 before the same fill clears A3. Calc preserves both branches.

- [Destination-wide deletion and filtering](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L2228)
- [Empty source skips content writes](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L2367)
- [Mounted directional fill regression](../../apps/office/src/sc/browser/presentation/calc-fill-simple.test.tsx)

## CALC-997: Merging a full number-format locale block can publish an unallocated key

The native formatter computes the next locale-relative format key and warns
when the locale block has no space. It still records the changed key in the
exchange table. Calc preserves that ordering for clients of the exchange table.

- [Original formatter merge](../../vendor/libreoffice-reference/svl/source/numbers/zforlist.cxx#L3871)

## CALC-998: Redo of sheet import restores cells without restoring the source-sheet link

The import operation registers the source file and assigns link settings to each
inserted sheet. Its undo action captures worksheet cells, tab color, scenario
metadata and protection in the redo document. Its redo path creates new sheets
and restores those fields. The source-sheet descriptor is absent from both
history passes. Calc preserves the native redo path. A save before undo still
records the original linked sheet source.

- [Native source link registration](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L2805)
- [Native import undo and redo](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx#L1021)

## CALC-999: Undoing a linked-sheet refresh leaves the refreshed print ranges

A table-link refresh replaces the destination print ranges in
`ScDocument::TransferTab`. The refresh history makes its worksheet snapshots
through `CopyToDocument` and explicitly copies the link fields and tab color.
It neither captures nor restores print settings. Undoing a refresh therefore
restores the original cells and source fields while retaining the last
transferred print ranges. Calc preserves the original history scope.

- [Native print-range replacement](../../vendor/libreoffice-reference/sc/source/core/data/documen2.cxx#L1085)
- [Native linked-sheet refresh history](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L1390)

## CALC-1000: The first area-link import checks sheet edges even when it does not shift cells

`ScDocFunc::InsertAreaLink` can start the first refresh with cell insertion
disabled. `ScAreaLink::Refresh` still calls `CanFitBlock`, which checks whether
an insertion would split merged cells or push content off the sheet.
A merge beyond the copied data can therefore prevent the initial copy.
The already-registered empty link remains available for undo. Calc preserves
that sequence.

- [Native area-link registration and first refresh](../../vendor/libreoffice-reference/sc/source/ui/docshell/docfunc.cxx#L2528)
- [Native fit admission before the insert decision](../../vendor/libreoffice-reference/sc/source/ui/docshell/arealink.cxx#L323)
- [Mounted Calc regression](../../apps/office/src/sc/browser/presentation/calc-external-data.test.tsx)

## CALC-1001: Structural shift listener teardown offsets stationary formula groups

A shared formula group can stay at its original coordinates while references in
its code change because a different column or row strip shifts.
`UpdateRefOnNonCopy::updateRefOnShift` uses an end-listening context with the
inverse shift delta whenever it rebuilds group listeners, including for a group
whose position stayed fixed. The end-listening context adds that delta to the
member's current position when resolving the old relative references. Listener
removal can therefore look up a different address than the formula's original
relative reference. Calc preserves the source offset.

- [Native shared formula shift and listener teardown](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L2094)
- [Native previous-position calculation](../../vendor/libreoffice-reference/sc/source/core/data/listenercontext.cxx#L53)
- [Calc structural formula regression](../../apps/office/src/sc/source/core/data/column.shift.test.ts)

## CALC-1002: A row deletion shifts default-column formatting on unaffected sheets

The workbook sends non-copy reference updates to every sheet. Each sheet deletes
rows from its default column when the vertical delta is negative, including
sheets outside the update's tab interval and columns outside the shifted strip.
Calc preserves this behavior at the default-column owner.

- [Native all-sheet reference dispatch](../../vendor/libreoffice-reference/sc/source/core/data/documen3.cxx#L1102)
- [Native default-column deletion](../../vendor/libreoffice-reference/sc/source/core/data/table1.cxx#L1913)
- [Calc workbook structural reference regression](../../apps/office/src/sc/source/core/data/document.reference-shift.test.ts)

## CALC-1003: An adjacent named range can expand across an unrelated strip

With reference expansion enabled, a non-intersecting absolute named range
can expand when its bottom or right edge is adjacent to the insertion boundary.
The checks for those edges omit the other coordinate axis. An insertion in a
different column can therefore extend the named range downward. Calc preserves
the named-expression path.

- [Native bottom and right named range expansion](../../vendor/libreoffice-reference/sc/source/core/tool/token.cxx#L4089)
- [Calc named range expansion regression](../../apps/office/src/sc/source/core/data/document.reference-shift.test.ts)

## CALC-1004: Database filter criteria use a moving boundary within one column edit

When a structural edit changes the two column edges by different amounts,
`ScDBData::MoveTo` adjusts filter fields at the passed column boundary. It adds
the left-edge delta to that boundary inside the loop for each stored criterion.
If the left edge also moves, later criteria can be evaluated against a different
boundary. Calc preserves this ordering for the represented filter criteria.

- [Native database reference adjustment](../../vendor/libreoffice-reference/sc/source/core/tool/dbdata.cxx#L1279)
- [Native filter field loop](../../vendor/libreoffice-reference/sc/source/core/tool/dbdata.cxx#L705)

## CALC-1005: Deleting the tail of a hidden outline can skip the original outline snapshot

When a row deletion removes the bottom of a group and ends exactly at its
last row, the outline shrinks without setting the flag that requests the
original outline for undo. Inserting rows after the shortened group expands it
only if the group is visible. A hidden group can therefore stay shortened
after the inverse insertion. Calc preserves the native flag and insertion rule.

- [Native outline insertion and deletion cases](../../vendor/libreoffice-reference/sc/source/core/data/olinetab.cxx#L603)
- [Calc row operation regression](../../apps/office/src/sc/source/core/data/document.rows.test.ts)

## CALC-1006: An empty sheet mark updates references without shifting cell storage

Supplying a sheet mark sets the initial reference-update interval to all
existing sheets. If the mark contains no selected sheets, the native interval
finder leaves those initial bounds in place. Insertion and deletion still run
their reference phase over that interval, whereas the later storage loop
visits only selected sheets. Calc preserves the distinction. Normal sheet
selections provide at least one selected tab.

- [Native first selected interval and operation staging](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L1240)
- [Calc empty mark regression](../../apps/office/src/sc/source/core/data/document.rows.test.ts)

## CALC-1007: Horizontal reference updates reuse the first selected sheet interval

Column insertion and deletion advance the selected sheet interval for
broadcast areas. Both operations store only the first interval in the
reference context before traversing the intervals again. The loop advances its
local interval bounds without assigning them back to the reference context.
With sheets one and three selected, sheet one can receive two reference
adjustments while sheet three receives none. The actual column stores still
move on both selected sheets. Calc preserves both loops independently.

- [Native column insertion and deletion](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L1600)
- [Calc disjoint sheet regression](../../apps/office/src/sc/source/core/data/document.columns.test.ts)

## CALC-1008: A note in the discarded column can move into the inserted columns

The native column insertion capacity test checks cell contents and covered
horizontal merges at the right edge. The cell contents test does not count
notes. The full-height insertion then swaps the entire column stores, including
notes, with the columns that would otherwise be empty. A note by itself in the
last column can therefore reappear in the newly inserted column. Calc keeps
the native capacity test and store swap.

- [Native column admission](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L641)
- [Native whole-column swap loop](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L320)
- [Calc right-edge note regression](../../apps/office/src/sc/source/core/data/document.columns.test.ts)

## CALC-1009: A newly inserted column at the right edge can miss the original width

Whole-column insertion fills the new positions with the standard width and
copies widths back from the moved columns. The copy length uses the maximum
column index minus the insertion count and starting index. When inserting one
column at the penultimate index, the source column moves to the last valid
position but the copy length is zero. The inserted column retains the standard
width. Calc preserves the original bound.

- [Native width-copy loop](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L287)
- [Calc terminal column regression](../../apps/office/src/sc/source/core/data/document.columns.test.ts)

## CALC-1010: Column deletion undo omits the independent filtered-column intervals

The column deletion history copies whole columns into an undo document.
ScTable::CopyToTable copies column widths, column flags, hidden-column intervals
and manual breaks. Unlike CopyToClip, it does not copy FilterData's independent
filtered-column intervals. A deleted column's hidden state can therefore return
on undo while the separate filtered state remains cleared. Calc preserves the
native copy contract.

- [Native column copy and geometry](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L1412)
- [Native clipboard copy for independent filter intervals](../../vendor/libreoffice-reference/sc/source/core/data/table2.cxx#L490)
- [Calc column deletion undo regression](../../apps/office/src/sc/browser/presentation/calc-column-edit.test.tsx)

## CALC-1011: Changing the Insert Cells radio choice can enable a count for marked cells

The dialog constructor disables the count fields when the view has a marked
selection. The row and column toggled signal updates the two fields using only
the active radio button. Selecting either whole-axis option then enables its
count even while the existing selection remains marked. The operation adds the
extra count to the selected extent. Calc preserves the constructor and toggle
behavior.

- [Native count initialization and radio signal](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/inscldlg.cxx#L102)
- [Calc Insert Cells regression](../../apps/office/src/sc/browser/presentation/calc-cell-shift-dialog.test.tsx)

## CALC-1012: Counted column insertion also validates the row extent

The insertion operation adds the extra count to both ending coordinates. It
checks the resulting row extent before expanding a column insertion to the full
sheet height. A request for two columns from a cursor on the last row can fail
even when the columns would fit. Calc preserves the original row check.

- [Native range calculation and row validation](../../vendor/libreoffice-reference/sc/source/ui/operation/InsertCellsOperation.cxx#L222)
- [Calc counted column insertion regression](../../apps/office/src/sc/browser/presentation/calc-cell-shift-dialog.test.tsx)

## CALC-1013: The Delete Cells dialog completes through an Insert Cell request slot

The accepted Delete Cells callback constructs a fresh request with
`FID_INS_CELL`. It then calls the deletion helper, which runs the chosen delete
mode and appends the typed `FID_DELETE_CELL` flags. Calc preserves those two
identifiers in the dialog callback and its completion.

- [Native Delete Cells dialog callback](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx#L475)
- [Native deletion completion](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx#L259)

## CALC-1014: Area link history can extend the recorded destination during replay

Area link undo and redo assign the recorded destination to the live link
before running `FitBlock`. Its row and column operations also apply the
normal area-link reference update to the live destination. When replay grows
both dimensions, the final row can therefore move again even though the
restored cells occupy the recorded rectangle. The subsequent history lookup
uses the source properties and the starting cell. Calc preserves the update
order and anchor-based lookup.

- [Native area-link undo and redo order](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L1711)
- [Native area-link reference update](../../vendor/libreoffice-reference/sc/source/core/data/documen8.cxx#L1074)
- [Native link descriptor lookup](../../vendor/libreoffice-reference/sc/source/ui/docshell/arealink.cxx#L175)
- [Calc link history regression](../../apps/office/src/sc/browser/presentation/calc-links.test.tsx)

## CALC-1015: FitBlock grows workbook names and leaves equivalent sheet-local names unchanged

`ScDocument::UpdateGrow` updates the global named-expression collection and
then walks the formula cells on each sheet. The table traversal visits the
formula columns. A sheet-local named range with the same absolute definition
therefore keeps its previous bounds while a workbook name grows to cover the
new cells. Calc preserves those two routes.

- [Native document growth routing](../../vendor/libreoffice-reference/sc/source/core/data/documen3.cxx#L1182)
- [Native table formula traversal](../../vendor/libreoffice-reference/sc/source/core/data/table1.cxx#L2013)
- [Calc growth regression](../../apps/office/src/sc/source/core/data/document.fit-block.test.ts)

## CALC-1016: Structural area link refresh can discard a local note permanently

The structural refresh uses `FitBlock`, whose default clears the former area
with all cell fields. The undo snapshot of the former area excludes notes.
A local note inside the linked block can therefore disappear on refresh and
stay absent even when undo restores the cell contents. Calc preserves the
original clear and snapshot masks.

- [Native area-link snapshot and structural refresh](../../vendor/libreoffice-reference/sc/source/ui/docshell/arealink.cxx#L343)
- [Native FitBlock clear](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L1960)
- [Calc link history regression](../../apps/office/src/sc/browser/presentation/calc-links.test.tsx)

## CALC-1017: Paste Special compares cut and paste coordinates on the destination sheet

For a same-workbook cut, Paste Special builds both overlap rectangles with the
destination sheet index. If the source and destination have intersecting cell
coordinates on two different sheets, the dialog can disable both shift
directions even though the actual areas are on different sheets. Calc
preserves the original overlap test.

- [Native source and destination rectangles](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx#L1624)
- [Calc cross-sheet cut regression](../../apps/office/src/sc/browser/presentation/calc-paste-shift.test.tsx)

## CALC-1018: Paste Special checks shift capacity using the untransposed clipboard

The dialog checks the sheet edges with the original clipboard dimensions
before the user chooses the paste options. Toggling Transpose leaves the
radio sensitivity unchanged. An enabled direction can fail later if the
transposed clipboard reaches an occupied part of the sheet edge. Calc
preserves the original preview and operation checks.

- [Native dialog capacity check](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx#L1607)
- [Native transpose and paste preparation](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L1107)
- [Calc transpose sensitivity regression](../../apps/office/src/sc/browser/presentation/calc-paste-shift.test.tsx)

## CALC-1019: Comments-only paste can clear destination formulas

The original column preparation adds the formula deletion flag for any
clipboard content mask, including a comment. It later removes the note
deletion flag for comments-only paste with Add Notes, leaving the formula
deletion flag in place. The copy step then transfers the comments. Existing
formulas in the paste rectangle can disappear while basic values survive. Calc
preserves the deletion masks and includes the original contents in undo.

- [Native paste deletion mask](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3012)
- [Native destination column deletion](../../vendor/libreoffice-reference/sc/source/core/data/column4.cxx#L106)
- [Calc formula and comment regression](../../apps/office/src/sc/browser/presentation/calc-paste-notes.test.tsx)

## CALC-1020: Comments-only paste from packed disjoint ranges can clear destination values

The packed clipboard path clears all destination contents with Skip empty
cells disabled. This happens before the copy context receives the chosen
insert flags. A comments-only paste from disjoint source ranges can therefore
clear destination numbers and text. Calc preserves the original clearing
order and undo snapshot.

- [Native packed clipboard deletion](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3200)
- [Calc disjoint comment regression](../../apps/office/src/sc/browser/presentation/calc-paste-notes.test.tsx)

## CALC-1021: Skip empty cells can treat the same source note differently depending on clipboard height

The general clipboard handler copies notes from empty cell blocks only when
Skip empty cells is off. The single-row optimization prepares each source note
separately and duplicates it over the target even if the source cell has no
value and Skip empty cells is on. Calc preserves the distinction.

- [Native general clipboard note handling](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L1273)
- [Native optimized note duplication](../../vendor/libreoffice-reference/sc/source/core/data/column4.cxx#L341)
- [Calc Skip empty cells regression](../../apps/office/src/sc/browser/presentation/calc-paste-notes.test.tsx)

## CALC-1022: Undo can leave filled disjoint cells empty

Fill Sheets captures a disjoint selection with the marked copy flag and
omits the mark data argument. The column copy returns immediately. Undo
clears the originally marked cells and attempts to restore their snapshot,
which has no copies of their previous values. The gaps between the selected
cells retain their values. Calc preserves the original capture and restore
arguments.

- [Native Fill Sheets snapshot](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1728)
- [Native marked column copy](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L1531)
- [Native Fill Sheets undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L283)
- [Calc disjoint history regression](../../apps/office/src/sc/browser/presentation/calc-fill-sheets.test.tsx)

## CALC-1023: Redo of a cursor-only Fill Sheets can leave the old destination value

The initial operation constructs a one-cell rectangle when the view has no
cell marks. Redo always converts the original marks to a multi-selection and
uses the marked copy route. A cursor-only action has no cell mark to convert,
so Redo does not copy the scalar again. Calc preserves both original routes.

- [Native initial cursor rectangle](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1715)
- [Native marked Redo](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L307)
- [Calc cursor history regression](../../apps/office/src/sc/browser/presentation/calc-fill-sheets.test.tsx)

## CALC-1024: Fill Sheets with Comments clears destination scalar contents

The Fill Sheets deletion mask expands any content flag to all contents.
Comments participates in that mask. The following copy only applies the
requested comments, so destination numbers and text in the selected area can
disappear. Calc preserves the original deletion and copy masks.

- [Native content deletion mask](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3406)
- [Calc Comments flag regression](../../apps/office/src/sc/browser/presentation/calc-fill-sheets.test.tsx)

## CALC-1025: Fill Sheets with Skip empty cells can create NoValue errors with operation None

Fill Sheets sends the previous destination contents to the mix handler when
Skip empty cells is on. With operation None, the numeric overload has no
arithmetic case to execute and stores NoValue for a previously numeric
destination cell. An empty cell in the snapshot also causes the mix handler
to skip the incoming value. Calc preserves the original snapshot direction
and mix options.

- [Native Fill Sheets mix inputs](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3419)
- [Native arithmetic cases and error result](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L1628)
- [Native empty-source mix branch](../../vendor/libreoffice-reference/sc/source/core/data/column3.cxx#L1867)
- [Calc mix regression](../../apps/office/src/sc/browser/presentation/calc-fill-sheets.test.tsx)

## CALC-1026: Fill Sheets links from numeric cells do not register source listeners during copy

The link copy handler inserts numeric and date references directly into the
cell store and sets the default text attributes. Its text, rich text and
formula branches insert the reference formulas through the overload that
starts listening. Calc preserves the type-specific listener registration.

- [Native link formula adoption and numeric store writes](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L1134)
- [Calc link regression](../../apps/office/src/sc/browser/presentation/calc-fill-sheets.test.tsx)

## CALC-1027: Fill Sheets checks destination protection only when cell marks exist

The command tests editability through the active view. A marked cell
selection is checked on all selected sheets. A cursor-only selection checks
the active sheet and then fills the other selected sheets, including a
protected destination. Calc preserves the original admission paths.

- [Native cursor and marked editability](../../vendor/libreoffice-reference/sc/source/ui/view/viewfunc.cxx#L355)
- [Native Fill Sheets editability and destination loop](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1695)
- [Calc protection regression](../../apps/office/src/sc/browser/presentation/calc-fill-sheets.test.tsx)

## CALC-1028: Fill Series can open for a filtered selection and then leave it unchanged

The cell-shell slot enables Fill Series for both simple and simple-filtered
selections. The view execution accepts only the simple selection type.
A filtered selection can therefore show the dialog, accept the inputs and
leave its cells unchanged. Calc preserves the two original checks.

- [Native command state](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh.cxx#L108)
- [Native view execution check](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1461)
- [Calc filtered range regression](../../apps/office/src/sc/browser/presentation/calc-fill-series.test.tsx)

## CALC-1029: AutoFill treats a date seed as constant when its first two dates match

The date analyzer validates the rest of the seed only when the first two
dates differ. Two equal first dates select a day series with zero increment.
Fill Series then starts at the first date and can replace later seed cells
whose dates differ. Calc preserves the analysis and fill order.

- [Native repeated first dates branch](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L584)
- [Native AutoFill series dispatch](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L1187)
- [Calc first equal dates regression](../../apps/office/src/sc/browser/presentation/calc-fill-series.test.tsx)

## CALC-1030: Cancelling Copy List consumes the page's copy action

When the Sort Lists source is a rectangle, Copy opens the Rows or Columns
dialog. Cancelling that dialog appends no lists. The original routine still
sets the copy-completed flag, and the calling button handler disables Copy.
The page's Reset does not clear the flag. Calc preserves the flag's
lifetime within the open Options request.

- [Native copy direction and completed flag](../../vendor/libreoffice-reference/sc/source/ui/optdlg/tpusrlst.cxx#L351)
- [Native Reset copy sensitivity](../../vendor/libreoffice-reference/sc/source/ui/optdlg/tpusrlst.cxx#L183)
- [Calc cancelled Copy regression](../../apps/office/src/sc/browser/presentation/calc-sort-lists.test.tsx)

## CALC-1031: A sole Sort List named NULL reloads the localized defaults

The Sort Lists preference stores the application's complete list strings.
On reload, the reader interprets a single string equal to `NULL` as the
request for localized default lists. This collides with a configuration
containing one literal user list named `NULL`. Calc preserves the native
configuration sentinel and distinguishes it from an explicitly empty list.

- [Native SortList configuration reader](../../vendor/libreoffice-reference/sc/source/core/tool/appoptio.cxx#L426)
- [Calc preference sentinel regression](../../apps/office/src/sc/browser/presentation/calc-sort-lists.test.tsx)

## CALC-1032: Consolidation keeps the accepted reference options after rejecting the output

Linked consolidation rejects sources on the destination sheet that end at
or below the destination row. The document shell returns before writing
cells. The caller still switches to the destination sheet and stores the
requested parameters. Calc preserves that sequence.

- [Native linked consolidation admission](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh5.cxx#L655)
- [Native command keeps the consolidation parameters](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx#L2125)
- [Calc rejected reference regression](../../apps/office/src/sc/browser/presentation/calc-consolidation.test.tsx)

## CALC-1033: Consolidation expands the undo snapshot along the opposite heading axis

A column label consumes an extra output row, and a row label consumes an
extra output column. The native undo snapshot expands the column end for
column labels and the row end for row labels. With only one heading flag
enabled, a small output can therefore leave a modified cell outside the
captured region. Calc preserves the native snapshot bounds.

- [Native consolidation undo area](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh5.cxx#L718)
- [Native output offsets](../../vendor/libreoffice-reference/sc/source/core/tool/consoli.cxx#L397)

## CALC-1034: Consolidation range helpers split at the first literal colon or dot

The Consolidate dialog's native range utilities use a literal first colon
or dot when splitting ranges and qualifying endpoints. The source marks
all three helpers as broken. Calc preserves the literal delimiter checks
and the fallback through the document's address parser.

- [Native Consolidate-only range helpers](../../vendor/libreoffice-reference/sc/source/core/tool/rangeutl.cxx#L36)
- [Native dialog source validation](../../vendor/libreoffice-reference/sc/source/ui/dbgui/consdlg.cxx#L382)


## CALC-1035: ODS consolidation can append default sources when sheet names are quoted

The consolidation import allocates its area array using the swapped token
separator and quote described in CALC-349. It then parses the addresses
with the normal token arguments and ignores parse failures. In the pinned
Consolidate UI workbook, saving two sources with quoted sheet names and
reopening creates five source entries. The last three are default areas
at the first cell of the first sheet. Calc preserves the native import.

- [Native source count and parse loop](../../vendor/libreoffice-reference/sc/source/filter/xml/XMLConsolidationContext.cxx#L86)
- [Calc consolidation ODS regression](../../apps/office/src/sc/browser/presentation/calc-consolidation.test.tsx)

## CALC-1036: Data Form Undo saves only numeric values and Redo writes the same snapshot

Data Form writes strings via the worksheet's standard cell input path. Its
undo snapshot uses the numeric value flag. Undo writes each snapshot cell
back as text, so original text and formulas outside that flag can be lost.
The native Redo path creates and retains a separate copy but its cell loop
still reads the same original undo snapshot. Calc preserves the cell
results in both history directions.

- [Native value-only snapshot](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L2191)
- [Native history cell restoration](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx#L2131)
- [Calc Data Form history regression](../../apps/office/src/sc/browser/presentation/calc-data-form.test.tsx)

## CALC-1037: Data Form deletion clears history and leaves the previous scrollbar upper bound

Deleting a record shifts the selected columns upward and decrements the
record count. The source clears the complete undo manager and reloads the
controls. It does not update the scrollbar upper bound on this branch.
Calc preserves the original worksheet shift, history clear and scrollbar
behavior.

- [Native Delete handler](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/datafdlg.cxx#L275)
- [Calc record deletion regression](../../apps/office/src/sc/browser/presentation/calc-data-form.test.tsx)

## CALC-1038: Cursor-discovered Data Form bounds can exceed the explicit column limit

The Data Form command rejects a marked rectangle wider than 32 columns.
When the selection is a single cell, the dialog instead searches up to 32
columns in each direction independently. The leftward search also uses
the width of the right endpoint to decide whether an empty cell ends the
search. Calc preserves the original admission and inference paths.

- [Native explicit selection width check](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh2.cxx#L356)
- [Native cursor-based inference](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/datafdlg.cxx#L59)
- [Calc explicit and inferred column limit regressions](../../apps/office/src/sc/browser/presentation/calc-data-form.test.tsx)

## CALC-1039: Data Form history permits Repeat but performs no record operation

The native history action accepts a Calc sheet repeat target. Its Repeat
method has an empty body. Calc preserves the available command and the
absence of a worksheet change.

- [Native Data Form Repeat](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx#L2097)
- [Calc history regression](../../apps/office/src/sc/browser/presentation/calc-data-form.test.tsx)

## CALC-1040: Duplicate Records can rebuild checked fields while All stays cleared

Changing the header or orientation option rebuilds the field checklist
with every field checked. Those handlers leave the All checkbox state
alone. Calc preserves the separate controls and uses the actual checklist
for comparisons.

- [Native checklist, header and orientation handlers](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/duplicaterecordsdlg.cxx#L180)
- [Calc field rebuild regression](../../apps/office/src/sc/browser/presentation/calc-duplicate-records.test.tsx)

## CALC-1041: Typed Duplicate Records requests read records from the active sheet

The command clips the typed rectangle to the sheet given in the TabNo
argument. It still retrieves its record array from the active sheet. For
removal, the cell shifts use the typed rectangle's sheet. Calc preserves
the separate worksheet owners.

- [Native active sheet and typed area discovery](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh4.cxx#L1881)
- [Native duplicate removal](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh4.cxx#L2044)
- [Native sheet range removal](../../vendor/libreoffice-reference/sc/source/ui/unoobj/cellsuno.cxx#L6799)
- [Calc typed request regression](../../apps/office/src/sc/browser/presentation/calc-duplicate-records.test.tsx)

## CALC-1042: Duplicate Records treats different formula errors as the same checked value

The original range-data accessor emits a void value for every formula error
and an empty string for blank cells. The duplicate comparison retains the
difference between void and an empty string. Different error codes in the
same comparison field therefore compare equal. Calc preserves the original
range-data contract and comparison.

- [Native mixed range values](../../vendor/libreoffice-reference/sc/source/core/tool/rangeseq.cxx#L239)
- [Calc mixed comparison regression](../../apps/office/src/sc/browser/presentation/calc-duplicate-records.test.tsx)

## CALC-1043: A missing custom sort list leaves all string keys tied

The native comparison evaluates the custom list only when its index
exists. When a database sort descriptor still selects a removed list,
it also skips the regular collation branch. String keys keep their
incoming order. The numeric, error and empty cell comparisons still apply.

- [Native custom-list sort comparison](../../vendor/libreoffice-reference/sc/source/core/data/table3.cxx#L1540)
- [Calc custom sort regression](../../apps/office/src/sc/source/core/data/table3.sort.test.ts)

## CALC-1044: Quick sort can disregard the header from a named database range

The quick-sort slots read the database descriptor, then overwrite the
header flag with the result of inspecting the first two worksheet rows.
A named database with a declared header can therefore include its first
row in quick sort when the worksheet values do not match that heuristic.
The named definition keeps its explicit header flag.

- [Native quick-sort parameter overrides](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh2.cxx#L385)
- [Native retention of anonymous header settings](../../vendor/libreoffice-reference/sc/source/ui/operation/SortOperation.cxx#L274)

## CALC-1045: Copy sort results can leave an unsorted copy after a sort validation error

The original SortOperation completes MoveBlock in the copy branch before
checking whether the destination contains merge attributes that can travel
with the sort. A range with merged cells can therefore be copied to an empty
destination and then rejected for sorting with formats. The copied cells and
the Copy history action remain, with no Sort history action.

- [Native block copy before sort validation](../../vendor/libreoffice-reference/sc/source/ui/operation/SortOperation.cxx#L79)
- [Native merged-cell sort admission](../../vendor/libreoffice-reference/sc/source/ui/operation/SortOperation.cxx#L173)
- [Calc copy and merged-cell sort regression](../../apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx)

## CALC-1046: Redo of a sort that rebuilt subtotals can restore the prior sort order

The original UISort passes the new sort as a temporary argument to DoSubTotals.
The Undo action stores the subtotal descriptor and the database collection
from before the operation. Redo calls DoSubTotals with the saved descriptor
and no forced sort. It can therefore rebuild the same groups and totals using
the restored database order instead of reapplying the user's sort key.

- [Native UISort passes the forced sort](../../vendor/libreoffice-reference/sc/source/ui/view/dbfunc.cxx#L186)
- [Native Subtotals Redo uses the saved descriptor](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx#L722)
- [Calc regression for regenerated subtotals](../../apps/office/src/sc/browser/presentation/calc-subtotals.test.tsx)

## CALC-1047: Shuffle can leave the next Sort command in random mode

The original Shuffle stores its random order type in the database sort
descriptor. Sort Ascending and Sort Descending copy that descriptor and
replace the sort keys and direction while retaining the order type.
They can therefore shuffle the row records again.

- [Native quick and random sort slot preparation](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh2.cxx#L395)
- [Native sort descriptor persistence](../../vendor/libreoffice-reference/sc/source/ui/operation/SortOperation.cxx#L271)
- [Calc shuffle descriptor regression](../../apps/office/src/sc/browser/presentation/calc-database-repeat.test.tsx)

## CALC-1048: Undo of Refresh Range can preserve copied filter output

The original RepeatDB action snapshots the full source rows and workbook
formula references. Undo restores those rows and database descriptors. Its
destination handling covers size adjustment but has a TODO for filter data
copied to another range. Fixed copied cells outside the saved rows can
therefore survive Undo.

- [Native Refresh Range undo](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx#L1555)
- [Calc copied filter output regression](../../apps/office/src/sc/browser/presentation/calc-database-repeat.test.tsx)

## CALC-1049: Undo of Refresh Range calculates a wrapped row insertion count

When repeated database operations shorten the source range, the original
ScUndoRepeatDB subtracts the old end from the new end and casts the negative
difference to the unsigned SCSIZE insertion count. The Calc port preserves
that calculation. Its bounded row insertion API rejects the resulting
oversize count before the original snapshot contents are restored.

- [Native size adjustment in ScUndoRepeatDB](../../vendor/libreoffice-reference/sc/source/ui/undo/undodat.cxx#L1599)
- [Calc shrinking subtotal range regression](../../apps/office/src/sc/browser/presentation/calc-database-repeat.test.tsx)

## CALC-1050: The Cauchy generator displays Sigma but uses the default scale

The original distribution change handler shows both Median and Sigma. The
Cauchy dispatch constructs the distribution from the first parameter alone,
so changing Sigma leaves its scale and seeded output unchanged.

- [Native Cauchy dispatch](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/RandomNumberGeneratorDialog.cxx#L206)
- [Native Cauchy parameter controls](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/RandomNumberGeneratorDialog.cxx#L435)
- [Calc Cauchy parameter regression](../../apps/office/src/sc/source/ui/StatisticsDialogs/random-distributions.test.ts)

## CALC-1051: High Decimal places settings can round to the left of the decimal point

The original widget accepts decimal place counts through 255. The generator
casts that setting to a signed eight-bit value before rounding, so values
from 128 through 255 become negative. A setting of 255 rounds to tens.

- [Native rounding adjustment](../../vendor/libreoffice-reference/sc/uiconfig/scalc/ui/randomnumbergenerator.ui#L10)
- [Native signed conversion](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/RandomNumberGeneratorDialog.cxx#L183)
- [Calc decimal places regression](../../apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx)

## CALC-1052: Bulk input history broadcasts one extra row

The original UndoSetCells copies the saved values and then constructs an
inclusive notification range by incrementing its last row by the full
number of values. This also notifies the row after the replaced cells
when it exists within the sheet.

- [Native history notification extent](../../vendor/libreoffice-reference/sc/source/ui/undo/undocell2.cxx#L23)
- [Calc bulk history regression](../../apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx)

## CALC-1053: Unordered Sampling without replacement favors neighbors of previous draws

When an original random draw reaches an already sampled row, Calc searches
for an unused row at increasing distances, checking forward first at each
distance. This means the next row is not uniformly distributed over the
remaining rows. In a four-row population where the second row was used,
the third row is chosen by two possible draws while each other available
row is chosen by one.

- [Native repeated draw handling](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/SamplingDialog.cxx#L244)
- [Calc nearest-unused regression](../../apps/office/src/sc/browser/presentation/calc-sampling.test.tsx)

## CALC-1054: Sampling reports an affected endpoint based on the output sheet index

The original sampling methods return an affected range whose final address
uses the incremented output sheet index for its column and sheet. The row
also ends after the last write. The Calc port keeps the returned range.
The workbook view refreshes from the actual edited cells.

- [Native periodic Sampling range](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/SamplingDialog.cxx#L204)
- [Native unordered Sampling range](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/SamplingDialog.cxx#L285)
- [Calc reported endpoint regression](../../apps/office/src/sc/browser/presentation/calc-sampling.test.tsx)

## CALC-1055: Sampling can read a value it just wrote into overlapping input

The original methods read each numeric source cell and write its result
before proceeding to the next draw. Overlapping input and output can make a
later sample read a value already written by the operation. For a period of
one over A1:A4 with results starting at A2, each later row can inherit A1.

- [Native periodic read and write order](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/SamplingDialog.cxx#L195)
- [Calc overlapping input regression](../../apps/office/src/sc/browser/presentation/calc-sampling.test.tsx)

## CALC-1056: Descriptive Statistics allows labels to overwrite its input

The original dialog validates both references without checking their overlap.
It writes the headers and calculation labels before creating the formulas.
With A1:A4 as input and A1 as output, the labels replace A2:A4, and the mean
formula in B2 uses the single numeric value still in A1. Undo restores the
input and removes the report as one action.

- [Native input validation](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/StatisticsInputOutputDialog.cxx#L296)
- [Native report write order](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/DescriptiveStatisticsDialog.cxx#L89)
- [Calc overlapping report regression](../../apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx)

## CALC-1057: Correlation and Covariance use output-sheet data in cross-sheet reports

The original comparison generator builds its vectors on the input sheet,
then substitutes them without explicit sheet qualifiers. When a report is
placed on a different sheet, its formulas resolve the corresponding
coordinates on that sheet. The Calc port preserves those implicit
references.

- [Native formula substitution](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/MatrixComparisonGenerator.cxx#L27)
- [Native range formatting](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/TableFillingAndNavigationTools.cxx#L68)
- [Calc cross-sheet comparison regression](../../apps/office/src/sc/browser/presentation/calc-matrix-comparison.test.tsx)

## CALC-1058: CORREL can underflow while combining individually valid variances

The original Pearson calculation checks each centered sum of squares
against the minimum normal double before multiplying the sums under the
square root. For vectors containing 1e-100, 2e-100, and 3e-100, both sums
pass that check, but their product underflows to zero. CORREL returns the
nonfinite-result error even when the two vectors are identical.

- [Native Pearson denominator and underflow check](../../vendor/libreoffice-reference/sc/source/core/tool/interpr3.cxx#L5060)
- [Calc paired-statistics regression](../../apps/office/src/sc/source/core/tool/interpr3.paired.test.ts)

## CALC-1059: Moving Average reports only the first row of the formula column

The original writer inserts all of a Moving Average series as one formula
column without advancing its current row or repaint extent. The returned
rectangle ends at the first results row even when the worksheet contains
a longer output series. The port preserves the returned range and updates
the browser worksheet from the actual cells.

- [Native Moving Average bulk write](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/MovingAverageDialog.cxx#L108)
- [Native formula writer cursor behavior](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/TableFillingAndNavigationTools.cxx#L179)
- [Calc reported range regression](../../apps/office/src/sc/browser/presentation/calc-series-statistics.test.tsx)

## CALC-1060: Moving Average and Exponential Smoothing use implicit output-sheet input coordinates

The original series tools substitute locally absolute references into the
result formulas. When the output is on a different sheet, the formulas
use the matching coordinates on the output sheet. For Exponential
Smoothing, this includes the initial value and every sampled input value.

- [Native Moving Average formula template](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/MovingAverageDialog.cxx#L99)
- [Native Exponential Smoothing formula template](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/ExponentialSmoothingDialog.cxx#L91)
- [Calc output-sheet series regression](../../apps/office/src/sc/browser/presentation/calc-series-statistics.test.tsx)

## CALC-1061: Single-factor ANOVA can combine data from different sheets in one report

The original group-summary formulas substitute ranges without sheet names.
The within-group and total sum-of-squares formulas use explicit input sheet
names. When the report is placed on another sheet, the summary uses values
on the output sheet and the sum-of-squares formulas use the selected input
sheet. The Calc port preserves both original reference forms.

- [Native group-summary references](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/AnalysisOfVarianceDialog.cxx#L153)
- [Native group sum-of-squares references](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/AnalysisOfVarianceDialog.cxx#L290)
- [Calc cross-sheet ANOVA regression](../../apps/office/src/sc/browser/presentation/calc-anova.test.tsx)

## CALC-1062: F-Test right-tail probability label uses the left-tail inequality

The F-Test report labels both one-sided probabilities with `F<=f`.
The right-tail formula uses `FDIST`, which returns the upper-tail
probability. The left-tail formula subtracts that result from one.
The Calc port preserves the original labels and formulas.

- [Native F-Test labels](../../vendor/libreoffice-reference/sc/inc/strings.hrc#L339)
- [Native F-Test report formulas](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/FTestDialog.cxx#L130)
- [Calc F-Test report regression](../../apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx)

## CALC-1063: Paired t-test probability rows use lower-tail labels for absolute-statistic tails

The paired t-test labels both probability rows with `T<=t`. Its one-tail
formula passes the absolute t statistic to the right-tail Student function.
Its two-tail formula uses the same absolute statistic with a two-tail argument.
The Calc port preserves the original labels and formulas.

- [Native paired t-test labels](../../vendor/libreoffice-reference/sc/inc/strings.hrc#L349)
- [Native paired t-test probability formulas](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/TTestDialog.cxx#L155)
- [Calc paired t-test report regression](../../apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx)

## CALC-1064: Chi-Square reports use zero displayed degrees of freedom for a single vector

The dialog computes degrees of freedom as `(COLUMNS(range)-1)*(ROWS(range)-1)`.
For a single row or column, that formula returns zero. The worksheet
`CHITEST` function instead uses the number of vector elements minus one.
It can therefore produce a valid probability while the report's two
`CHIINV` rows reject the displayed zero degrees of freedom. The Calc port
preserves the original formulas and worksheet behavior.

- [Native report formulas](../../vendor/libreoffice-reference/sc/source/ui/StatisticsDialogs/ChiSquareTestDialog.cxx#L60)
- [Native CHITEST degrees of freedom](../../vendor/libreoffice-reference/sc/source/core/tool/interpr3.cxx#L2848)
- [Calc single-column report regression](../../apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx)

## CALC-1065: An inserted copy can lose its scenario settings until Redo

After a same-document copy, the view looks up scenario settings using the
source index from before insertion. Redo accounts for the insertion before
reading the settings. For example, select sheets 1 and 3 with sheet 1 active
and a hidden scenario immediately after sheet 3. Copying after sheet 1
inserts the new scenario before its source. Its original index now refers
to the preceding sheet, so the scenario copy is visible and has no scenario
settings. Redo restores its hidden state and scenario settings. Calc
preserves both lookup rules.

- [Initial copy lookup](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L3126)
- [Redo lookup](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx#L780)
- [Calc copy and Redo regression](../../apps/office/src/sc/browser/presentation/calc-duplicate-sheet.test.tsx)

## CALC-1066: Redo of Copy Sheet moves the source sheet's view data

The initial sheet-copy notification calls `ScViewData::CopyTab` and keeps an
independent view entry on the source. Redo copies the document sheet again but
calls `ScViewData::MoveTab` on the view. Copying the first of two sheets to the
second position leaves a copy of the first sheet's cursor on both tabs. On
Redo, the source's saved cursor moves to the second position and the original
second sheet's view entry shifts to the first position. Calc preserves the
copy and move operations at the corresponding stages.

- [Initial copy view notification](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh5.cxx#L1114)
- [Redo view relocation](../../vendor/libreoffice-reference/sc/source/ui/undo/undotab.cxx#L783)
- [Native view state operations](../../vendor/libreoffice-reference/sc/source/ui/view/viewdata.cxx#L952)
- [Calc cursor regression](../../apps/office/src/sc/browser/presentation/calc-duplicate-sheet.test.tsx)

## CALC-1067: Toggling a formula with no references still creates an Input history entry

The worksheet command records both snapshots and marks the document modified
before checking whether any cell references were found. Selecting a cell
containing `=1+2` produces the no-references message and adds an Input action
to Undo. Calc preserves the history entry, modified state, and warning.

- [Worksheet reference conversion](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun4.cxx#L267)
- [Calc no-reference command regression](../../apps/office/src/sc/browser/presentation/calc-ref-conversion.test.tsx)

## CALC-1068: Reference cycling can rewrite text inside a string literal

The reference finder recognizes delimiters and single-quoted sheet names.
Double quotes do not define a string-literal scope. When the entire formula
`="value A1 here"` is selected, the spaces isolate `A1` as a parseable
segment and the finder changes the text to `="value $A$1 here"`. Calc
preserves the source scanner's delimiters and selection behavior.

- [Reference finder delimiters and scanning](../../vendor/libreoffice-reference/sc/source/core/tool/reffind.cxx#L30)
- [Calc reference finder regression](../../apps/office/src/sc/source/core/tool/reffind.test.ts)

## CALC-1069: Zoom display and ODS settings can lose one percentage point

Calc stores zoom through a double fraction and truncates that fraction after
multiplying by 100 when reporting status and writing ODS settings. Entering
113% sets the grid to a 1.13 scale, while status and ODS settings report
112%. Calc preserves the native scale and these separate reporting and
serialization conversions.

- [Source zoom fraction](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh3.cxx#L1194)
- [Zoom status projection](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsha.cxx#L339)
- [Native ODS view values](../../vendor/libreoffice-reference/sc/source/ui/view/viewdata.cxx#L3963)
- [Calc zoom persistence regression](../../apps/office/src/sc/browser/presentation/calc-zoom.test.tsx)

## CALC-1070: Optimal zoom cannot fall back to the first tab of an ordered mark

The native bounds check changes the tab only when it is both before the
start of the mark and after its end. With ordered tab endpoints the
condition cannot be true. Calc likewise calculates the fit with the
current data tab's column and row geometry.

- [Source marked-tab check](../../vendor/libreoffice-reference/sc/source/ui/view/tabview2.cxx#L1431)
- [Calc optimal zoom geometry](../../apps/office/src/sc/source/ui/view/tabview2.zoom.ts)

## CALC-1071: Reset Print Scaling retains fit-width and fit-height settings

The native reset stores 100% and clears the total-page limit. The separate
fit-width and fit-height item remains present. Print pagination gives that
item precedence over percentage scaling, while the command's availability
checks only the two reset items. Calc preserves the resulting disabled
reset command and active fit dimensions.

- [Native print reset](../../vendor/libreoffice-reference/sc/source/ui/view/tabvwsh3.cxx#L479)
- [Source scale and page-count update](../../vendor/libreoffice-reference/sc/source/ui/docshell/docsh4.cxx#L2003)
- [Source pagination precedence](../../vendor/libreoffice-reference/sc/source/ui/view/printfun.cxx#L2887)
- [Calc context command regression](../../apps/office/src/sc/browser/presentation/calc-page-break-preview.test.tsx)

## CALC-1072: Preview equality only compares print ranges

The native page-break data equality operator compares the count and cell
bounds of print ranges. It treats records with the same bounds and changed
page boundaries as equal. Calc preserves the original range-only comparison.

- [Source equality contract](../../vendor/libreoffice-reference/sc/source/ui/docshell/pagedata.cxx#L74)
- [Calc native page-boundary regression](../../apps/office/src/sc/source/core/data/table5.page-breaks.test.ts)

## CALC-1073: Multiple print ranges retain a computed break in the last row

The normal page-break refresh clears computed column breaks and removes
computed row breaks through `MaxRow() - 1` before returning for multiple
print ranges. A previously computed break at `MaxRow()` survives. Calc
keeps the same endpoint.

- [Source multiple-range cleanup](../../vendor/libreoffice-reference/sc/source/core/data/table5.cxx#L98)
- [Calc terminal row regression](../../apps/office/src/sc/source/core/data/table5.page-breaks.test.ts)

## CALC-1074: Resizing a preview edge can leave whole-sheet printing active

Dragging a print area edge calculates replacement coordinates and forwards
the current whole-sheet flag to `SetPrintRanges`. With the flag set, that
routine clears explicit ranges and reselects whole-sheet printing. The
preview accepts the drag and continues to use the occupied sheet area.

- [Source preview drop](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin2.cxx#L1280)
- [Source whole-sheet branch](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun2.cxx#L1064)
- [Calc whole-sheet pointer regression](../../apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx)

## CALC-1075: RTL preview hit testing can treat a cell interior as a column edge

In desktop RTL sheet layout, `GetScrPos` mirrors the start of the
pointed cell and the start of the following column. The hit test applies
the same device-coordinate inequalities as LTR. A pointer inside a column
that starts at a page boundary can therefore hit that boundary even away
from the painted edge. Drag snapping separately uses the RTL layout sign.
Calc preserves both behaviors.

- [Source horizontal hit test](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin2.cxx#L944)
- [Source device-coordinate mirroring](../../vendor/libreoffice-reference/sc/source/ui/view/viewdata.cxx#L2758)
- [Source RTL quadrant test](../../vendor/libreoffice-reference/sc/source/ui/view/viewdata.cxx#L3115)
- [Calc mirrored pointer regression](../../apps/office/src/sc/source/ui/view/gridwin2.page-break.test.ts)

## CALC-1076: Redo can change an explicit AutoFill Copy into a series

The AutoFill slot temporarily applies the supplied Copy argument to the
shared fill mouse modifier. It restores the previous modifier before
returning. The undo action stores the direction and fill command and reads
the current modifier when it fills again. With the modifier clear, redoing
an explicit Copy can extend a single numeric seed into a series.

- [Source temporary Copy modifier](../../vendor/libreoffice-reference/sc/source/ui/view/cellsh1.cxx#L937)
- [Source AutoFill redo](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L576)
- [Calc explicit Copy redo regression](../../apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx)

## CALC-1077: AutoFill can repeat a partial merged-cell pattern

The source transfers the merge size from each original anchor and the
overlap flags from covered cells within the target extent. For incomplete
target extents, an anchor can be copied beyond the last covered cell for
which flags are copied. The source explicitly calls out incomplete fills
and protects the original transfer behavior.

- [Source AutoFill merge flag transfer](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L922)
- [Calc source fixture checks](../../apps/office/src/sc/source/core/data/table4.fill-auto.test.ts)

## CALC-1078: AutoFill quick help can predict a different value for merged cells

The quick-help calculation calls the analyzer as if the target contained
hidden rows. This forces the older lane analysis. The fill operation can
skip empty overlapped positions when it infers a series. With adjacent
two-cell merges seeded by 10 and 20, the quick help can show 11 at the
next position while the applied series writes 30.

- [Source legacy preview analysis](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L1359)
- [Source merged fill analysis](../../vendor/libreoffice-reference/sc/source/core/data/table4.cxx#L239)
- [Calc merged quick-help regression](../../apps/office/src/sc/source/core/data/table4.fill-auto.test.ts)

## CALC-1079: Moving a formula reference beyond the last column uses the maximum row

The source RangeFinder caps the right endpoint at the last column. It
uses the maximum row when correcting the left endpoint. On sheets with
different row and column limits this can move the first column outside
the original range or through the signed column domain.

- [Source horizontal RangeFinder correction](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L5826)
- [Calc overflow regression](../../apps/office/src/sc/source/ui/app/inputhdl.rangefinder.test.ts)

## CALC-1080: Cancelling a RangeFinder drag can keep the edited reference

The source updates the formula while the pointer moves. Its cancelled
tracking branch finalizes the current RangeFinder coordinates. Escape
can therefore leave the latest reference text in the pending formula
draft. Calc retains this behavior.

- [Source cancelled tracking branch](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L3184)
- [Calc native edit cancellation regression](../../apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx)

## CALC-1081: A multi-sheet RangeFinder reference can be hit without a colored outline

The worksheet drawing loop requires the ordered reference's first sheet
to be at or after the current sheet and its last sheet at or before it.
This paints only single-sheet references. Hit detection uses range
containment, which can include every sheet in a multi-sheet reference.

- [Source draw eligibility](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin4.cxx#L1063)
- [Source HitRangeFinder](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L5538)

## CALC-1082: A filtered row below the visible copy preview can reject a block drop

When copying a selection that contains filtered rows, the drop rectangle uses
the count of unfiltered rows. The initial target check uses the full original
selection height. A filtered row outside the proposed compact result can
therefore reject the drop. Calc preserves the original check and preview sizes.

- [Source private drop admission](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L4188)
- [Calc hover footprint regression](../../apps/office/src/sc/source/ui/operation/MoveBlockOperation.test.ts)

## CALC-1083: A one-row filtered drag source can appear unfiltered

The source clipboard calculation clamps a fully filtered range's row extent to
zero. The drag transfer tests whether the clipboard extent is smaller than
the original extent before adding one to represent a row count. A filtered
single-row range therefore produces the same count and move admission as an
unfiltered single-row range.

- [Source clipboard size test](../../vendor/libreoffice-reference/sc/source/ui/app/transobj.cxx#L140)
- [Source clipboard extent](../../vendor/libreoffice-reference/sc/source/core/data/document.cxx#L3288)
- [Calc filtered-source regression](../../apps/office/src/sc/source/ui/operation/MoveBlockOperation.test.ts)

## CALC-1084: A failed insertion drop can leave inserted cells

The private drop handler inserts cells before rechecking the shifted source
coordinates and moving or linking the block. A later failure can leave the
insert step in the workbook and in the compound history. An empty source
selection at the bottom of the sheet can expose this when the shifted source
coordinates exceed the sheet limit.

- [Source optional insertion and source correction](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L4746)
- [Source closure of the compound action](../../vendor/libreoffice-reference/sc/source/ui/view/gridwin.cxx#L4839)
- [Calc insertion boundary regression](../../apps/office/src/sc/source/ui/view/gridwin.drag-drop.test.ts)

## CALC-1085: Link Block can report success after the paste refuses the destination

After the overlap check, Link Block moves the cursor to the destination,
calls the native paste function and returns true. Paste can refuse a
protected destination, leaving the cursor moved and the cells unchanged.
Calc preserves that return value and cursor behavior.

- [Source Link Block paste and return](../../vendor/libreoffice-reference/sc/source/ui/view/viewfun3.cxx#L2123)
- [Calc protected destination regression](../../apps/office/src/sc/source/ui/view/gridwin.drag-drop.test.ts)

## CALC-1086: Goal Seek remembers a submission before validating it

The dialog parses both address fields and writes the addresses and target text
to the workbook before checking the parsed flags, target number and formula
cell. An unsuccessful attempt can therefore change the fields shown when
the dialog is reopened. Calc preserves the source validation and storage order.

- [Source Goal Seek dialog storage and validation](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/solvrdlg.cxx#L215)
- [Calc source validation regression](../../apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx)

## CALC-1087: XGoalSeek reports zero divergence for an in-tolerance result

The original solver uses an absolute difference tolerance. The UNO
`seekGoal` method maps solver success to zero divergence and failure to the
largest finite double. The divergence field therefore acts as a success
sentinel, even when the remaining difference is nonzero.

- [Source solver convergence tolerance](../../vendor/libreoffice-reference/sc/source/core/data/documen4.cxx#L101)
- [Source XGoalSeek result mapping](../../vendor/libreoffice-reference/sc/source/ui/unoobj/docuno.cxx#L3056)
- [Calc original model regressions](../../apps/office/src/sc/source/core/data/documen4.goal-seek.test.ts)

## CALC-1088: Goal Seek can immediately succeed for a zero target when the formula has an error

The first tolerance check uses the numeric getter, which returns zero for
an erroneous result. The solver records that error separately and does not
check it when testing the initial difference. If the target is zero, the
original variable can therefore be returned as an exact result.

- [Source initial difference check](../../vendor/libreoffice-reference/sc/source/core/data/documen4.cxx#L117)
- [Source error-value fallback](../../vendor/libreoffice-reference/sc/source/core/data/formulacell.cxx#L2957)
- [Calc zero target regression](../../apps/office/src/sc/source/core/data/documen4.goal-seek.test.ts)

## CALC-1089: A one-axis calculation table can evaluate one additional formula

`InsertTableOp` increments the first output coordinate to skip the input
headers. It then adds the formula range's endpoint difference and one more
position when computing the inclusive output endpoint. If the selected
block is large enough, the table references one formula beyond the requested
range. The row and column modes use the same bound.

- [Source table placement and bounds](../../vendor/libreoffice-reference/sc/source/core/data/documen4.cxx#L663)
- [Calc trailing row regression](../../apps/office/src/sc/source/core/data/documen4.table-op.test.ts)

## CALC-1090: A three-argument calculation-table formula still checks A1 as its second input

`ScTableOp` initializes the second input pair only for the five-argument
form. Both addresses of the unused pair default to A1 on the first sheet.
`IsTableOpInRange` checks both original input addresses, so an unrelated
multi-cell range containing A1 can produce an illegal-parameter error.

- [Source parameter defaults](../../vendor/libreoffice-reference/sc/inc/tabopparams.hxx)
- [Source range check](../../vendor/libreoffice-reference/sc/source/core/tool/interpr4.cxx#L104)
- [Calc default-second-input regression](../../apps/office/src/sc/source/core/data/documen4.table-op.test.ts)

## CALC-1091: An empty calculation-table input can leave indirect formula dependencies cached

The table-operation dirty pass collects formula cells and broadcasts changes
for occupied nonformula cells. It skips empty blocks, including an empty
input cell with active dependents. The interpreter explicitly dirties the
requested formula, so it sees substitutions for references it reads
directly. An already calculated intermediate formula can retain its
original cached value during the trial.

- [Source empty-block handling](../../vendor/libreoffice-reference/sc/source/core/data/column.cxx#L2767)
- [Source explicit formula dirtying](../../vendor/libreoffice-reference/sc/source/core/tool/interpr4.cxx#L3706)
- [Calc blank-input regression](../../apps/office/src/sc/source/core/data/documen4.table-op.test.ts)

## CALC-1092: The calculation-table dialog accepts a multi-cell formula range with both inputs

When the row and column input cells are valid, the dialog switches to
two-input mode and tries to parse the formula field as a single cell. It
ignores that conversion's return value. If the field originally parsed as
a valid range, the first cell of that range remains the formula used by the
calculation table.

- [Source two-input validation](../../vendor/libreoffice-reference/sc/source/ui/miscdlgs/tabopdlg.cxx#L274)
- [Source layout from the first formula](../../vendor/libreoffice-reference/sc/source/core/data/documen4.cxx#L688)

## CALC-1093: Calculation-table undo snapshots the rectangle's sheets instead of the selected group

The editable-block check and insertion use the selected sheet marks.
The undo snapshot uses only the sheets spanned by the passed rectangle.
If the worksheet view selects additional sheets outside that rectangle,
their inserted calculation-table formulas are outside the undo snapshot.

- [Source snapshot and original selected sheets FIXME](../../vendor/libreoffice-reference/sc/source/ui/operation/MultipleOpsOperation.cxx#L76)
- [Source undo restores the original rectangle](../../vendor/libreoffice-reference/sc/source/ui/undo/undoblk3.cxx#L1136)

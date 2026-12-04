---
id: "202612040702-9H2Q0P"
title: "Connect Calc Fill Random Numbers with native bulk cell history"
result_summary: "62 distinct tests in 8 affected suites, 47 source markers and static checks passed"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T07:02:56.142Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T07:18:44.938Z"
  updated_by: "CODER"
  note: "62 distinct tests in 8 affected suites passed, including both pinned Random Number Generator tests. Final UI and sampler rerun passed all eight tests. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 47 evidence markers passed. Preserved CALC-1050 through CALC-1052."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T07:19:01.995Z"
  updated_by: "EVALUATOR"
  note: "Verified the original modeless Calc random generator and grouped numeric worksheet history."
  evaluated_sha: "71ab31a720455b830ba3f2a44d4b8fd29875879b"
  blueprint_digest: "747746fcab525f220c306ac653362a5632974d58c364a2d89ec542dc9070f008"
  evidence_refs:
    - ".agentplane/tasks/202612040702-9H2Q0P/README.md"
    - ".agentplane/tasks/202612040702-9H2Q0P/quality/20261204-071901995-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040702-9H2Q0P/quality/20261204-071901995-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040702-9H2Q0P/quality/20261204-071901995-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040702-9H2Q0P/blueprint/resolved-snapshot.json"
    - "62 distinct tests in 8 affected suites"
    - "47 source evidence markers across 12 runtime modules"
  findings:
    - "Both pinned scenarios and the final native control, seeded distribution, multi-sheet reference and typed history cases passed. The port preserves CALC-1050 through CALC-1052."
commit:
  hash: "71ab31a720455b830ba3f2a44d4b8fd29875879b"
  message: "✨ 9H2Q0P calc: connect native Fill Random Numbers and bulk cell history"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: source modeless random generator, native worksheet writes, seed and rounding, and grouped history."
events:
  -
    type: "status"
    at: "2026-12-04T07:03:17.985Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T07:18:44.938Z"
    author: "CODER"
    state: "ok"
    note: "62 distinct tests in 8 affected suites passed, including both pinned Random Number Generator tests. Final UI and sampler rerun passed all eight tests. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 47 evidence markers passed. Preserved CALC-1050 through CALC-1052."
  -
    type: "status"
    at: "2026-12-04T07:20:36.349Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: source modeless random generator, native worksheet writes, seed and rounding, and grouped history."
doc_version: 3
doc_updated_at: "2026-12-04T07:20:36.350Z"
doc_updated_by: "CODER"
description: "Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites."
sections:
  Summary: |-
    Connect Calc Fill Random Numbers with native bulk cell history

    Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.
  Scope: |-
    - In scope: Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.
    - Out of scope: unrelated refactors not required for "Connect Calc Fill Random Numbers with native bulk cell history".
  Plan: |-
    1. Map the original Random Number Generator Sfx slot, modeless reference picker, widget defaults and distribution dispatch. Bind the existing worksheet UI mechanisms for range input, three page sections, and Apply, OK and Close.
    2. Add the native bulk numeric write and matching per-column UndoSetCells action around the existing typed column SetValues. Keep the original distribution action group, column-major iteration, recalculation and represented workbook constraints.
    3. Implement the standard seeded mt19937 engine and the native dialog's ten distributions using browser-compatible numeric code. Mirror source seed, precision, min/max adjustment and parameter behavior. Record source discrepancies and distinguish reproducible seeds within this port from platform-specific C++ standard-library distribution sequences.
    4. Port both pinned Random Number Generator UI tests and exercise Apply, repeated seed, rounding, editable range selection and typed cell history. Run only relevant Calc suites and required static verification, then close this block.
  Verify Steps: "Replay fillRandomNumber.py and tdf80693_filling_cells_random_min_equal_max.py using the original modeless slot, both uniform modes, options and undo. Exercise the dialog defaults, each distribution's field state, an editable or picked range, Apply without closing, Close, repeatable custom seed, rounding and original tab/column/row fill order. Verify native bulk values restore cells, references and formatting with one history action. Run affected Calc random-fill, fill-series, numeric cell, history and worksheet reference suites with one worker. Run TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size, provenance and whitespace. Document source findings where applicable."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T07:18:44.938Z — VERIFY — ok

    By: CODER

    Note: 62 distinct tests in 8 affected suites passed, including both pinned Random Number Generator tests. Final UI and sampler rerun passed all eight tests. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 47 evidence markers passed. Preserved CALC-1050 through CALC-1052.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:18:44.301Z, excerpt_hash=sha256:ee6636c7cdd96b113addf4e51f72db908e9f3e7afc13a2255fea2503e3a046b4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040702-9H2Q0P/blueprint/resolved-snapshot.json
    - old_digest: 747746fcab525f220c306ac653362a5632974d58c364a2d89ec542dc9070f008
    - current_digest: 747746fcab525f220c306ac653362a5632974d58c364a2d89ec542dc9070f008
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040702-9H2Q0P

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040702-9H2Q0P
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-random-fill,calc-fill-series,calc-consolidation,calc-database-range}.test.tsx src/sc/source/ui/StatisticsDialogs/random-distributions.test.ts src/sc/source/core/data/{column3.input,document.reference-shift,clipboard-undo-copy}.test.ts`. Repeated the generator UI and distribution suites for the final control interactions.
    - Result: pass.
    - Evidence: 62 distinct tests in 8 affected suites. Both pinned modeless tests passed. Additional tests cover the original controls, direct input and worksheet reference selection, Apply, repeated seeds, worksheet-column-row ordering, value and formula history, supported input formats and note ownership.
    - Scope: only relevant Calc view, bulk numeric write and history suites.

    - Command: `npm run typecheck`, `npm run typecheck --workspace @vite-office/office`, `xargs node_modules/.bin/eslint < output/calc-next/random-fill-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/random-fill-paths.txt`, `node output/calc-next/random-fill-jsdoc.mjs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/random-fill-provenance.ts` and `git diff --check`.
    - Result: pass.
    - Evidence: 14 checked authored source files, 12 runtime modules, 47 evidence markers and zero runtime semantic violations.
    - Scope: standard MT19937 engine and consistent seeds in this port. Numeric distribution transforms use JavaScript and make no claim of sequence equality with platform-specific C++ libraries. Help follows the common disabled browser control.

    - Upstream findings: CALC-1050 preserves the unused Cauchy Sigma, CALC-1051 preserves the signed decimal places conversion, and CALC-1052 preserves the inclusive history notification extending one row beyond the replaced values.
id_source: "generated"
---
## Summary

Connect Calc Fill Random Numbers with native bulk cell history

Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.

## Scope

- In scope: Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.
- Out of scope: unrelated refactors not required for "Connect Calc Fill Random Numbers with native bulk cell history".

## Plan

1. Map the original Random Number Generator Sfx slot, modeless reference picker, widget defaults and distribution dispatch. Bind the existing worksheet UI mechanisms for range input, three page sections, and Apply, OK and Close.
2. Add the native bulk numeric write and matching per-column UndoSetCells action around the existing typed column SetValues. Keep the original distribution action group, column-major iteration, recalculation and represented workbook constraints.
3. Implement the standard seeded mt19937 engine and the native dialog's ten distributions using browser-compatible numeric code. Mirror source seed, precision, min/max adjustment and parameter behavior. Record source discrepancies and distinguish reproducible seeds within this port from platform-specific C++ standard-library distribution sequences.
4. Port both pinned Random Number Generator UI tests and exercise Apply, repeated seed, rounding, editable range selection and typed cell history. Run only relevant Calc suites and required static verification, then close this block.

## Verify Steps

Replay fillRandomNumber.py and tdf80693_filling_cells_random_min_equal_max.py using the original modeless slot, both uniform modes, options and undo. Exercise the dialog defaults, each distribution's field state, an editable or picked range, Apply without closing, Close, repeatable custom seed, rounding and original tab/column/row fill order. Verify native bulk values restore cells, references and formatting with one history action. Run affected Calc random-fill, fill-series, numeric cell, history and worksheet reference suites with one worker. Run TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size, provenance and whitespace. Document source findings where applicable.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T07:18:44.938Z — VERIFY — ok

By: CODER

Note: 62 distinct tests in 8 affected suites passed, including both pinned Random Number Generator tests. Final UI and sampler rerun passed all eight tests. TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, whitespace and 47 evidence markers passed. Preserved CALC-1050 through CALC-1052.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:18:44.301Z, excerpt_hash=sha256:ee6636c7cdd96b113addf4e51f72db908e9f3e7afc13a2255fea2503e3a046b4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040702-9H2Q0P/blueprint/resolved-snapshot.json
- old_digest: 747746fcab525f220c306ac653362a5632974d58c364a2d89ec542dc9070f008
- current_digest: 747746fcab525f220c306ac653362a5632974d58c364a2d89ec542dc9070f008
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040702-9H2Q0P

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040702-9H2Q0P
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-random-fill,calc-fill-series,calc-consolidation,calc-database-range}.test.tsx src/sc/source/ui/StatisticsDialogs/random-distributions.test.ts src/sc/source/core/data/{column3.input,document.reference-shift,clipboard-undo-copy}.test.ts`. Repeated the generator UI and distribution suites for the final control interactions.
- Result: pass.
- Evidence: 62 distinct tests in 8 affected suites. Both pinned modeless tests passed. Additional tests cover the original controls, direct input and worksheet reference selection, Apply, repeated seeds, worksheet-column-row ordering, value and formula history, supported input formats and note ownership.
- Scope: only relevant Calc view, bulk numeric write and history suites.

- Command: `npm run typecheck`, `npm run typecheck --workspace @vite-office/office`, `xargs node_modules/.bin/eslint < output/calc-next/random-fill-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/random-fill-paths.txt`, `node output/calc-next/random-fill-jsdoc.mjs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/random-fill-provenance.ts` and `git diff --check`.
- Result: pass.
- Evidence: 14 checked authored source files, 12 runtime modules, 47 evidence markers and zero runtime semantic violations.
- Scope: standard MT19937 engine and consistent seeds in this port. Numeric distribution transforms use JavaScript and make no claim of sequence equality with platform-specific C++ libraries. Help follows the common disabled browser control.

- Upstream findings: CALC-1050 preserves the unused Cauchy Sigma, CALC-1051 preserves the signed decimal places conversion, and CALC-1052 preserves the inclusive history notification extending one row beyond the replaced values.

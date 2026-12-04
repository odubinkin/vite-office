---
id: "202612040516-3Y742J"
title: "Connect Calc Duplicate Records dialog and native range actions"
result_summary: "Connected the original Duplicate Records dialog to native range comparison and cell shifts, with 79 targeted scenarios verified."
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
  - "duplicates"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:16:17.830Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T05:30:03.378Z"
  updated_by: "CODER"
  note: "79 distinct related Calc scenarios passed across 15 suites, including all seven Duplicate Records cases on the final dialog. Static checks and 45 registry markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T05:30:20.923Z"
  updated_by: "EVALUATOR"
  note: "Calc Handle Duplicate Records uses the original data range, comparison controls and typed worksheet actions."
  evaluated_sha: "65d73dab9c2118197e101d6ebab7905429128372"
  blueprint_digest: "bc93eef771c92847c3125170ed75f5e1d03b9f4957a35bc68f699d009bd49ce0"
  evidence_refs:
    - ".agentplane/tasks/202612040516-3Y742J/README.md"
    - ".agentplane/tasks/202612040516-3Y742J/quality/20261204-053020923-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040516-3Y742J/quality/20261204-053020923-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040516-3Y742J/quality/20261204-053020923-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040516-3Y742J/blueprint/resolved-snapshot.json"
    - "output/calc-next/duplicates-final-tests.log"
    - "output/calc-next/duplicates-final-dialog-tests.log"
    - "output/calc-next/duplicates-provenance.log"
  findings:
    - "The transferred tdf85976 fixture, grouped history, mixed values and final no-data warning all pass."
commit:
  hash: "65d73dab9c2118197e101d6ebab7905429128372"
  message: "✨ 3Y742J calc: connect native Duplicate Records"
comments:
  -
    author: "CODER"
    body: "Start: connect the original Duplicate Records options and native range actions."
  -
    author: "CODER"
    body: "Verified: native Duplicate Records, tdf85976, typed ranges, grouped history and targeted checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T05:16:18.817Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Duplicate Records options and native range actions."
  -
    type: "verify"
    at: "2026-12-04T05:30:03.378Z"
    author: "CODER"
    state: "ok"
    note: "79 distinct related Calc scenarios passed across 15 suites, including all seven Duplicate Records cases on the final dialog. Static checks and 45 registry markers passed."
  -
    type: "status"
    at: "2026-12-04T05:31:55.396Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Duplicate Records, tdf85976, typed ranges, grouped history and targeted checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T05:31:55.396Z"
doc_updated_by: "CODER"
description: "Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules."
sections:
  Summary: |-
    Connect Calc Duplicate Records dialog and native range actions

    Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
  Scope: |-
    - In scope: Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
    - Out of scope: unrelated refactors not required for "Connect Calc Duplicate Records dialog and native range actions".
  Plan: "Port the pinned Duplicate Records dialog and command with original selection discovery, application option defaults and persistence, field checklist, native mixed cell data, typed request arguments, and Select and Remove actions. Reuse existing marked view and cell shift history owners. Preserve and document demonstrated upstream issues. Use browser-native form controls and the shared Calc modal host."
  Verify Steps: "Port tdf85976 using its original ODS and checked fields. Verify native defaults and cancel persistence, typed request ranges and options, typed cell equality, empty and error distinctions, row and column selection and removal, grouped undo, source range discovery and no-data warning. Run targeted Calc database ranges, cell shifts, selection and relevant shared dialog suites only. Check typecheck, scoped lint, format, JSDoc, resources, module boundaries, size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T05:30:03.378Z — VERIFY — ok

    By: CODER

    Note: 79 distinct related Calc scenarios passed across 15 suites, including all seven Duplicate Records cases on the final dialog. Static checks and 45 registry markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:29:52.177Z, excerpt_hash=sha256:9623a2b57c4bb9efcea3053576098ef9ee4ce74305bcf46a0b5c8b7e331ba087

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040516-3Y742J/blueprint/resolved-snapshot.json
    - old_digest: bc93eef771c92847c3125170ed75f5e1d03b9f4957a35bc68f699d009bd49ce0
    - current_digest: bc93eef771c92847c3125170ed75f5e1d03b9f4957a35bc68f699d009bd49ce0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040516-3Y742J

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040516-3Y742J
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
    Calc Handle Duplicate Records uses the original Data menu placement, row and column comparison, header list, field checklist, select and remove actions and no-data warning. The existing worksheet selection owner handles native clipping, cursor expansion and marked duplicates. The options are retained through the original application property group on OK and Cancel, with the native database range overriding the initial header value.

    The native range conversion provides double, string and void worksheet values. Comparison keeps the first matching record, treats numeric and string cells separately, and keeps blank cells distinct from formula errors. Removals group the original cell shifts in a single native action. Typed Sfx items and UNO URL properties use the pinned command's parameter identities.

    The original tdf85976 ODS passes the upstream dialog assertions and keeps iris records 1, 51 and 101. Additional tests cover numeric and text comparison, distinct formula errors, column shifts, application option lifetime, warning dismissal and the original cross-sheet typed request. CALC-1040 through CALC-1042 document preserved source behavior. The browser modal retains the shared disabled Help control.

    - Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
    - Command `tsx output/calc-next/duplicates-provenance.ts`. Result pass. One capability record, 45 markers and 14 runtime modules with zero semantic violations.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records calc-data-form calc-consolidation calc-database-range calc-advanced-filter calc-cell-shift-dialog calc-column-edit selection-pattern cellvalue document.rows calc-sort-lists ui-resources`. Result 78 passed across 15 related suites. The command started before the final no-data warning Escape handler. Its warning Escape assertion failed against the earlier dialog transform. Evidence in `output/calc-next/duplicates-final-tests.log`.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records`. Result pass, all 7 scenarios on the final dialog, including Escape. Combined verification covers 79 distinct passing tests. Evidence in `output/calc-next/duplicates-final-dialog-tests.log`.
id_source: "generated"
---
## Summary

Connect Calc Duplicate Records dialog and native range actions

Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.

## Scope

- In scope: Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
- Out of scope: unrelated refactors not required for "Connect Calc Duplicate Records dialog and native range actions".

## Plan

Port the pinned Duplicate Records dialog and command with original selection discovery, application option defaults and persistence, field checklist, native mixed cell data, typed request arguments, and Select and Remove actions. Reuse existing marked view and cell shift history owners. Preserve and document demonstrated upstream issues. Use browser-native form controls and the shared Calc modal host.

## Verify Steps

Port tdf85976 using its original ODS and checked fields. Verify native defaults and cancel persistence, typed request ranges and options, typed cell equality, empty and error distinctions, row and column selection and removal, grouped undo, source range discovery and no-data warning. Run targeted Calc database ranges, cell shifts, selection and relevant shared dialog suites only. Check typecheck, scoped lint, format, JSDoc, resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T05:30:03.378Z — VERIFY — ok

By: CODER

Note: 79 distinct related Calc scenarios passed across 15 suites, including all seven Duplicate Records cases on the final dialog. Static checks and 45 registry markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:29:52.177Z, excerpt_hash=sha256:9623a2b57c4bb9efcea3053576098ef9ee4ce74305bcf46a0b5c8b7e331ba087

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040516-3Y742J/blueprint/resolved-snapshot.json
- old_digest: bc93eef771c92847c3125170ed75f5e1d03b9f4957a35bc68f699d009bd49ce0
- current_digest: bc93eef771c92847c3125170ed75f5e1d03b9f4957a35bc68f699d009bd49ce0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040516-3Y742J

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040516-3Y742J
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

Calc Handle Duplicate Records uses the original Data menu placement, row and column comparison, header list, field checklist, select and remove actions and no-data warning. The existing worksheet selection owner handles native clipping, cursor expansion and marked duplicates. The options are retained through the original application property group on OK and Cancel, with the native database range overriding the initial header value.

The native range conversion provides double, string and void worksheet values. Comparison keeps the first matching record, treats numeric and string cells separately, and keeps blank cells distinct from formula errors. Removals group the original cell shifts in a single native action. Typed Sfx items and UNO URL properties use the pinned command's parameter identities.

The original tdf85976 ODS passes the upstream dialog assertions and keeps iris records 1, 51 and 101. Additional tests cover numeric and text comparison, distinct formula errors, column shifts, application option lifetime, warning dismissal and the original cross-sheet typed request. CALC-1040 through CALC-1042 document preserved source behavior. The browser modal retains the shared disabled Help control.

- Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
- Command `tsx output/calc-next/duplicates-provenance.ts`. Result pass. One capability record, 45 markers and 14 runtime modules with zero semantic violations.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records calc-data-form calc-consolidation calc-database-range calc-advanced-filter calc-cell-shift-dialog calc-column-edit selection-pattern cellvalue document.rows calc-sort-lists ui-resources`. Result 78 passed across 15 related suites. The command started before the final no-data warning Escape handler. Its warning Escape assertion failed against the earlier dialog transform. Evidence in `output/calc-next/duplicates-final-tests.log`.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records`. Result pass, all 7 scenarios on the final dialog, including Escape. Combined verification covers 79 distinct passing tests. Evidence in `output/calc-next/duplicates-final-dialog-tests.log`.

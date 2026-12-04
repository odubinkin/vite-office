---
id: "202612040442-1RWK1F"
title: "Connect Calc consolidation dialog and native range operation"
result_summary: "Connected native Calc consolidation to the modeless range dialog and verified 178 targeted tests."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "consolidation"
  - "data"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T04:43:06.385Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T05:01:53.799Z"
  updated_by: "CODER"
  note: "178 distinct targeted Calc tests passed across 16 suites. The final shared modeless UI run passed all 36 scenarios. Static checks and 116 registry markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T05:02:02.511Z"
  updated_by: "EVALUATOR"
  note: "The original Calc Consolidate command executes through a typed modeless reference dialog with copied or linked results."
  evaluated_sha: "446205991bf58138c11fccfd8f4bae875568ce0c"
  blueprint_digest: "2252d8b8b072adb0cf0346ceeec32cbea30b9d1311481b081cae95c867012ae5"
  evidence_refs:
    - ".agentplane/tasks/202612040442-1RWK1F/README.md"
    - ".agentplane/tasks/202612040442-1RWK1F/quality/20261204-050202511-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040442-1RWK1F/quality/20261204-050202511-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040442-1RWK1F/quality/20261204-050202511-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040442-1RWK1F/blueprint/resolved-snapshot.json"
    - "output/calc-next/consolidation-final-tests.log"
    - "output/calc-next/consolidation-final-reference-tests.log"
    - "output/calc-next/consolidation-provenance.log"
  findings:
    - "Both original UI regressions and dynamic linked history pass. The pinned import token-count and source validation edge cases are recorded."
commit:
  hash: "446205991bf58138c11fccfd8f4bae875568ce0c"
  message: "✨ 1RWK1F calc: connect native data consolidation"
comments:
  -
    author: "CODER"
    body: "Start: connect the pinned Consolidate reference dialog and operation to existing document state."
  -
    author: "CODER"
    body: "Verified: original consolidation UI and linked history scenarios, scoped Calc checks, and source evidence passed."
events:
  -
    type: "status"
    at: "2026-12-04T04:43:07.115Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the pinned Consolidate reference dialog and operation to existing document state."
  -
    type: "verify"
    at: "2026-12-04T05:01:53.799Z"
    author: "CODER"
    state: "ok"
    note: "178 distinct targeted Calc tests passed across 16 suites. The final shared modeless UI run passed all 36 scenarios. Static checks and 116 registry markers passed."
  -
    type: "status"
    at: "2026-12-04T05:04:39.621Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: original consolidation UI and linked history scenarios, scoped Calc checks, and source evidence passed."
doc_version: 3
doc_updated_at: "2026-12-04T05:04:39.622Z"
doc_updated_by: "CODER"
description: "Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only."
sections:
  Summary: |-
    Connect Calc consolidation dialog and native range operation

    Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
  Scope: |-
    - In scope: Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
    - Out of scope: unrelated refactors not required for "Connect Calc consolidation dialog and native range operation".
  Plan: "Port the original ScConsolidateDlg reference workflow and typed consolidation item using the current Calc reference controller and ScConsolidateParam document state. Implement ScConsData and the ScDocShell consolidation transaction, using native subtotal, range, formula, outline, protection and undo owners. Cover positional and header matching, existing saved data, linked source formulas, history and source regression scenarios. Run only related Calc tests and scoped deterministic checks."
  Verify Steps: "Port pinned Calc consolidation UI tests for source and destination range selection, previewed options, execution, reopening and Undo. Verify positional and labeled summaries, dynamic linked values and row outlines, validation and existing ODS settings. Run targeted consolidation, ODS what-if, subtotal, reference dialog, document outline and undo suites. Check typecheck, scoped lint, format, JSDoc, Calc resources and registry provenance, dependencies, file size and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T05:01:53.799Z — VERIFY — ok

    By: CODER

    Note: 178 distinct targeted Calc tests passed across 16 suites. The final shared modeless UI run passed all 36 scenarios. Static checks and 116 registry markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:01:42.538Z, excerpt_hash=sha256:784dff286d61fe752d56907ae03d75ce86f00eea802840a9b6f07e390b8c34be

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040442-1RWK1F/blueprint/resolved-snapshot.json
    - old_digest: 2252d8b8b072adb0cf0346ceeec32cbea30b9d1311481b081cae95c867012ae5
    - current_digest: 2252d8b8b072adb0cf0346ceeec32cbea30b9d1311481b081cae95c867012ae5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040442-1RWK1F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040442-1RWK1F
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
    Calc Data Consolidate opens the original modeless dialog. It offers the pinned function order, editable range references, global and database names, multiselection removal, label headings and the option to link source data. Grid references use the existing worksheet selection owner. The native execution slot consumes a copy of ScConsolidateParam and retains the accepted settings in the document.

    ScConsData resolves headings in first appearance order and accumulates the represented values through ScFunctionData. Linked output inserts absolute source formulas, relative summary formula ranges and collapsed outline rows. The shell preserves the original output database range adjustment and the consolidation action restores affected cells, row state, outlines and formulas. Redo executes the source parameters again.

    The pinned consolidate.ods UI test covers named ranges, repeated execution and cancellation. The tdf77509 test replays the original BIFF8 cell inputs and Undo using a native Calc worksheet. Linked dependency and row history, independent grid reference fields, validation, product and variance have additional coverage.

    CALC-1032 through CALC-1035 record rejected links retaining settings, the swapped undo bounds, literal separators in Consolidate-only helpers and the existing ODS import token-count behavior. CALC-1035 is also exercised by the original fixture's quoted sheet names. The reference dialog uses the browser-hosted Calc sheet surface. The native range-boundary preflight prevents partial writes when the output would exceed the sheet.

    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation ods-what-if ods-subtotal-autosum rangeutl document.rows calc-outline calc-print-areas calc-database-range calc-status-bar calc-advanced-filter calc-sort-lists calc-fill-series global2`. Result pass. 162 tests across 14 Calc suites in `output/calc-next/consolidation-final-tests.log`.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation calc-print-areas calc-database-range calc-advanced-filter calc-function-wizard calc-options`. Result pass. Rechecks the final shared reference controller through both existing and new UI entry points in `output/calc-next/consolidation-final-reference-tests.log`.
    - Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
    - Command `tsx output/calc-next/consolidation-provenance.ts`. Result pass. Two capability records, 116 resolved evidence markers and 17 runtime modules with zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc consolidation dialog and native range operation

Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.

## Scope

- In scope: Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
- Out of scope: unrelated refactors not required for "Connect Calc consolidation dialog and native range operation".

## Plan

Port the original ScConsolidateDlg reference workflow and typed consolidation item using the current Calc reference controller and ScConsolidateParam document state. Implement ScConsData and the ScDocShell consolidation transaction, using native subtotal, range, formula, outline, protection and undo owners. Cover positional and header matching, existing saved data, linked source formulas, history and source regression scenarios. Run only related Calc tests and scoped deterministic checks.

## Verify Steps

Port pinned Calc consolidation UI tests for source and destination range selection, previewed options, execution, reopening and Undo. Verify positional and labeled summaries, dynamic linked values and row outlines, validation and existing ODS settings. Run targeted consolidation, ODS what-if, subtotal, reference dialog, document outline and undo suites. Check typecheck, scoped lint, format, JSDoc, Calc resources and registry provenance, dependencies, file size and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T05:01:53.799Z — VERIFY — ok

By: CODER

Note: 178 distinct targeted Calc tests passed across 16 suites. The final shared modeless UI run passed all 36 scenarios. Static checks and 116 registry markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:01:42.538Z, excerpt_hash=sha256:784dff286d61fe752d56907ae03d75ce86f00eea802840a9b6f07e390b8c34be

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040442-1RWK1F/blueprint/resolved-snapshot.json
- old_digest: 2252d8b8b072adb0cf0346ceeec32cbea30b9d1311481b081cae95c867012ae5
- current_digest: 2252d8b8b072adb0cf0346ceeec32cbea30b9d1311481b081cae95c867012ae5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040442-1RWK1F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040442-1RWK1F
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

Calc Data Consolidate opens the original modeless dialog. It offers the pinned function order, editable range references, global and database names, multiselection removal, label headings and the option to link source data. Grid references use the existing worksheet selection owner. The native execution slot consumes a copy of ScConsolidateParam and retains the accepted settings in the document.

ScConsData resolves headings in first appearance order and accumulates the represented values through ScFunctionData. Linked output inserts absolute source formulas, relative summary formula ranges and collapsed outline rows. The shell preserves the original output database range adjustment and the consolidation action restores affected cells, row state, outlines and formulas. Redo executes the source parameters again.

The pinned consolidate.ods UI test covers named ranges, repeated execution and cancellation. The tdf77509 test replays the original BIFF8 cell inputs and Undo using a native Calc worksheet. Linked dependency and row history, independent grid reference fields, validation, product and variance have additional coverage.

CALC-1032 through CALC-1035 record rejected links retaining settings, the swapped undo bounds, literal separators in Consolidate-only helpers and the existing ODS import token-count behavior. CALC-1035 is also exercised by the original fixture's quoted sheet names. The reference dialog uses the browser-hosted Calc sheet surface. The native range-boundary preflight prevents partial writes when the output would exceed the sheet.

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation ods-what-if ods-subtotal-autosum rangeutl document.rows calc-outline calc-print-areas calc-database-range calc-status-bar calc-advanced-filter calc-sort-lists calc-fill-series global2`. Result pass. 162 tests across 14 Calc suites in `output/calc-next/consolidation-final-tests.log`.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation calc-print-areas calc-database-range calc-advanced-filter calc-function-wizard calc-options`. Result pass. Rechecks the final shared reference controller through both existing and new UI entry points in `output/calc-next/consolidation-final-reference-tests.log`.
- Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
- Command `tsx output/calc-next/consolidation-provenance.ts`. Result pass. Two capability records, 116 resolved evidence markers and 17 runtime modules with zero semantic violations.

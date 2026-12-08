---
id: "202612071238-H0PMSZ"
title: "Connect Calc worksheet zoom controls and persisted view geometry"
result_summary: "Calc worksheet zoom is connected from the View and status controls to the live sheet geometry and native persisted settings."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "view-zoom"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T12:39:45.740Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T13:27:04.038Z"
  updated_by: "CODER"
  note: "Verified pinned Calc zoom behavior, real frozen-pane selection, application synchronization, Worker/ODS history and 32 focused plus 18 final tests with one worker. All static and traceability checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T13:27:21.498Z"
  updated_by: "EVALUATOR"
  note: "Native worksheet zoom is verified through the frame, viewport and persisted worksheet properties"
  evaluated_sha: "9935cf8c7589e6681190c9ba6474bfcbfc8dbadd"
  blueprint_digest: "10acd14cc4cfe654b53a6f0f35d0d15cc7fb01bc1802c5802f59df48688307ad"
  evidence_refs:
    - ".agentplane/tasks/202612071238-H0PMSZ/README.md"
    - ".agentplane/tasks/202612071238-H0PMSZ/quality/20261207-132721498-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071238-H0PMSZ/quality/20261207-132721498-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071238-H0PMSZ/quality/20261207-132721498-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071238-H0PMSZ/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-zoom.test.tsx"
    - "apps/office/src/sc/source/ui/view/viewdata.settings.test.ts"
    - "output/calc-next/zoom-final-geometry.log"
    - "output/calc-next/zoom-provenance.log"
  findings:
    - "The upstream sequence, typed zoom state, frozen crossing and ODS fallback are exercised. The recorded print-layout and desktop service limits are explicit."
commit:
  hash: "9935cf8c7589e6681190c9ba6474bfcbfc8dbadd"
  message: "✨ H0PMSZ calc: connect worksheet zoom and native view settings"
comments:
  -
    author: "CODER"
    body: "Start: port worksheet zoom state, native controls, and scaled Calc grid geometry."
  -
    author: "CODER"
    body: "Verified: Original Calc zoom controls, pane geometry, application synchronization and native ODS values pass targeted checks."
events:
  -
    type: "status"
    at: "2026-12-07T12:40:15.800Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port worksheet zoom state, native controls, and scaled Calc grid geometry."
  -
    type: "verify"
    at: "2026-12-07T13:27:04.038Z"
    author: "CODER"
    state: "ok"
    note: "Verified pinned Calc zoom behavior, real frozen-pane selection, application synchronization, Worker/ODS history and 32 focused plus 18 final tests with one worker. All static and traceability checks passed."
  -
    type: "status"
    at: "2026-12-07T13:28:25.720Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Original Calc zoom controls, pane geometry, application synchronization and native ODS values pass targeted checks."
doc_version: 3
doc_updated_at: "2026-12-07T13:28:25.721Z"
doc_updated_by: "CODER"
description: "Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state."
sections:
  Summary: |-
    Connect Calc worksheet zoom controls and persisted view geometry

    Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.
  Scope: |-
    - In scope: Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.
    - Out of scope: unrelated refactors not required for "Connect Calc worksheet zoom controls and persisted view geometry".
  Plan: "Connect the original Calc Zoom dialog, View presets, status-bar slider and zoom buttons through the native view zoom items. Implement the original per-sheet and default zoom values, zoom types, synchronized-sheet option and view settings on top of the existing ScViewData and detached sheet owner. Use the same scaled, pixel-rounded geometry for rendered rows and columns, pane boundaries, scrolling and hit testing, with worksheet fit based on marked ranges or the represented native page style. Preserve ODS view settings and the worker transfer. Port the pinned zoom.py tests and verify zoom on split and frozen panes, custom zoom values, undo and document state, and preservation on save and reopen. Run affected tests with one worker and record scoped provenance."
  Verify Steps: |-
    1. Port the pinned zoom.py sequence and verify original slot identity, option state, custom percentages, presets, status controls, cancellation, sheet synchronization and layout. Check scaled selection and device rounding in split or frozen views, and round-trip the named view values through ODS and worker transfer.
    2. Run only affected geometry, view options, zoom and ODS suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size checks, scoped provenance and diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T13:27:04.038Z — VERIFY — ok

    By: CODER

    Note: Verified pinned Calc zoom behavior, real frozen-pane selection, application synchronization, Worker/ODS history and 32 focused plus 18 final tests with one worker. All static and traceability checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T13:27:03.396Z, excerpt_hash=sha256:710dd8242df93b5bf398c2a01df79e15de5171ec1c310548b70c895e905e8bd7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071238-H0PMSZ/blueprint/resolved-snapshot.json
    - old_digest: 10acd14cc4cfe654b53a6f0f35d0d15cc7fb01bc1802c5802f59df48688307ad
    - current_digest: 10acd14cc4cfe654b53a6f0f35d0d15cc7fb01bc1802c5802f59df48688307ad
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071238-H0PMSZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071238-H0PMSZ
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
    - The LibreOffice `sc/qa/uitest/calc_tests/zoom.py` sequence passes through the actual Calc frame, including both fitted modes and the 103-to-100 custom spin sequence. Added cases cover the original status popup, slider steps and snapping, Control-wheel zoom, cancellation, View options synchronization, a frozen-pane selection across both seam axes, and selected-range fit on an untouched unsplit sheet.
    - ODS zoom precedence and the Worker round-trip pass. An individual sheet entry wins over global zoom defaults when it contains any original zoom property. Zoom preserves the normal worksheet modified state and undo history. CALC-1069 and CALC-1070 record the original precision conversion and marked-tab condition.
    - The initial one-worker targeted run passed 17 related suites, including pane, pointer, paging, formatting, status, resources and ODS transfer. The Zoom suite was refreshed after an inconsistent mid-run transform. The clean one-worker rerun passed 32 tests across Zoom, the browser view controller and native view settings. The final geometry rerun passed 18 tests across current Zoom, pane commands, pointer selection and status.
    - Static checks cover TypeScript, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, original source-tree ownership and diff whitespace. Scoped provenance resolves 84 markers across 39 runtime modules with zero semantic violations.
    - Browser geometry is based on the configured page margins and header/footer sizes. Dynamic print header/footer height, Page Break Preview geometry, the desktop help service and external UNO argument marshalling are outside this worksheet-zoom slice.
    - The full test suite was outside this task's verification scope under the user's instructions.

    - Reproducible commands and full output for the three runs are retained in the task-local zoom-targeted.log, zoom-final-test.log and zoom-final-geometry.log under output/calc-next. The implementation is 9935cf8c7589e6681190c9ba6474bfcbfc8dbadd.
id_source: "generated"
---
## Summary

Connect Calc worksheet zoom controls and persisted view geometry

Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.

## Scope

- In scope: Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.
- Out of scope: unrelated refactors not required for "Connect Calc worksheet zoom controls and persisted view geometry".

## Plan

Connect the original Calc Zoom dialog, View presets, status-bar slider and zoom buttons through the native view zoom items. Implement the original per-sheet and default zoom values, zoom types, synchronized-sheet option and view settings on top of the existing ScViewData and detached sheet owner. Use the same scaled, pixel-rounded geometry for rendered rows and columns, pane boundaries, scrolling and hit testing, with worksheet fit based on marked ranges or the represented native page style. Preserve ODS view settings and the worker transfer. Port the pinned zoom.py tests and verify zoom on split and frozen panes, custom zoom values, undo and document state, and preservation on save and reopen. Run affected tests with one worker and record scoped provenance.

## Verify Steps

1. Port the pinned zoom.py sequence and verify original slot identity, option state, custom percentages, presets, status controls, cancellation, sheet synchronization and layout. Check scaled selection and device rounding in split or frozen views, and round-trip the named view values through ODS and worker transfer.
2. Run only affected geometry, view options, zoom and ODS suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size checks, scoped provenance and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T13:27:04.038Z — VERIFY — ok

By: CODER

Note: Verified pinned Calc zoom behavior, real frozen-pane selection, application synchronization, Worker/ODS history and 32 focused plus 18 final tests with one worker. All static and traceability checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T13:27:03.396Z, excerpt_hash=sha256:710dd8242df93b5bf398c2a01df79e15de5171ec1c310548b70c895e905e8bd7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071238-H0PMSZ/blueprint/resolved-snapshot.json
- old_digest: 10acd14cc4cfe654b53a6f0f35d0d15cc7fb01bc1802c5802f59df48688307ad
- current_digest: 10acd14cc4cfe654b53a6f0f35d0d15cc7fb01bc1802c5802f59df48688307ad
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071238-H0PMSZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071238-H0PMSZ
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

- The LibreOffice `sc/qa/uitest/calc_tests/zoom.py` sequence passes through the actual Calc frame, including both fitted modes and the 103-to-100 custom spin sequence. Added cases cover the original status popup, slider steps and snapping, Control-wheel zoom, cancellation, View options synchronization, a frozen-pane selection across both seam axes, and selected-range fit on an untouched unsplit sheet.
- ODS zoom precedence and the Worker round-trip pass. An individual sheet entry wins over global zoom defaults when it contains any original zoom property. Zoom preserves the normal worksheet modified state and undo history. CALC-1069 and CALC-1070 record the original precision conversion and marked-tab condition.
- The initial one-worker targeted run passed 17 related suites, including pane, pointer, paging, formatting, status, resources and ODS transfer. The Zoom suite was refreshed after an inconsistent mid-run transform. The clean one-worker rerun passed 32 tests across Zoom, the browser view controller and native view settings. The final geometry rerun passed 18 tests across current Zoom, pane commands, pointer selection and status.
- Static checks cover TypeScript, scoped ESLint and Prettier, JSDoc, Calc resources, module boundaries, file size, original source-tree ownership and diff whitespace. Scoped provenance resolves 84 markers across 39 runtime modules with zero semantic violations.
- Browser geometry is based on the configured page margins and header/footer sizes. Dynamic print header/footer height, Page Break Preview geometry, the desktop help service and external UNO argument marshalling are outside this worksheet-zoom slice.
- The full test suite was outside this task's verification scope under the user's instructions.

- Reproducible commands and full output for the three runs are retained in the task-local zoom-targeted.log, zoom-final-test.log and zoom-final-geometry.log under output/calc-next. The implementation is 9935cf8c7589e6681190c9ba6474bfcbfc8dbadd.

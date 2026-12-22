---
id: "202612220018-32C2A7"
title: "Check Writer column selection across a clipped table"
result_summary: "Aligned Writer column selection and scrolling on both sides of a clipped table."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-22T00:18:15.340Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:23:20.012Z"
  updated_by: "CODER"
  note: "Verified d1ecf6d3c with 110 focused tests, 11 Chrome cases, typecheck and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:23:20.503Z"
  updated_by: "EVALUATOR"
  note: "Writer reveals clipped columns using measured print margins."
  evaluated_sha: "d1ecf6d3cb5d6cdc8b000897cb993aa8a2e4e942"
  blueprint_digest: "56ab96f10cb1c0d394fe6b2ac760b57b2ff76fe7a118b4b671fa3b8f4f2ff5cd"
  evidence_refs:
    - ".agentplane/tasks/202612220018-32C2A7/README.md"
    - ".agentplane/tasks/202612220018-32C2A7/quality/20261222-002320503-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220018-32C2A7/quality/20261222-002320503-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220018-32C2A7/quality/20261222-002320503-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220018-32C2A7/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-table-selection-drag.ts"
  findings:
    - "Press, both drag paths, right edge, reversal and RTL and vertical selection scenarios pass."
commit:
  hash: "d1ecf6d3cb5d6cdc8b000897cb993aa8a2e4e942"
  message: "🐛 32C2A7 code: reveal clipped Writer columns at the selection edge"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table column capture across horizontal clipping."
  -
    author: "CODER"
    body: "Verified: Verified column selection at clipped table edges with 110 focused tests and 11 Chrome cases, typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-22T00:18:15.700Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table column capture across horizontal clipping."
  -
    type: "verify"
    at: "2026-12-22T00:23:20.012Z"
    author: "CODER"
    state: "ok"
    note: "Verified d1ecf6d3c with 110 focused tests, 11 Chrome cases, typecheck and lint."
  -
    type: "status"
    at: "2026-12-22T00:24:30.626Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified column selection at clipped table edges with 110 focused tests and 11 Chrome cases, typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-22T00:24:30.627Z"
doc_updated_by: "CODER"
description: "Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer."
sections:
  Summary: |-
    Check Writer column selection across a clipped table

    Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.
  Scope: |-
    - In scope: Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.
    - Out of scope: unrelated refactors not required for "Check Writer column selection across a clipped table".
  Plan: "Check Writer table column capture across horizontal clipping against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin TimerHandler, SwCursorShell UpdateCursor and CalcPt for column gestures. Run targeted Writer table mouse and Chrome column selection checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:23:20.012Z — VERIFY — ok

    By: CODER

    Note: Verified d1ecf6d3c with 110 focused tests, 11 Chrome cases, typecheck and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:23:19.365Z, excerpt_hash=sha256:0bad3034a763a625f78a55c81fc61c50c003ed50bcf09072681d43d0f56ccde6

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220018-32C2A7/blueprint/resolved-snapshot.json
    - old_digest: 56ab96f10cb1c0d394fe6b2ac760b57b2ff76fe7a118b4b671fa3b8f4f2ff5cd
    - current_digest: 56ab96f10cb1c0d394fe6b2ac760b57b2ff76fe7a118b4b671fa3b8f4f2ff5cd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220018-32C2A7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220018-32C2A7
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
  Findings: "SwEditWin::MouseMove uses SelectTableRowCol inside the window. SwCursorShell::SelTableRowOrCol in core/crsr/trvltbl.cxx sets the table cursor point to the first selected box and calls UpdateCursor with SCROLLWIN. crsrsh.cxx reveals the cell frame via MakeVisible. Matched horizontal CalcPt on the destination page for press, in-window moves and timed drag. Original left origin errors were 56.67 px on press and inside drag and 113.33 px outside. All now within 3 px, including the opposite edge test. Returning to the pressed column restores that column alone with no vertical scroll. npm run test:writer -- writer-cursor-reveal.test writer-selection-drag.test native-table-column-drag.test native-table-row-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 110 tests. Vite build and Playwright writer-table-travel.spec filtered to clipped column, oversized row, captured row, stationary row, table edges and drag back passed 11 Chrome cases. Temporary config removed. Scoped Prettier, ESLint, typecheck and whitespace checks passed."
id_source: "generated"
---
## Summary

Check Writer column selection across a clipped table

Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.

## Scope

- In scope: Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.
- Out of scope: unrelated refactors not required for "Check Writer column selection across a clipped table".

## Plan

Check Writer table column capture across horizontal clipping against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin TimerHandler, SwCursorShell UpdateCursor and CalcPt for column gestures. Run targeted Writer table mouse and Chrome column selection checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:23:20.012Z — VERIFY — ok

By: CODER

Note: Verified d1ecf6d3c with 110 focused tests, 11 Chrome cases, typecheck and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:23:19.365Z, excerpt_hash=sha256:0bad3034a763a625f78a55c81fc61c50c003ed50bcf09072681d43d0f56ccde6

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220018-32C2A7/blueprint/resolved-snapshot.json
- old_digest: 56ab96f10cb1c0d394fe6b2ac760b57b2ff76fe7a118b4b671fa3b8f4f2ff5cd
- current_digest: 56ab96f10cb1c0d394fe6b2ac760b57b2ff76fe7a118b4b671fa3b8f4f2ff5cd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220018-32C2A7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220018-32C2A7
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

SwEditWin::MouseMove uses SelectTableRowCol inside the window. SwCursorShell::SelTableRowOrCol in core/crsr/trvltbl.cxx sets the table cursor point to the first selected box and calls UpdateCursor with SCROLLWIN. crsrsh.cxx reveals the cell frame via MakeVisible. Matched horizontal CalcPt on the destination page for press, in-window moves and timed drag. Original left origin errors were 56.67 px on press and inside drag and 113.33 px outside. All now within 3 px, including the opposite edge test. Returning to the pressed column restores that column alone with no vertical scroll. npm run test:writer -- writer-cursor-reveal.test writer-selection-drag.test native-table-column-drag.test native-table-row-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 110 tests. Vite build and Playwright writer-table-travel.spec filtered to clipped column, oversized row, captured row, stationary row, table edges and drag back passed 11 Chrome cases. Temporary config removed. Scoped Prettier, ESLint, typecheck and whitespace checks passed.

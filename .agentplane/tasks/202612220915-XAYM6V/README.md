---
id: "202612220915-XAYM6V"
title: "Audit Calc keyboard selection of whole rows and columns"
result_summary: "Improved Calc whole-axis reversal over hidden gaps and merges."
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
  updated_at: "2026-12-22T09:15:32.312Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:20:16.059Z"
  updated_by: "CODER"
  note: "Verified a58b02f3a with npm run test:calc -- calc-cell-selection.test calc-input-traversal.test calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (85 passed), 12 Chrome cell-selection cases, Vite build, typecheck, scoped ESLint, Prettier and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:20:16.556Z"
  updated_by: "EVALUATOR"
  note: "Calc whole-axis selection reversal skips identical pattern runs while keeping native merge and protection behavior."
  evaluated_sha: "a58b02f3ab3ce9329909f1c5c7fc2e52be73efa9"
  blueprint_digest: "ad32773548ce18467ee214f1d6adb585feeac3fff0f6a346e178fafe82d502a2"
  evidence_refs:
    - ".agentplane/tasks/202612220915-XAYM6V/README.md"
    - ".agentplane/tasks/202612220915-XAYM6V/quality/20261222-092016556-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220915-XAYM6V/quality/20261222-092016556-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220915-XAYM6V/quality/20261222-092016556-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220915-XAYM6V/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-cell-selection.test.tsx"
    - "apps/office/src/sc/source/ui/view/tabview2-protection.test.ts"
  findings:
    - "Two remote-merge directions and two sheet protection cases passed. Chrome confirmed visible cell highlights and unchanged active cell."
commit:
  hash: "a58b02f3ab3ce9329909f1c5c7fc2e52be73efa9"
  message: "🐛 XAYM6V code: skip identical Calc cell patterns on whole-column selection reversal"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc selection anchors and movement after whole row and column commands with upstream."
  -
    author: "CODER"
    body: "Verified: 85 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T09:15:32.673Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc selection anchors and movement after whole row and column commands with upstream."
  -
    type: "verify"
    at: "2026-12-22T09:20:16.059Z"
    author: "CODER"
    state: "ok"
    note: "Verified a58b02f3a with npm run test:calc -- calc-cell-selection.test calc-input-traversal.test calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (85 passed), 12 Chrome cell-selection cases, Vite build, typecheck, scoped ESLint, Prettier and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:21:25.896Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 85 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:21:25.896Z"
doc_updated_by: "CODER"
description: "Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells."
sections:
  Summary: |-
    Audit Calc keyboard selection of whole rows and columns

    Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.
  Scope: |-
    - In scope: Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.
    - Out of scope: unrelated refactors not required for "Audit Calc keyboard selection of whole rows and columns".
  Plan: "Compare whole row and column selection and subsequent cursor travel with LibreOffice, reproduce mismatches and correct existing Calc routes. Retain dialog and file behavior. Verify with targeted checks."
  Verify Steps: "Trace Calc keyboard and row/column selection in upstream. Run targeted Calc selection tests and Chrome checks, typecheck, scoped lint and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:20:16.059Z — VERIFY — ok

    By: CODER

    Note: Verified a58b02f3a with npm run test:calc -- calc-cell-selection.test calc-input-traversal.test calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (85 passed), 12 Chrome cell-selection cases, Vite build, typecheck, scoped ESLint, Prettier and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:20:15.400Z, excerpt_hash=sha256:bc3a02d4af8a3a7c833af7da558beb7381e706b98eb22256ff4473d4d800992a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220915-XAYM6V/blueprint/resolved-snapshot.json
    - old_digest: ad32773548ce18467ee214f1d6adb585feeac3fff0f6a346e178fafe82d502a2
    - current_digest: ad32773548ce18467ee214f1d6adb585feeac3fff0f6a346e178fafe82d502a2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220915-XAYM6V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220915-XAYM6V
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
  Findings: "Compared MarkRows, MarkColumns, ExpandBlock, moveCursorToProperSide, moveCursorByMergedCell and areCellsQualified. Whole-column reversal across a merge near the final row caused more than four million point pattern reads. Check every distinct attribute run and the shared default columns, restarting the scan when a merge changes the edge. Preserved native contraction into the hidden gap before returning to the anchor. Both directions now use 23 point lookups including the final contraction. Covered disallowed late patterns, hidden rows and columns, and active-cell retention. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Calc keyboard selection of whole rows and columns

Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.

## Scope

- In scope: Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.
- Out of scope: unrelated refactors not required for "Audit Calc keyboard selection of whole rows and columns".

## Plan

Compare whole row and column selection and subsequent cursor travel with LibreOffice, reproduce mismatches and correct existing Calc routes. Retain dialog and file behavior. Verify with targeted checks.

## Verify Steps

Trace Calc keyboard and row/column selection in upstream. Run targeted Calc selection tests and Chrome checks, typecheck, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:20:16.059Z — VERIFY — ok

By: CODER

Note: Verified a58b02f3a with npm run test:calc -- calc-cell-selection.test calc-input-traversal.test calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (85 passed), 12 Chrome cell-selection cases, Vite build, typecheck, scoped ESLint, Prettier and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:20:15.400Z, excerpt_hash=sha256:bc3a02d4af8a3a7c833af7da558beb7381e706b98eb22256ff4473d4d800992a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220915-XAYM6V/blueprint/resolved-snapshot.json
- old_digest: ad32773548ce18467ee214f1d6adb585feeac3fff0f6a346e178fafe82d502a2
- current_digest: ad32773548ce18467ee214f1d6adb585feeac3fff0f6a346e178fafe82d502a2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220915-XAYM6V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220915-XAYM6V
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

Compared MarkRows, MarkColumns, ExpandBlock, moveCursorToProperSide, moveCursorByMergedCell and areCellsQualified. Whole-column reversal across a merge near the final row caused more than four million point pattern reads. Check every distinct attribute run and the shared default columns, restarting the scan when a merge changes the edge. Preserved native contraction into the hidden gap before returning to the anchor. Both directions now use 23 point lookups including the final contraction. Covered disallowed late patterns, hidden rows and columns, and active-cell retention. Temporary Chrome configuration removed.

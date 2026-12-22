---
id: "202612220217-TABXZ9"
title: "Audit Writer screen navigation in uneven table rows"
result_summary: "Aligned Writer page travel hit testing in uneven and merged table cells."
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
  updated_at: "2026-12-22T02:17:24.781Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:22:30.169Z"
  updated_by: "CODER"
  note: "Verified 6967ffff0 with 53 targeted tests, 14 Chrome scenarios, build, types, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:22:30.663Z"
  updated_by: "EVALUATOR"
  note: "Page travel retains the hit column when a neighboring cell is taller."
  evaluated_sha: "6967ffff06190dcb039cd549ba0578625e1af0c7"
  blueprint_digest: "a1523611c75461829c476cd8e074fb3713c94e06996a19a14e40408ff075571a"
  evidence_refs:
    - ".agentplane/tasks/202612220217-TABXZ9/README.md"
    - ".agentplane/tasks/202612220217-TABXZ9/quality/20261222-022230663-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220217-TABXZ9/quality/20261222-022230663-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220217-TABXZ9/quality/20261222-022230663-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220217-TABXZ9/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-screen-travel.ts"
  findings:
    - "New Chrome checks cover both columns with and without a vertical merge and confirm selection and insertion offset."
commit:
  hash: "6967ffff06190dcb039cd549ba0578625e1af0c7"
  message: "🐛 TABXZ9 code: resolve Writer screen travel in the cell under the original column"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer screen navigation in uneven rows and merged cell hit testing."
  -
    author: "CODER"
    body: "Verified: Verified 53 targeted Writer tests, 14 Chrome scenarios, build, typecheck, lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T02:17:25.141Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer screen navigation in uneven rows and merged cell hit testing."
  -
    type: "verify"
    at: "2026-12-22T02:22:30.169Z"
    author: "CODER"
    state: "ok"
    note: "Verified 6967ffff0 with 53 targeted tests, 14 Chrome scenarios, build, types, lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T02:23:40.075Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 53 targeted Writer tests, 14 Chrome scenarios, build, typecheck, lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T02:23:40.076Z"
doc_updated_by: "CODER"
description: "Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior."
sections:
  Summary: |-
    Audit Writer screen navigation in uneven table rows

    Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.
  Scope: |-
    - In scope: Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer screen navigation in uneven table rows".
  Plan: "Check Writer screen navigation in uneven rows and merged cell hit testing against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwWrtShell PushCursor and Writer layout hit testing. Run targeted Writer screen travel and geometry tests plus Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:22:30.169Z — VERIFY — ok

    By: CODER

    Note: Verified 6967ffff0 with 53 targeted tests, 14 Chrome scenarios, build, types, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:22:29.520Z, excerpt_hash=sha256:1e9a721d750c195db28f2d0f45dd910d5ee389d0431d08d23a9bbd2fd3dfd494

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220217-TABXZ9/blueprint/resolved-snapshot.json
    - old_digest: a1523611c75461829c476cd8e074fb3713c94e06996a19a14e40408ff075571a
    - current_digest: a1523611c75461829c476cd8e074fb3713c94e06996a19a14e40408ff075571a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220217-TABXZ9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220217-TABXZ9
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
  Findings: "SwWrtShell::PushCursor restores X after GetContentPos, which calls SwRootFrame::GetNextPrevContentPos. SwCellFrame::GetModelPositionForViewPoint and SwLayoutFrame::GetContentPos in trvlfrm.cxx resolve blank space in the hit box against its own content. Chrome previously reached Extra 0-13 in the adjacent column instead of Short in both ordinary and merged cases. Kept viewport admission tied to the page ordinate and resolved the hit inside the original column. Tested PageDown, PageUp and Shift+PageDown with short content on either side. Ran npm run test:writer -- native-line-margin.test native-table-selection.test writer-geometry.test --maxWorkers=1 (53 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Installed Chrome via temporary config (removed) ran writer-table-travel.spec writer-table-navigation.spec writer-viewport.spec -g 'Shift page selection|vertical travel skips nested tables|screen travel' (14 passed)."
id_source: "generated"
---
## Summary

Audit Writer screen navigation in uneven table rows

Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.

## Scope

- In scope: Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer screen navigation in uneven table rows".

## Plan

Check Writer screen navigation in uneven rows and merged cell hit testing against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwWrtShell PushCursor and Writer layout hit testing. Run targeted Writer screen travel and geometry tests plus Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:22:30.169Z — VERIFY — ok

By: CODER

Note: Verified 6967ffff0 with 53 targeted tests, 14 Chrome scenarios, build, types, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:22:29.520Z, excerpt_hash=sha256:1e9a721d750c195db28f2d0f45dd910d5ee389d0431d08d23a9bbd2fd3dfd494

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220217-TABXZ9/blueprint/resolved-snapshot.json
- old_digest: a1523611c75461829c476cd8e074fb3713c94e06996a19a14e40408ff075571a
- current_digest: a1523611c75461829c476cd8e074fb3713c94e06996a19a14e40408ff075571a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220217-TABXZ9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220217-TABXZ9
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

SwWrtShell::PushCursor restores X after GetContentPos, which calls SwRootFrame::GetNextPrevContentPos. SwCellFrame::GetModelPositionForViewPoint and SwLayoutFrame::GetContentPos in trvlfrm.cxx resolve blank space in the hit box against its own content. Chrome previously reached Extra 0-13 in the adjacent column instead of Short in both ordinary and merged cases. Kept viewport admission tied to the page ordinate and resolved the hit inside the original column. Tested PageDown, PageUp and Shift+PageDown with short content on either side. Ran npm run test:writer -- native-line-margin.test native-table-selection.test writer-geometry.test --maxWorkers=1 (53 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Installed Chrome via temporary config (removed) ran writer-table-travel.spec writer-table-navigation.spec writer-viewport.spec -g 'Shift page selection|vertical travel skips nested tables|screen travel' (14 passed).

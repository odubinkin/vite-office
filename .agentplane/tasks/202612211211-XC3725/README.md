---
id: "202612211211-XC3725"
title: "Align Escape cancellation of active Writer text and table selections"
result_summary: "Aligned Escape cancellation for Writer table and text selections."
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
  updated_at: "2026-12-21T12:11:58.107Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:15:25.020Z"
  updated_by: "CODER"
  note: "Verified 97276a65a against Writer selection behavior with 62 unit checks and targeted Chrome tests, typecheck and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:15:25.550Z"
  updated_by: "EVALUATOR"
  note: "Escape now releases Writer selections at their active endpoint."
  evaluated_sha: "97276a65a13598fe395910f7a2ee737578d2e18e"
  blueprint_digest: "2af66b96ef5557c0537226996b3246ec095420d947c9d131541caf328571e798"
  evidence_refs:
    - ".agentplane/tasks/202612211211-XC3725/README.md"
    - ".agentplane/tasks/202612211211-XC3725/quality/20261221-121525550-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211211-XC3725/quality/20261221-121525550-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211211-XC3725/quality/20261221-121525550-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211211-XC3725/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-selection.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
  findings:
    - "Table mode and multiple cursor ranges remain shell-owned. The next insertion preserves cell content and Escape creates no undo action."
commit:
  hash: "97276a65a13598fe395910f7a2ee737578d2e18e"
  message: "🐛 XC3725 code: collapse Writer cell and text selections at the active endpoint on Escape"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer selection ownership and Escape."
  -
    author: "CODER"
    body: "Verified: Writer Escape behavior passed targeted keyboard, pointer and selection history checks."
events:
  -
    type: "status"
    at: "2026-12-21T12:11:58.507Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer selection ownership and Escape."
  -
    type: "verify"
    at: "2026-12-21T12:15:25.020Z"
    author: "CODER"
    state: "ok"
    note: "Verified 97276a65a against Writer selection behavior with 62 unit checks and targeted Chrome tests, typecheck and lint."
  -
    type: "status"
    at: "2026-12-21T12:16:42.273Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer Escape behavior passed targeted keyboard, pointer and selection history checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:16:42.284Z"
doc_updated_by: "CODER"
description: "Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows."
sections:
  Summary: |-
    Align Escape cancellation of active Writer text and table selections

    Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.
  Scope: |-
    - In scope: Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.
    - Out of scope: unrelated refactors not required for "Align Escape cancellation of active Writer text and table selections".
  Plan: "Check Escape cancellation of active Writer table and text selections against native EnterStdMode, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer Escape and EnterStdMode. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:15:25.020Z — VERIFY — ok

    By: CODER

    Note: Verified 97276a65a against Writer selection behavior with 62 unit checks and targeted Chrome tests, typecheck and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:15:24.344Z, excerpt_hash=sha256:5f6d8d51c4ef1a9614613fec1ea8f69c7c48fb873609664b66bd6dd0bbac6a57

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211211-XC3725/blueprint/resolved-snapshot.json
    - old_digest: 2af66b96ef5557c0537226996b3246ec095420d947c9d131541caf328571e798
    - current_digest: 2af66b96ef5557c0537226996b3246ec095420d947c9d131541caf328571e798
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211211-XC3725

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211211-XC3725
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
  Findings: "Scope: Writer plain Escape with active cell or text selections. Evidence: FN_ESCAPE in vendor/libreoffice-reference/sw/source/uibase/uiview/view2.cxx and SwWrtShell::EnterStdMode. Two Chrome reproductions initially left two selected cells and replaced the last selected character on typing. Result: 97276a65a passed npm run test:writer -- native-table-cursor-rings.test.ts native-select-all.test.ts native-table-delete.test.ts --maxWorkers=2 (62 checks). Vite build and node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-native-table-selection writer-document-selection writer-native-table-column-drag --workers=2 passed 12 checks. Repeated both Escape tests with mouse row and forward selection assertions together with the Find toolbar check (3 passed). Local Chrome override removed. Typecheck, scoped lint, and whitespace checks passed."
id_source: "generated"
---
## Summary

Align Escape cancellation of active Writer text and table selections

Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.

## Scope

- In scope: Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.
- Out of scope: unrelated refactors not required for "Align Escape cancellation of active Writer text and table selections".

## Plan

Check Escape cancellation of active Writer table and text selections against native EnterStdMode, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer Escape and EnterStdMode. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:15:25.020Z — VERIFY — ok

By: CODER

Note: Verified 97276a65a against Writer selection behavior with 62 unit checks and targeted Chrome tests, typecheck and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:15:24.344Z, excerpt_hash=sha256:5f6d8d51c4ef1a9614613fec1ea8f69c7c48fb873609664b66bd6dd0bbac6a57

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211211-XC3725/blueprint/resolved-snapshot.json
- old_digest: 2af66b96ef5557c0537226996b3246ec095420d947c9d131541caf328571e798
- current_digest: 2af66b96ef5557c0537226996b3246ec095420d947c9d131541caf328571e798
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211211-XC3725

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211211-XC3725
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

Scope: Writer plain Escape with active cell or text selections. Evidence: FN_ESCAPE in vendor/libreoffice-reference/sw/source/uibase/uiview/view2.cxx and SwWrtShell::EnterStdMode. Two Chrome reproductions initially left two selected cells and replaced the last selected character on typing. Result: 97276a65a passed npm run test:writer -- native-table-cursor-rings.test.ts native-select-all.test.ts native-table-delete.test.ts --maxWorkers=2 (62 checks). Vite build and node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-native-table-selection writer-document-selection writer-native-table-column-drag --workers=2 passed 12 checks. Repeated both Escape tests with mouse row and forward selection assertions together with the Find toolbar check (3 passed). Local Chrome override removed. Typecheck, scoped lint, and whitespace checks passed.

---
id: "202612211204-6W7515"
title: "Audit Writer deletion across table cells and boundaries"
result_summary: "Fixed deletion of the empty paragraph before a table and restored cursor and pagination through undo and redo."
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
  updated_at: "2026-12-21T12:04:28.079Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:10:25.642Z"
  updated_by: "CODER"
  note: "Verified cea2597d2 through native source comparison, 830 focused Writer cases and 8 Chrome scenarios, typecheck, ESLint and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:10:26.164Z"
  updated_by: "EVALUATOR"
  note: "Empty Writer paragraphs directly before tables can now be deleted reversibly."
  evaluated_sha: "cea2597d24878c64077f6489eaebe6d49b65e8da"
  blueprint_digest: "fd312de8200d3699e322e2e52ff3d75c350849ac62d13ced5eb7d92fdd071f77"
  evidence_refs:
    - ".agentplane/tasks/202612211204-6W7515/README.md"
    - ".agentplane/tasks/202612211204-6W7515/quality/20261221-121026164-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211204-6W7515/quality/20261221-121026164-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211204-6W7515/quality/20261221-121026164-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211204-6W7515/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-delete.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
  findings:
    - "After structural removal the post-action position uses the updated index. Nonempty and tracked paragraph boundaries remain intact."
commit:
  hash: "cea2597d24878c64077f6489eaebe6d49b65e8da"
  message: "🐛 6W7515 code: delete an empty Writer paragraph before a table with reversible pagination"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table deletion and cell boundaries."
  -
    author: "CODER"
    body: "Verified: Writer table boundary deletion and history passed the targeted checks."
events:
  -
    type: "status"
    at: "2026-12-21T12:04:28.440Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table deletion and cell boundaries."
  -
    type: "verify"
    at: "2026-12-21T12:10:25.642Z"
    author: "CODER"
    state: "ok"
    note: "Verified cea2597d2 through native source comparison, 830 focused Writer cases and 8 Chrome scenarios, typecheck, ESLint and whitespace validation."
  -
    type: "status"
    at: "2026-12-21T12:11:38.439Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table boundary deletion and history passed the targeted checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:11:38.441Z"
doc_updated_by: "CODER"
description: "Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs."
sections:
  Summary: |-
    Audit Writer deletion across table cells and boundaries

    Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.
  Scope: |-
    - In scope: Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.
    - Out of scope: unrelated refactors not required for "Audit Writer deletion across table cells and boundaries".
  Plan: "Check Writer Delete and Backspace behavior in table selections and cell boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer deletion handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:10:25.642Z — VERIFY — ok

    By: CODER

    Note: Verified cea2597d2 through native source comparison, 830 focused Writer cases and 8 Chrome scenarios, typecheck, ESLint and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:10:24.993Z, excerpt_hash=sha256:1957be262b7cbd09bddbc3115c0910f95893abdee0f780dc0dac021768e61f54

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211204-6W7515/blueprint/resolved-snapshot.json
    - old_digest: fd312de8200d3699e322e2e52ff3d75c350849ac62d13ced5eb7d92fdd071f77
    - current_digest: fd312de8200d3699e322e2e52ff3d75c350849ac62d13ced5eb7d92fdd071f77
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211204-6W7515

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211204-6W7515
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
  Findings: "Scope: Writer Delete and Backspace at table edges and selected cells. Evidence: vendor/libreoffice-reference/sw/source/uibase/wrtsh/delete.cxx DelLeft and DelRight, core/edit/eddel.cxx and core/doc/DocumentContentOperationsManager.cxx DelFullPara. Before the fix, Delete left two body paragraphs instead of one in Chrome and returned false in the shell. Result: cea2597d2 passed npm run test:writer -- native-table-cursor-rings.test.ts native-cross-node-deletion.test.ts native-table-delete.test.ts native-record-table-deletion.test.tsx --maxWorkers=2 in apps/office (830 cases in six matching files). Vite production build and node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-native-table-delete writer-native-table-editing writer-table-navigation --workers=2 passed eight cases. Temporary Chrome override removed. Typecheck, scoped lint and git diff --check passed. Covers direct pagination, undo/redo, tracked changes guard, disabled history, moving into the first cell and protecting adjacent text."
id_source: "generated"
---
## Summary

Audit Writer deletion across table cells and boundaries

Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.

## Scope

- In scope: Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.
- Out of scope: unrelated refactors not required for "Audit Writer deletion across table cells and boundaries".

## Plan

Check Writer Delete and Backspace behavior in table selections and cell boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer deletion handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:10:25.642Z — VERIFY — ok

By: CODER

Note: Verified cea2597d2 through native source comparison, 830 focused Writer cases and 8 Chrome scenarios, typecheck, ESLint and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:10:24.993Z, excerpt_hash=sha256:1957be262b7cbd09bddbc3115c0910f95893abdee0f780dc0dac021768e61f54

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211204-6W7515/blueprint/resolved-snapshot.json
- old_digest: fd312de8200d3699e322e2e52ff3d75c350849ac62d13ced5eb7d92fdd071f77
- current_digest: fd312de8200d3699e322e2e52ff3d75c350849ac62d13ced5eb7d92fdd071f77
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211204-6W7515

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211204-6W7515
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

Scope: Writer Delete and Backspace at table edges and selected cells. Evidence: vendor/libreoffice-reference/sw/source/uibase/wrtsh/delete.cxx DelLeft and DelRight, core/edit/eddel.cxx and core/doc/DocumentContentOperationsManager.cxx DelFullPara. Before the fix, Delete left two body paragraphs instead of one in Chrome and returned false in the shell. Result: cea2597d2 passed npm run test:writer -- native-table-cursor-rings.test.ts native-cross-node-deletion.test.ts native-table-delete.test.ts native-record-table-deletion.test.tsx --maxWorkers=2 in apps/office (830 cases in six matching files). Vite production build and node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-native-table-delete writer-native-table-editing writer-table-navigation --workers=2 passed eight cases. Temporary Chrome override removed. Typecheck, scoped lint and git diff --check passed. Covers direct pagination, undo/redo, tracked changes guard, disabled history, moving into the first cell and protecting adjacent text.

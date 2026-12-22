---
id: "202612220057-EMT18Z"
title: "Align Calc Functions sidebar keyboard interaction with upstream"
result_summary: "Aligned Calc Functions tree keyboard selection, scrolling and search position with VCL."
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
  updated_at: "2026-12-22T00:57:06.826Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:01:49.351Z"
  updated_by: "CODER"
  note: "Verified 0e5b4fe7b with seven focused Calc tests and three actual Chrome cases including search, paging, focus and insertion. Build, lint, types and whitespace passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:01:49.845Z"
  updated_by: "EVALUATOR"
  note: "Calc Functions selection follows VCL tree and search navigation."
  evaluated_sha: "0e5b4fe7b5d75cb2afbcb22ad109de3bc1390ae6"
  blueprint_digest: "d682cb0503b62409870b4df111d2b38303dc45fc889c31c08e068ff7a5319cb1"
  evidence_refs:
    - ".agentplane/tasks/202612220057-EMT18Z/README.md"
    - ".agentplane/tasks/202612220057-EMT18Z/quality/20261222-010149845-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220057-EMT18Z/quality/20261222-010149845-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220057-EMT18Z/quality/20261222-010149845-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220057-EMT18Z/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/functions-sidebar.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-functions-sidebar.test.tsx"
  findings:
    - "New tests reproduced both missing travel paths and now pass, including SUM and SQRT insertion."
commit:
  hash: "0e5b4fe7b5d75cb2afbcb22ad109de3bc1390ae6"
  message: "🐛 EMT18Z code: align Calc Functions tree travel and search selection with VCL"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Functions tree keyboard travel, search focus and insertion."
  -
    author: "CODER"
    body: "Verified: Seven Calc tests, three Chrome workflows, typecheck, build, scoped lint and whitespace checks passed."
events:
  -
    type: "status"
    at: "2026-12-22T00:57:07.184Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Functions tree keyboard travel, search focus and insertion."
  -
    type: "verify"
    at: "2026-12-22T01:01:49.351Z"
    author: "CODER"
    state: "ok"
    note: "Verified 0e5b4fe7b with seven focused Calc tests and three actual Chrome cases including search, paging, focus and insertion. Build, lint, types and whitespace passed."
  -
    type: "status"
    at: "2026-12-22T01:02:58.130Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Seven Calc tests, three Chrome workflows, typecheck, build, scoped lint and whitespace checks passed."
doc_version: 3
doc_updated_at: "2026-12-22T01:02:58.131Z"
doc_updated_by: "CODER"
description: "Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows."
sections:
  Summary: |-
    Align Calc Functions sidebar keyboard interaction with upstream

    Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.
  Scope: |-
    - In scope: Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.
    - Out of scope: unrelated refactors not required for "Align Calc Functions sidebar keyboard interaction with upstream".
  Plan: "Check Calc Functions tree keyboard travel, search focus and insertion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScFunctionWin and native VCL handlers. Run targeted Calc sidebar tests and Chrome keyboard workflows. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:01:49.351Z — VERIFY — ok

    By: CODER

    Note: Verified 0e5b4fe7b with seven focused Calc tests and three actual Chrome cases including search, paging, focus and insertion. Build, lint, types and whitespace passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:01:48.708Z, excerpt_hash=sha256:91140dd8605862585057320c3cf7bbb390d52c7817786b98f0f4007d19a77042

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220057-EMT18Z/blueprint/resolved-snapshot.json
    - old_digest: d682cb0503b62409870b4df111d2b38303dc45fc889c31c08e068ff7a5319cb1
    - current_digest: d682cb0503b62409870b4df111d2b38303dc45fc889c31c08e068ff7a5319cb1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220057-EMT18Z

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220057-EMT18Z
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
  Findings: "Compared dwfunctr.cxx KeyInputHdl/DoEnter, weld/ItemView.cxx, salvtables.cxx and treelist/svimpbox.cxx. Before the change End failed to expand the last category and Chrome PageDown left row 6 unselected. Tree movement now uses visible lines for pages, model order for End, label rectangles for scroll and parent-relative indices for search. Ran npm run test:calc -- calc-functions-sidebar.test --maxWorkers=1 in apps/office (7 passed), scoped ESLint, npm run typecheck, vite build and playwright test --config apps/office/playwright.local.config.ts functions-sidebar.spec --workers=1 (3 passed, temporary Chrome override removed). Limited to connected catalog entries."
id_source: "generated"
---
## Summary

Align Calc Functions sidebar keyboard interaction with upstream

Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.

## Scope

- In scope: Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.
- Out of scope: unrelated refactors not required for "Align Calc Functions sidebar keyboard interaction with upstream".

## Plan

Check Calc Functions tree keyboard travel, search focus and insertion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScFunctionWin and native VCL handlers. Run targeted Calc sidebar tests and Chrome keyboard workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:01:49.351Z — VERIFY — ok

By: CODER

Note: Verified 0e5b4fe7b with seven focused Calc tests and three actual Chrome cases including search, paging, focus and insertion. Build, lint, types and whitespace passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:01:48.708Z, excerpt_hash=sha256:91140dd8605862585057320c3cf7bbb390d52c7817786b98f0f4007d19a77042

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220057-EMT18Z/blueprint/resolved-snapshot.json
- old_digest: d682cb0503b62409870b4df111d2b38303dc45fc889c31c08e068ff7a5319cb1
- current_digest: d682cb0503b62409870b4df111d2b38303dc45fc889c31c08e068ff7a5319cb1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220057-EMT18Z

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220057-EMT18Z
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

Compared dwfunctr.cxx KeyInputHdl/DoEnter, weld/ItemView.cxx, salvtables.cxx and treelist/svimpbox.cxx. Before the change End failed to expand the last category and Chrome PageDown left row 6 unselected. Tree movement now uses visible lines for pages, model order for End, label rectangles for scroll and parent-relative indices for search. Ran npm run test:calc -- calc-functions-sidebar.test --maxWorkers=1 in apps/office (7 passed), scoped ESLint, npm run typecheck, vite build and playwright test --config apps/office/playwright.local.config.ts functions-sidebar.spec --workers=1 (3 passed, temporary Chrome override removed). Limited to connected catalog entries.

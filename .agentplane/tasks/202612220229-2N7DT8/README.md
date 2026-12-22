---
id: "202612220229-2N7DT8"
title: "Audit shared undo and redo toolbar interactions"
result_summary: "Aligned the connected history menu and toolbar labels with active undo and redo comments."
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
  updated_at: "2026-12-22T02:29:39.710Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:39:58.271Z"
  updated_by: "CODER"
  note: "Verified 5acfbd3a6 with 944 focused unit cases, 15 Chrome toolbar cases, build, typecheck, lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:39:58.770Z"
  updated_by: "EVALUATOR"
  note: "Connected history labels follow the active stack."
  evaluated_sha: "5acfbd3a607c8eeda0bd6a2fa66f082986a73cca"
  blueprint_digest: "344843c633b2b4da4749a6f19b0b288dc8b514af3761fc2fdd56770583d1f714"
  evidence_refs:
    - ".agentplane/tasks/202612220229-2N7DT8/README.md"
    - ".agentplane/tasks/202612220229-2N7DT8/quality/20261222-023958770-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220229-2N7DT8/quality/20261222-023958770-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220229-2N7DT8/quality/20261222-023958770-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220229-2N7DT8/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-navigation.spec.ts"
    - "apps/office/src/sw/source/core/undo/undobj.test.ts"
  findings:
    - "The same Chrome cases that reproduced stale labels now pass through undo and redo."
commit:
  hash: "5acfbd3a607c8eeda0bd6a2fa66f082986a73cca"
  message: "🐛 2N7DT8 code: show live Writer and Calc undo and redo actions"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc undo and redo controls, history gestures and focus."
  -
    author: "CODER"
    body: "Verified: Writer and Calc undo and redo history labels passed focused unit and browser checks, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-22T02:29:40.072Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc undo and redo controls, history gestures and focus."
  -
    type: "verify"
    at: "2026-12-22T02:39:58.271Z"
    author: "CODER"
    state: "ok"
    note: "Verified 5acfbd3a6 with 944 focused unit cases, 15 Chrome toolbar cases, build, typecheck, lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T02:41:11.842Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer and Calc undo and redo history labels passed focused unit and browser checks, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-22T02:41:11.843Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs."
sections:
  Summary: |-
    Audit shared undo and redo toolbar interactions

    Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.
  Scope: |-
    - In scope: Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.
    - Out of scope: unrelated refactors not required for "Audit shared undo and redo toolbar interactions".
  Plan: "Check Writer and Calc undo and redo controls, history gestures and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace LibreOffice undo and redo toolbox controllers. Run targeted toolbar and history tests and Chrome UI checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:39:58.271Z — VERIFY — ok

    By: CODER

    Note: Verified 5acfbd3a6 with 944 focused unit cases, 15 Chrome toolbar cases, build, typecheck, lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:39:57.531Z, excerpt_hash=sha256:01cbd2ffe24a2963338a0c91eb7c8a457c4d9d8e043ee0a7c81dfe0d8690a783

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220229-2N7DT8/blueprint/resolved-snapshot.json
    - old_digest: 344843c633b2b4da4749a6f19b0b288dc8b514af3761fc2fdd56770583d1f714
    - current_digest: 344843c633b2b4da4749a6f19b0b288dc8b514af3761fc2fdd56770583d1f714
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220229-2N7DT8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220229-2N7DT8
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
  Findings: "SvxUndoRedoControl::statusChanged in svx/source/tbxctrls/lboxctrl.cxx takes quick help from the active slot. Writer wrtundo.cxx and Calc tabvwshb.cxx include the action comment. Both Chrome tests initially received plain Undo. The same tests now verify a visible Undo: Typing: “alpha” or Undo: Input tooltip and Edit menu, stack transitions and disabled labels. Writer uses the text grouping and shortening rules in unins.cxx, undel.cxx and undobj.cxx. No new history controls. From apps/office, npm run test:writer -- undobj.test native-table-traversal.test SwRewriter.native.test native-selected-insertion.test --maxWorkers=1 passed 916, npm run test:calc -- calc-view-controller.test calc-ref-conversion.test --maxWorkers=1 passed 18, npm run test:shared -- CommandToolbar.test CommandMenuBar.test --maxWorkers=1 passed 10. Writer undobj.test rerun passed 18. Vite build and Playwright toolbar-navigation.spec --workers=1 passed 15 in Chrome, both history cases passed again after rebuilding. Temporary Chrome config removed. Scoped eslint, typecheck and git diff --check passed."
id_source: "generated"
---
## Summary

Audit shared undo and redo toolbar interactions

Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.

## Scope

- In scope: Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.
- Out of scope: unrelated refactors not required for "Audit shared undo and redo toolbar interactions".

## Plan

Check Writer and Calc undo and redo controls, history gestures and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace LibreOffice undo and redo toolbox controllers. Run targeted toolbar and history tests and Chrome UI checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:39:58.271Z — VERIFY — ok

By: CODER

Note: Verified 5acfbd3a6 with 944 focused unit cases, 15 Chrome toolbar cases, build, typecheck, lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:39:57.531Z, excerpt_hash=sha256:01cbd2ffe24a2963338a0c91eb7c8a457c4d9d8e043ee0a7c81dfe0d8690a783

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220229-2N7DT8/blueprint/resolved-snapshot.json
- old_digest: 344843c633b2b4da4749a6f19b0b288dc8b514af3761fc2fdd56770583d1f714
- current_digest: 344843c633b2b4da4749a6f19b0b288dc8b514af3761fc2fdd56770583d1f714
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220229-2N7DT8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220229-2N7DT8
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

SvxUndoRedoControl::statusChanged in svx/source/tbxctrls/lboxctrl.cxx takes quick help from the active slot. Writer wrtundo.cxx and Calc tabvwshb.cxx include the action comment. Both Chrome tests initially received plain Undo. The same tests now verify a visible Undo: Typing: “alpha” or Undo: Input tooltip and Edit menu, stack transitions and disabled labels. Writer uses the text grouping and shortening rules in unins.cxx, undel.cxx and undobj.cxx. No new history controls. From apps/office, npm run test:writer -- undobj.test native-table-traversal.test SwRewriter.native.test native-selected-insertion.test --maxWorkers=1 passed 916, npm run test:calc -- calc-view-controller.test calc-ref-conversion.test --maxWorkers=1 passed 18, npm run test:shared -- CommandToolbar.test CommandMenuBar.test --maxWorkers=1 passed 10. Writer undobj.test rerun passed 18. Vite build and Playwright toolbar-navigation.spec --workers=1 passed 15 in Chrome, both history cases passed again after rebuilding. Temporary Chrome config removed. Scoped eslint, typecheck and git diff --check passed.

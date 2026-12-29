---
id: "202612290922-4XHBWR"
title: "Check whole Writer table selection membership and history across merged boundaries"
result_summary: "Retain merged cells in whole Writer table selection and formatting history"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T09:23:04.650Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T09:28:01.751Z"
  updated_by: "CODER"
  note: "Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T09:28:03.700Z"
  updated_by: "EVALUATOR"
  note: "Retain merged cells in whole Writer table selection and formatting history"
  evaluated_sha: "c4f2964b420b74cc0755d17cd33476ff4a453d6a"
  blueprint_digest: "a879947c090b1bca33316b2dbc30e715655561985dc676d3d92a9f461a6195c4"
  evidence_refs:
    - ".agentplane/tasks/202612290922-4XHBWR/README.md"
    - ".agentplane/tasks/202612290922-4XHBWR/quality/20261229-092803700-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290922-4XHBWR/quality/20261229-092803700-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290922-4XHBWR/quality/20261229-092803700-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290922-4XHBWR/blueprint/resolved-snapshot.json"
    - "c4f2964b420b74cc0755d17cd33476ff4a453d6a"
  findings:
    - "Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "c4f2964b420b74cc0755d17cd33476ff4a453d6a"
  message: "🐛 4XHBWR code: Retain merged cells in whole Writer table selection and formatting history"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer table selection and history across merged boundaries."
  -
    author: "CODER"
    body: "Verified: Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T09:23:06.351Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer table selection and history across merged boundaries."
  -
    type: "verify"
    at: "2026-12-29T09:28:01.751Z"
    author: "CODER"
    state: "ok"
    note: "Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T09:30:58.509Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T09:30:58.510Z"
doc_updated_by: "CODER"
description: "Audit visible and logical selection membership during table formatting and replay against pinned Writer. Fix verified omissions in existing commands."
sections:
  Summary: "Check Writer viewport on whole-table selection and history and table commands."
  Scope: "Writer cursor reveal, whole-table selection and history and existing table actions with focused tests."
  Plan: "Trace whole table membership and formatting through history, reproduce selection loss, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T09:28:01.751Z — VERIFY — ok

    By: CODER

    Note: Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:27:59.570Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290922-4XHBWR/blueprint/resolved-snapshot.json
    - old_digest: a879947c090b1bca33316b2dbc30e715655561985dc676d3d92a9f461a6195c4
    - current_digest: a879947c090b1bca33316b2dbc30e715655561985dc676d3d92a9f461a6195c4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290922-4XHBWR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290922-4XHBWR
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- native-select-all.test native-table-selection.test native-table-selection-commands.test native-table-selection-ownership.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-table-selection-commands.spec.ts writer-native-select-all.spec.ts -g "Select Table skips the last covered|selection endpoint after Select Table|native table selection menu|Select All keeps manual scrolling|Select All.*merged" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0
    Result: pass
    Evidence: Pinned SwFEShell::HasWholeTabSelection checks first and last section ownership. FN_TABLE_SELECT_ALL moves through visible content. Reconstructing membership solely from those endpoints selected only two of four logical boxes after a vertical merge. Chromium also missed the merged cell. Both now pass with complete formatting, undo, visible point and arrow travel. Unit checks include redo.
    Scope: Explicit whole-table selection membership and numeric history. Ordinary partial selection and Ctrl+A retain their own paths. Structural merge operations consuming PaM endpoints require separate review.
id_source: "generated"
---
## Summary

Check Writer viewport on whole-table selection and history and table commands.

## Scope

Writer cursor reveal, whole-table selection and history and existing table actions with focused tests.

## Plan

Trace whole table membership and formatting through history, reproduce selection loss, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T09:28:01.751Z — VERIFY — ok

By: CODER

Note: Passed 61 targeted Writer tests and 6 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:27:59.570Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290922-4XHBWR/blueprint/resolved-snapshot.json
- old_digest: a879947c090b1bca33316b2dbc30e715655561985dc676d3d92a9f461a6195c4
- current_digest: a879947c090b1bca33316b2dbc30e715655561985dc676d3d92a9f461a6195c4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290922-4XHBWR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290922-4XHBWR
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

Command: npm run test:writer -- native-select-all.test native-table-selection.test native-table-selection-commands.test native-table-selection-ownership.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-table-selection-commands.spec.ts writer-native-select-all.spec.ts -g "Select Table skips the last covered|selection endpoint after Select Table|native table selection menu|Select All keeps manual scrolling|Select All.*merged" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0
Result: pass
Evidence: Pinned SwFEShell::HasWholeTabSelection checks first and last section ownership. FN_TABLE_SELECT_ALL moves through visible content. Reconstructing membership solely from those endpoints selected only two of four logical boxes after a vertical merge. Chromium also missed the merged cell. Both now pass with complete formatting, undo, visible point and arrow travel. Unit checks include redo.
Scope: Explicit whole-table selection membership and numeric history. Ordinary partial selection and Ctrl+A retain their own paths. Structural merge operations consuming PaM endpoints require separate review.

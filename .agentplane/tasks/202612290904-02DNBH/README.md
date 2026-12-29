---
id: "202612290904-02DNBH"
title: "Audit Writer selection boundaries in merged and protected tables"
result_summary: "Resolve Writer Select Table endpoints through visible table content"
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
  updated_at: "2026-12-29T09:05:43.948Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T09:18:32.675Z"
  updated_by: "CODER"
  note: "Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T09:18:35.434Z"
  updated_by: "EVALUATOR"
  note: "Resolve Writer Select Table endpoints through visible table content"
  evaluated_sha: "f55410621c86bef09234094bede4dc48cb862dc8"
  blueprint_digest: "14bbb28ff57c2e4f855e7c879f26dd6e472a6aab2305da99ca3588b5b41a7399"
  evidence_refs:
    - ".agentplane/tasks/202612290904-02DNBH/README.md"
    - ".agentplane/tasks/202612290904-02DNBH/quality/20261229-091835434-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290904-02DNBH/quality/20261229-091835434-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290904-02DNBH/quality/20261229-091835434-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290904-02DNBH/blueprint/resolved-snapshot.json"
    - "f55410621c86bef09234094bede4dc48cb862dc8"
  findings:
    - "Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "f55410621c86bef09234094bede4dc48cb862dc8"
  message: "🐛 02DNBH code: Resolve Writer Select Table endpoints through visible table content"
comments:
  -
    author: "CODER"
    body: "Start: Check scrolling and focus across Writer table selection boundaries."
  -
    author: "CODER"
    body: "Verified: Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T09:05:50.299Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer table selection boundaries."
  -
    type: "verify"
    at: "2026-12-29T09:18:32.675Z"
    author: "CODER"
    state: "ok"
    note: "Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T09:21:53.544Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T09:21:53.545Z"
doc_updated_by: "CODER"
description: "Compare connected row and column selection with pinned table cursor rules. Verify and correct boundary handling and subsequent keyboard travel."
sections:
  Summary: "Check Writer viewport on merged and protected cell selection and table commands."
  Scope: "Writer cursor reveal, merged and protected cell selection and existing table actions with focused tests."
  Plan: "Trace native row and column selection, reproduce endpoint or travel mismatches, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T09:18:32.675Z — VERIFY — ok

    By: CODER

    Note: Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:18:29.818Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290904-02DNBH/blueprint/resolved-snapshot.json
    - old_digest: 14bbb28ff57c2e4f855e7c879f26dd6e472a6aab2305da99ca3588b5b41a7399
    - current_digest: 14bbb28ff57c2e4f855e7c879f26dd6e472a6aab2305da99ca3588b5b41a7399
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290904-02DNBH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290904-02DNBH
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-table-selection-commands.spec.ts writer-native-table-selection.spec.ts writer-native-table-tab.spec.ts -g "Select Table skips the last covered|Ctrl\+End skips the last covered|selection endpoint after Select Table|Select All keeps manual scrolling|native table selection menu|protects selected cells|protected final cell" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0
    Result: pass
    Evidence: FN_TABLE_SELECT_ALL in uibase/shells/tabsh.cxx uses GotoCurrTable twice. In core/crsr/trvltbl.cxx this skips nested tables and content without a layout frame. Native model tests reproduced wrong point indices 23 instead of 19 and 26 instead of 23. Both now pass, including cursor reuse and empty table rejection. Chromium verifies the endpoint before Left, subsequent typing and protected cell behavior.
    Scope: Existing Writer Select Table command. Contextual Select All remains independent. The default Writer ProtectedArea setting allows protected content navigation.
id_source: "generated"
---
## Summary

Check Writer viewport on merged and protected cell selection and table commands.

## Scope

Writer cursor reveal, merged and protected cell selection and existing table actions with focused tests.

## Plan

Trace native row and column selection, reproduce endpoint or travel mismatches, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T09:18:32.675Z — VERIFY — ok

By: CODER

Note: Passed 61 focused Writer tests and 8 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:18:29.818Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290904-02DNBH/blueprint/resolved-snapshot.json
- old_digest: 14bbb28ff57c2e4f855e7c879f26dd6e472a6aab2305da99ca3588b5b41a7399
- current_digest: 14bbb28ff57c2e4f855e7c879f26dd6e472a6aab2305da99ca3588b5b41a7399
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290904-02DNBH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290904-02DNBH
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
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-table-selection-commands.spec.ts writer-native-table-selection.spec.ts writer-native-table-tab.spec.ts -g "Select Table skips the last covered|Ctrl\+End skips the last covered|selection endpoint after Select Table|Select All keeps manual scrolling|native table selection menu|protects selected cells|protected final cell" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0
Result: pass
Evidence: FN_TABLE_SELECT_ALL in uibase/shells/tabsh.cxx uses GotoCurrTable twice. In core/crsr/trvltbl.cxx this skips nested tables and content without a layout frame. Native model tests reproduced wrong point indices 23 instead of 19 and 26 instead of 23. Both now pass, including cursor reuse and empty table rejection. Chromium verifies the endpoint before Left, subsequent typing and protected cell behavior.
Scope: Existing Writer Select Table command. Contextual Select All remains independent. The default Writer ProtectedArea setting allows protected content navigation.

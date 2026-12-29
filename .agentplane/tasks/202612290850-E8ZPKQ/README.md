---
id: "202612290850-E8ZPKQ"
title: "Audit Writer row and column sizing commands and cursor visibility"
result_summary: "Reveal the Writer cursor after row and column sizing commands and replay"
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
  updated_at: "2026-12-29T08:50:29.788Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T08:55:13.457Z"
  updated_by: "CODER"
  note: "Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T08:55:13.987Z"
  updated_by: "EVALUATOR"
  note: "Reveal the Writer cursor after row and column sizing commands and replay"
  evaluated_sha: "7adf58a088b6913febbd39c8d1101d772f39c25c"
  blueprint_digest: "2039c3a61c0446c37f00dd36f655e16ca768c745202ef9dcfe2b892662d2a84c"
  evidence_refs:
    - ".agentplane/tasks/202612290850-E8ZPKQ/README.md"
    - ".agentplane/tasks/202612290850-E8ZPKQ/quality/20261229-085513987-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290850-E8ZPKQ/quality/20261229-085513987-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290850-E8ZPKQ/quality/20261229-085513987-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290850-E8ZPKQ/blueprint/resolved-snapshot.json"
    - "7adf58a088b6913febbd39c8d1101d772f39c25c"
  findings:
    - "Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "7adf58a088b6913febbd39c8d1101d772f39c25c"
  message: "🐛 E8ZPKQ code: Reveal the Writer cursor after row and column sizing commands and replay"
comments:
  -
    author: "CODER"
    body: "Start: Check scrolling and focus across Writer row and column sizing."
  -
    author: "CODER"
    body: "Verified: Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T08:50:30.214Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer row and column sizing."
  -
    type: "verify"
    at: "2026-12-29T08:55:13.457Z"
    author: "CODER"
    state: "ok"
    note: "Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T08:56:24.997Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T08:56:24.997Z"
doc_updated_by: "CODER"
description: "Compare connected sizing commands with pinned Writer, correct action and history behavior without changing pointer resizing."
sections:
  Summary: "Check Writer viewport on row and column sizing and table commands."
  Scope: "Writer cursor reveal, row and column sizing and existing table actions with focused tests."
  Plan: "Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T08:55:13.457Z — VERIFY — ok

    By: CODER

    Note: Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:55:12.795Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290850-E8ZPKQ/blueprint/resolved-snapshot.json
    - old_digest: 2039c3a61c0446c37f00dd36f655e16ca768c745202ef9dcfe2b892662d2a84c
    - current_digest: 2039c3a61c0446c37f00dd36f655e16ca768c745202ef9dcfe2b892662d2a84c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290850-E8ZPKQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290850-E8ZPKQ
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-cursor-reveal.test native-table-column-drag.test native-table-row-drag.test native-row-height-owner-history.test native-row-balancing.test native-column-width-dialog.test native-row-height-dialog.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-row-balancing.spec.ts writer-native-row-height-dialog.spec.ts writer-column-width-dialog.spec.ts -g "after (Row Height|Column Width)|after table alignment and history|after border changes and history|nested table permits border resizing|Row Height|Column Width|balanc|optimal" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/uibase/docvw/native-table-row-drag.test.ts --max-warnings 0
    Result: pass
    Evidence: SwFEShell::SetTabCols, SetRowHeight and BalanceRowHeight in core/frmedt/fetab.cxx end the action, while uibase/uiview/viewtab.cxx locks the view during mouse resizing. Before the fix both metric dialogs changed the actual cell dimensions but Chromium measured zero intersection for the active text. Now both commands and their undo and redo reveal the current row after manual scrolling. Row and column drag history retains the format revision.
    Scope: Existing row height, balancing, column width and keyboard sizing operations and their attribute history. No new UI or changes to dialog workflow.
id_source: "generated"
---
## Summary

Check Writer viewport on row and column sizing and table commands.

## Scope

Writer cursor reveal, row and column sizing and existing table actions with focused tests.

## Plan

Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T08:55:13.457Z — VERIFY — ok

By: CODER

Note: Passed 80 focused Writer tests, 19 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:55:12.795Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290850-E8ZPKQ/blueprint/resolved-snapshot.json
- old_digest: 2039c3a61c0446c37f00dd36f655e16ca768c745202ef9dcfe2b892662d2a84c
- current_digest: 2039c3a61c0446c37f00dd36f655e16ca768c745202ef9dcfe2b892662d2a84c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290850-E8ZPKQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290850-E8ZPKQ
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

Command: npm run test:writer -- writer-cursor-reveal.test native-table-column-drag.test native-table-row-drag.test native-row-height-owner-history.test native-row-balancing.test native-column-width-dialog.test native-row-height-dialog.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-row-balancing.spec.ts writer-native-row-height-dialog.spec.ts writer-column-width-dialog.spec.ts -g "after (Row Height|Column Width)|after table alignment and history|after border changes and history|nested table permits border resizing|Row Height|Column Width|balanc|optimal" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/undo/undobj.ts apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/uibase/docvw/native-table-row-drag.test.ts --max-warnings 0
Result: pass
Evidence: SwFEShell::SetTabCols, SetRowHeight and BalanceRowHeight in core/frmedt/fetab.cxx end the action, while uibase/uiview/viewtab.cxx locks the view during mouse resizing. Before the fix both metric dialogs changed the actual cell dimensions but Chromium measured zero intersection for the active text. Now both commands and their undo and redo reveal the current row after manual scrolling. Row and column drag history retains the format revision.
Scope: Existing row height, balancing, column width and keyboard sizing operations and their attribute history. No new UI or changes to dialog workflow.

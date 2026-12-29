---
id: "202612290931-0QQE98"
title: "Audit Writer merge of whole selections with existing spans"
result_summary: "Merge the full Writer table across covered corners and replay the logical range"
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
  updated_at: "2026-12-29T09:31:51.371Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T09:36:16.673Z"
  updated_by: "CODER"
  note: "Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T09:36:17.509Z"
  updated_by: "EVALUATOR"
  note: "Merge the full Writer table across covered corners and replay the logical range"
  evaluated_sha: "2e18d7550d9a3dc1eb1a1c75e897596ba62c1373"
  blueprint_digest: "c2120de2ccc831a810f4cf98d99aa925912d573e5e30dc9f7314e226a5717793"
  evidence_refs:
    - ".agentplane/tasks/202612290931-0QQE98/README.md"
    - ".agentplane/tasks/202612290931-0QQE98/quality/20261229-093617509-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290931-0QQE98/quality/20261229-093617509-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290931-0QQE98/quality/20261229-093617509-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290931-0QQE98/blueprint/resolved-snapshot.json"
    - "2e18d7550d9a3dc1eb1a1c75e897596ba62c1373"
  findings:
    - "Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "2e18d7550d9a3dc1eb1a1c75e897596ba62c1373"
  message: "🐛 0QQE98 code: Merge the full Writer table across covered corners and replay the logical range"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer merge and history across existing spans."
  -
    author: "CODER"
    body: "Verified: Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T09:31:51.766Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer merge and history across existing spans."
  -
    type: "verify"
    at: "2026-12-29T09:36:16.673Z"
    author: "CODER"
    state: "ok"
    note: "Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T09:37:55.423Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T09:37:55.424Z"
doc_updated_by: "CODER"
description: "Check merge membership, content, undo and redo in existing Writer table commands. Correct verified mismatches while retaining partial selection behavior."
sections:
  Summary: "Check Writer merge across existing spans."
  Scope: "Writer merge selection, content and history with focused tests."
  Plan: "Trace selected cell boundaries into merge, verify content and replay, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T09:36:16.673Z — VERIFY — ok

    By: CODER

    Note: Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:36:15.676Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290931-0QQE98/blueprint/resolved-snapshot.json
    - old_digest: c2120de2ccc831a810f4cf98d99aa925912d573e5e30dc9f7314e226a5717793
    - current_digest: c2120de2ccc831a810f4cf98d99aa925912d573e5e30dc9f7314e226a5717793
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290931-0QQE98

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290931-0QQE98
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- native-merge-cells.test native-select-all.test native-table-selection-ownership.test native-table-flow-controls.test --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-select-all.spec.ts writer-native-table-paste.spec.ts -g "merges the entire table|Select Table skips the last covered|Select All reaches outer text|nested merged row|merge.*paste|paste.*merge" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/docnode/ndtbl.ts apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/docnode/ndtbl.ts apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: SwFEShell::MergeTab forwards the table cursor to SwDoc::MergeTable and SwTable::CollectBoxSelection computes the merge rectangle. Before correction a 2x2 table with a vertical merge on the right retained two boxes after Select Table and Merge Cells. The logical whole range now yields one cell with four original paragraphs in order across two undo and redo cycles. Chromium verifies visible content, selection, original span and replay.
    Scope: Explicit Writer whole-table merge and history. Partial selections retain the ordinary range path.
id_source: "generated"
---
## Summary

Check Writer merge across existing spans.

## Scope

Writer merge selection, content and history with focused tests.

## Plan

Trace selected cell boundaries into merge, verify content and replay, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T09:36:16.673Z — VERIFY — ok

By: CODER

Note: Passed 46 targeted Writer tests, 6 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:36:15.676Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290931-0QQE98/blueprint/resolved-snapshot.json
- old_digest: c2120de2ccc831a810f4cf98d99aa925912d573e5e30dc9f7314e226a5717793
- current_digest: c2120de2ccc831a810f4cf98d99aa925912d573e5e30dc9f7314e226a5717793
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290931-0QQE98

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290931-0QQE98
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

Command: npm run test:writer -- native-merge-cells.test native-select-all.test native-table-selection-ownership.test native-table-flow-controls.test --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-select-all.spec.ts writer-native-table-paste.spec.ts -g "merges the entire table|Select Table skips the last covered|Select All reaches outer text|nested merged row|merge.*paste|paste.*merge" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/docnode/ndtbl.ts apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/docnode/ndtbl.ts apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: SwFEShell::MergeTab forwards the table cursor to SwDoc::MergeTable and SwTable::CollectBoxSelection computes the merge rectangle. Before correction a 2x2 table with a vertical merge on the right retained two boxes after Select Table and Merge Cells. The logical whole range now yields one cell with four original paragraphs in order across two undo and redo cycles. Chromium verifies visible content, selection, original span and replay.
Scope: Explicit Writer whole-table merge and history. Partial selections retain the ordinary range path.

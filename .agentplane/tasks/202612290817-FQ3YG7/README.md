---
id: "202612290817-FQ3YG7"
title: "Audit Calc arrow movement and selection at merged and hidden cells"
result_summary: "Walk Calc merge flags by attribute runs during cursor and selection travel"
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
  updated_at: "2026-12-29T08:18:00.706Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T08:24:46.303Z"
  updated_by: "CODER"
  note: "Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T08:24:48.014Z"
  updated_by: "EVALUATOR"
  note: "Walk Calc merge flags by attribute runs during cursor and selection travel"
  evaluated_sha: "3dd66f347b418659e719276b010417eba19b881e"
  blueprint_digest: "aaf2d63f15c2dfcefb3187f27a1a0e6ae4adc4238c7ce1c747e9312a1c09aeae"
  evidence_refs:
    - ".agentplane/tasks/202612290817-FQ3YG7/README.md"
    - ".agentplane/tasks/202612290817-FQ3YG7/quality/20261229-082448014-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290817-FQ3YG7/quality/20261229-082448014-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290817-FQ3YG7/quality/20261229-082448014-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290817-FQ3YG7/blueprint/resolved-snapshot.json"
    - "3dd66f347b418659e719276b010417eba19b881e"
  findings:
    - "Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "3dd66f347b418659e719276b010417eba19b881e"
  message: "🐛 FQ3YG7 code: Walk Calc merge flags by attribute runs during cursor and selection travel"
comments:
  -
    author: "CODER"
    body: "Start: Trace merged and hidden cell travel against pinned Calc sources."
  -
    author: "CODER"
    body: "Verified: Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T08:18:01.936Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace merged and hidden cell travel against pinned Calc sources."
  -
    type: "verify"
    at: "2026-12-29T08:24:46.303Z"
    author: "CODER"
    state: "ok"
    note: "Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T08:27:27.225Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T08:27:27.227Z"
doc_updated_by: "CODER"
description: "Compare connected Calc cursor movement with the pinned ScTabView implementation, repair confirmed discrepancies and add targeted regression coverage."
sections:
  Summary: "Compare Calc cursor and selection travel near merges and hidden cells."
  Scope: "Connected Calc keyboard navigation and selection, plus focused regression tests."
  Plan: "Trace arrow and Shift navigation through merged or hidden cells. Reproduce verified differences from the native view, correct them and test retained coordinates and selection."
  Verify Steps: "Compare pinned Calc traversal sources, run targeted Calc tests and scoped ESLint, then git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T08:24:46.303Z — VERIFY — ok

    By: CODER

    Note: Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:24:44.476Z, excerpt_hash=sha256:5956f0baec4c79e49f0955e9cf90cefe073e7798adf45dbc709ae4c2df807d94

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290817-FQ3YG7/blueprint/resolved-snapshot.json
    - old_digest: aaf2d63f15c2dfcefb3187f27a1a0e6ae4adc4238c7ce1c747e9312a1c09aeae
    - current_digest: aaf2d63f15c2dfcefb3187f27a1a0e6ae4adc4238c7ce1c747e9312a1c09aeae
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290817-FQ3YG7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290817-FQ3YG7
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert scoped implementation commit and rerun targeted checks."
  Findings: |-
    Command: npm run test:calc -- tabview2-protection.test merge-cells.test merge-refresh.test calc-page-cursor.test calc-cell-selection.test --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/cell-selection.spec.ts calc/protected-travel.spec.ts -g "restores the incoming axis|moving Shift endpoint|traverses only permitted" --timeout=120000
    Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/source/core/data/{documen3,document10}.ts src/sc/source/ui/view/{tabview2,tabview2-protection.test}.ts --max-warnings 0)
    Result: pass
    Evidence: Compared ScTabView::SkipCursorHorizontal, ExpandBlock, moveRefByCell and ScDocument::ExtendOverlapped in pinned tabview2.cxx and document.cxx. The 8192-row tests previously measured 24580 and 24544 single-cell pattern reads. The tests now bound those reads below 64 and 32 respectively, preserving C2 to A8193 return travel, Shift contraction and the widest merge anchor.
    Scope: Existing Calc merge traversal and selection boundaries. No change to the expected addresses and no full suite.
id_source: "generated"
---
## Summary

Compare Calc cursor and selection travel near merges and hidden cells.

## Scope

Connected Calc keyboard navigation and selection, plus focused regression tests.

## Plan

Trace arrow and Shift navigation through merged or hidden cells. Reproduce verified differences from the native view, correct them and test retained coordinates and selection.

## Verify Steps

Compare pinned Calc traversal sources, run targeted Calc tests and scoped ESLint, then git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T08:24:46.303Z — VERIFY — ok

By: CODER

Note: Passed 78 focused Calc tests and three Chromium keyboard scenarios, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:24:44.476Z, excerpt_hash=sha256:5956f0baec4c79e49f0955e9cf90cefe073e7798adf45dbc709ae4c2df807d94

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290817-FQ3YG7/blueprint/resolved-snapshot.json
- old_digest: aaf2d63f15c2dfcefb3187f27a1a0e6ae4adc4238c7ce1c747e9312a1c09aeae
- current_digest: aaf2d63f15c2dfcefb3187f27a1a0e6ae4adc4238c7ce1c747e9312a1c09aeae
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290817-FQ3YG7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290817-FQ3YG7
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert scoped implementation commit and rerun targeted checks.

## Findings

Command: npm run test:calc -- tabview2-protection.test merge-cells.test merge-refresh.test calc-page-cursor.test calc-cell-selection.test --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/cell-selection.spec.ts calc/protected-travel.spec.ts -g "restores the incoming axis|moving Shift endpoint|traverses only permitted" --timeout=120000
Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/source/core/data/{documen3,document10}.ts src/sc/source/ui/view/{tabview2,tabview2-protection.test}.ts --max-warnings 0)
Result: pass
Evidence: Compared ScTabView::SkipCursorHorizontal, ExpandBlock, moveRefByCell and ScDocument::ExtendOverlapped in pinned tabview2.cxx and document.cxx. The 8192-row tests previously measured 24580 and 24544 single-cell pattern reads. The tests now bound those reads below 64 and 32 respectively, preserving C2 to A8193 return travel, Shift contraction and the widest merge anchor.
Scope: Existing Calc merge traversal and selection boundaries. No change to the expected addresses and no full suite.

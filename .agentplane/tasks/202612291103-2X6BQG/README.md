---
id: "202612291103-2X6BQG"
title: "Align Calc formula reference boundary tracking with upstream"
result_summary: "Paint Calc reference edges across hidden rows and columns"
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
  updated_at: "2026-12-29T11:04:04.974Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:08:01.553Z"
  updated_by: "CODER"
  note: "Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:08:02.205Z"
  updated_by: "EVALUATOR"
  note: "Paint Calc reference edges across hidden rows and columns"
  evaluated_sha: "0708b0224bec511d1bbc63d84b0be170b9349de0"
  blueprint_digest: "ac0718a2085d69bf04b9ab7d830dbc3036b7b2fcebbf0a96c1679fe99fa7916a"
  evidence_refs:
    - ".agentplane/tasks/202612291103-2X6BQG/README.md"
    - ".agentplane/tasks/202612291103-2X6BQG/quality/20261229-110802205-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291103-2X6BQG/quality/20261229-110802205-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291103-2X6BQG/quality/20261229-110802205-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291103-2X6BQG/blueprint/resolved-snapshot.json"
    - "0708b0224bec511d1bbc63d84b0be170b9349de0"
  findings:
    - "Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "0708b0224bec511d1bbc63d84b0be170b9349de0"
  message: "🐛 2X6BQG code: Paint Calc reference edges across hidden rows and columns"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct reference boundary tracking in existing Calc drags."
  -
    author: "CODER"
    body: "Verified: Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:04:05.348Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct reference boundary tracking in existing Calc drags."
  -
    type: "verify"
    at: "2026-12-29T11:08:01.553Z"
    author: "CODER"
    state: "ok"
    note: "Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:09:53.032Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:09:53.035Z"
doc_updated_by: "CODER"
description: "Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release."
sections:
  Summary: |-
    Align Calc formula reference boundary tracking with upstream

    Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.
  Scope: |-
    - In scope: Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.
    - Out of scope: unrelated refactors not required for "Align Calc formula reference boundary tracking with upstream".
  Plan: "Compare reference boundary transitions to pinned Calc, reproduce discrepancies in targeted tests, fix existing pointer tracking, run targeted checks and close."
  Verify Steps: |-
    1. Compare pointer transitions with pinned Calc grid source.
    2. Run targeted Calc range finder tests including a reference boundary regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:08:01.553Z — VERIFY — ok

    By: CODER

    Note: Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:08:00.730Z, excerpt_hash=sha256:4e64459f5c365b7bc26cf785d84480d870034a68da03dde72eff0e0f1c841855

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291103-2X6BQG/blueprint/resolved-snapshot.json
    - old_digest: ac0718a2085d69bf04b9ab7d830dbc3036b7b2fcebbf0a96c1679fe99fa7916a
    - current_digest: ac0718a2085d69bf04b9ab7d830dbc3036b7b2fcebbf0a96c1679fe99fa7916a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291103-2X6BQG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291103-2X6BQG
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
  Findings: |-
    Command: cd apps/office && npm run test:calc -- calc-range-finder.test calc-formula-pointing.test inputhdl.rangefinder.test calc-pointer-selection.test calc-merge-cells.test column-geometry.test calc-pane-commands.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts
    Result: pass
    Evidence: Pinned gridwin.cxx HitRangeFinder and RFMouseMove keep logical endpoints through release. gridwin4.cxx uses output.cxx DrawRefMark for both reference paths, skipping collapsed marks and painting hidden endpoints at the visible boundary. Before correction two mounted tests showed stray collapsed outlines and missing handles. Two more showed missing leading edges during whole-axis input. Regressions verify reversed drag release, unchanged full references and mirrored layout. Moved the shared geometry helper to calc-grid-axis.ts to satisfy React Fast Refresh.
    Scope: Existing Calc range finder and live reference painting. No changes to formula parsing or workbook contents.
id_source: "generated"
---
## Summary

Align Calc formula reference boundary tracking with upstream

Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.

## Scope

- In scope: Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.
- Out of scope: unrelated refactors not required for "Align Calc formula reference boundary tracking with upstream".

## Plan

Compare reference boundary transitions to pinned Calc, reproduce discrepancies in targeted tests, fix existing pointer tracking, run targeted checks and close.

## Verify Steps

1. Compare pointer transitions with pinned Calc grid source.
2. Run targeted Calc range finder tests including a reference boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:08:01.553Z — VERIFY — ok

By: CODER

Note: Passed 41 targeted Calc tests across 7 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:08:00.730Z, excerpt_hash=sha256:4e64459f5c365b7bc26cf785d84480d870034a68da03dde72eff0e0f1c841855

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291103-2X6BQG/blueprint/resolved-snapshot.json
- old_digest: ac0718a2085d69bf04b9ab7d830dbc3036b7b2fcebbf0a96c1679fe99fa7916a
- current_digest: ac0718a2085d69bf04b9ab7d830dbc3036b7b2fcebbf0a96c1679fe99fa7916a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291103-2X6BQG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291103-2X6BQG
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

Command: cd apps/office && npm run test:calc -- calc-range-finder.test calc-formula-pointing.test inputhdl.rangefinder.test calc-pointer-selection.test calc-merge-cells.test column-geometry.test calc-pane-commands.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScRangeFinderOverlay.tsx apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScGridVisualAids.tsx apps/office/src/sc/browser/presentation/calc-formula-pointing.test.tsx apps/office/src/sc/browser/presentation/calc-grid-axis.ts
Result: pass
Evidence: Pinned gridwin.cxx HitRangeFinder and RFMouseMove keep logical endpoints through release. gridwin4.cxx uses output.cxx DrawRefMark for both reference paths, skipping collapsed marks and painting hidden endpoints at the visible boundary. Before correction two mounted tests showed stray collapsed outlines and missing handles. Two more showed missing leading edges during whole-axis input. Regressions verify reversed drag release, unchanged full references and mirrored layout. Moved the shared geometry helper to calc-grid-axis.ts to satisfy React Fast Refresh.
Scope: Existing Calc range finder and live reference painting. No changes to formula parsing or workbook contents.

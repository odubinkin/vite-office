---
id: "202612212322-NQ9H4A"
title: "Audit Calc block traversal across hidden and populated cells"
result_summary: "Optimized Calc block extension across visible rows and hidden runs while preserving selection rules."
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
  updated_at: "2026-12-21T23:22:26.961Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:25:48.521Z"
  updated_by: "CODER"
  note: "Verified 8e087bdd3 via 24 Calc unit checks, 3 targeted Chrome scenarios, scoped lint, typecheck, build and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:25:49.013Z"
  updated_by: "EVALUATOR"
  note: "Calc range extension uses bounded visibility and protection lookups for long selections."
  evaluated_sha: "8e087bdd3044a97e04a8b11492897f46d9c2426d"
  blueprint_digest: "556435a1af91a38161633a156754d3d7c68356fd59e39f54ec2fe0e543c8904c"
  evidence_refs:
    - ".agentplane/tasks/202612212322-NQ9H4A/README.md"
    - ".agentplane/tasks/202612212322-NQ9H4A/quality/20261221-232549013-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212322-NQ9H4A/quality/20261221-232549013-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212322-NQ9H4A/quality/20261221-232549013-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212322-NQ9H4A/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/source/ui/view/tabview2-protection.test.ts"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
  findings:
    - "Preserves hidden run overshoot, protected visible stops and actual data endpoints in the covered cases."
commit:
  hash: "8e087bdd3044a97e04a8b11492897f46d9c2426d"
  message: "⚡ NQ9H4A code: traverse Calc selection spans by visibility and protection runs"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc modified arrow navigation and range extension across hidden and populated cells."
  -
    author: "CODER"
    body: "Verified: Verified actual sheet endpoints and visibility lookup bounds in 24 unit checks, 3 Chrome cases, typecheck and scoped lint."
events:
  -
    type: "status"
    at: "2026-12-21T23:22:27.317Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc modified arrow navigation and range extension across hidden and populated cells."
  -
    type: "verify"
    at: "2026-12-21T23:25:48.521Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8e087bdd3 via 24 Calc unit checks, 3 targeted Chrome scenarios, scoped lint, typecheck, build and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T23:26:43.391Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified actual sheet endpoints and visibility lookup bounds in 24 unit checks, 3 Chrome cases, typecheck and scoped lint."
doc_version: 3
doc_updated_at: "2026-12-21T23:26:43.391Z"
doc_updated_by: "CODER"
description: "Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions."
sections:
  Summary: |-
    Audit Calc block traversal across hidden and populated cells

    Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.
  Scope: |-
    - In scope: Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Calc block traversal across hidden and populated cells".
  Plan: "Check Calc modified arrow navigation and range extension across hidden and populated cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc MoveCursorArea and FindAreaPos upstream handlers. Run targeted Calc cursor unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:25:48.521Z — VERIFY — ok

    By: CODER

    Note: Verified 8e087bdd3 via 24 Calc unit checks, 3 targeted Chrome scenarios, scoped lint, typecheck, build and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:25:47.928Z, excerpt_hash=sha256:8af78e89234fbfaacc0ce893245d9da0f8a9bb8a347060279ba58e9882381199

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212322-NQ9H4A/blueprint/resolved-snapshot.json
    - old_digest: 556435a1af91a38161633a156754d3d7c68356fd59e39f54ec2fe0e543c8904c
    - current_digest: 556435a1af91a38161633a156754d3d7c68356fd59e39f54ec2fe0e543c8904c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212322-NQ9H4A

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212322-NQ9H4A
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
  Findings: "Traced sc/source/core/data/table1.cxx FindAreaPos and column2.cxx FindDataAreaPos through tabview2.cxx GetAreaMoveEndPosition, ExpandBlock, moveCursorByProtRule and tabview3.cxx MoveCursorArea. Visible data boundaries in the tested cases already matched. Local extension repeatedly crossed the JS visibility and protection layers per cell, with 14942 RowHidden calls for four protected motions. Now fewer than 24 calls suffice at identical endpoints. Added both unrestricted full axes and hidden partial targets. Ran npm run test:calc -- tabview2-protection.test table1.cursor.test tabview3.test --maxWorkers=1 (24 passed), Vite build, Playwright calc/cell-selection.spec calc/formula-pointing.spec -g 'moving Shift endpoint|formula reference endpoint|formula endpoint while' (3 passed, temporary Chrome configuration removed), scoped ESLint and Prettier, npm run typecheck and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Calc block traversal across hidden and populated cells

Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.

## Scope

- In scope: Compare connected Calc modified arrow movement and extension with upstream data boundaries, repair mismatches and exercise focused regressions.
- Out of scope: unrelated refactors not required for "Audit Calc block traversal across hidden and populated cells".

## Plan

Check Calc modified arrow navigation and range extension across hidden and populated cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc MoveCursorArea and FindAreaPos upstream handlers. Run targeted Calc cursor unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:25:48.521Z — VERIFY — ok

By: CODER

Note: Verified 8e087bdd3 via 24 Calc unit checks, 3 targeted Chrome scenarios, scoped lint, typecheck, build and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:25:47.928Z, excerpt_hash=sha256:8af78e89234fbfaacc0ce893245d9da0f8a9bb8a347060279ba58e9882381199

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212322-NQ9H4A/blueprint/resolved-snapshot.json
- old_digest: 556435a1af91a38161633a156754d3d7c68356fd59e39f54ec2fe0e543c8904c
- current_digest: 556435a1af91a38161633a156754d3d7c68356fd59e39f54ec2fe0e543c8904c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212322-NQ9H4A

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212322-NQ9H4A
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

Traced sc/source/core/data/table1.cxx FindAreaPos and column2.cxx FindDataAreaPos through tabview2.cxx GetAreaMoveEndPosition, ExpandBlock, moveCursorByProtRule and tabview3.cxx MoveCursorArea. Visible data boundaries in the tested cases already matched. Local extension repeatedly crossed the JS visibility and protection layers per cell, with 14942 RowHidden calls for four protected motions. Now fewer than 24 calls suffice at identical endpoints. Added both unrestricted full axes and hidden partial targets. Ran npm run test:calc -- tabview2-protection.test table1.cursor.test tabview3.test --maxWorkers=1 (24 passed), Vite build, Playwright calc/cell-selection.spec calc/formula-pointing.spec -g 'moving Shift endpoint|formula reference endpoint|formula endpoint while' (3 passed, temporary Chrome configuration removed), scoped ESLint and Prettier, npm run typecheck and git diff --cached --check.

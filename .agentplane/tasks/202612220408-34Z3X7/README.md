---
id: "202612220408-34Z3X7"
title: "Align connected Writer list controls and selection state"
result_summary: "Aligned Writer list paragraph margin transfer and label affinity on removal with the upstream shell."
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
  updated_at: "2026-12-22T04:08:21.781Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:13:55.948Z"
  updated_by: "CODER"
  note: "Verified 9819e7ec9 with 90 focused Writer checks, 8 Chrome cases, scoped lint, typecheck, build and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:13:56.446Z"
  updated_by: "EVALUATOR"
  note: "Resolved Writer paragraph margin survives list creation and switching."
  evaluated_sha: "9819e7ec9c8019371fb2b43521a075c55b3d990d"
  blueprint_digest: "4338e7377243103433c12f63e185ecdaafaa31006b4d043fc2269139e27ff02c"
  evidence_refs:
    - ".agentplane/tasks/202612220408-34Z3X7/README.md"
    - ".agentplane/tasks/202612220408-34Z3X7/quality/20261222-041356446-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220408-34Z3X7/quality/20261222-041356446-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220408-34Z3X7/quality/20261222-041356446-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220408-34Z3X7/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-lists.spec.ts"
    - "apps/office/src/sw/source/uibase/docvw/native-list-enter.test.ts"
  findings:
    - "Browser and table cell checks cover marker geometry, continuation, neighboring cell isolation, history and label affinity."
commit:
  hash: "9819e7ec9c8019371fb2b43521a075c55b3d990d"
  message: "🐛 34Z3X7 code: carry Writer paragraph indentation into new lists"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer list toggle state and selected paragraph behavior."
  -
    author: "CODER"
    body: "Verified: The reproduced margin losses passed for both list families in cells and in Chrome. All 90 targeted unit and 8 browser checks, lint, build and typecheck passed."
events:
  -
    type: "status"
    at: "2026-12-22T04:08:22.139Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer list toggle state and selected paragraph behavior."
  -
    type: "verify"
    at: "2026-12-22T04:13:55.948Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9819e7ec9 with 90 focused Writer checks, 8 Chrome cases, scoped lint, typecheck, build and whitespace validation."
  -
    type: "status"
    at: "2026-12-22T04:15:06.894Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: The reproduced margin losses passed for both list families in cells and in Chrome. All 90 targeted unit and 8 browser checks, lint, build and typecheck passed."
doc_version: 3
doc_updated_at: "2026-12-22T04:15:06.894Z"
doc_updated_by: "CODER"
description: "Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope."
sections:
  Summary: |-
    Align connected Writer list controls and selection state

    Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.
  Scope: |-
    - In scope: Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.
    - Out of scope: unrelated refactors not required for "Align connected Writer list controls and selection state".
  Plan: "Check Writer list toggle state and selected paragraph behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer list slots, shell state and toolbar controllers. Run targeted Writer unit and browser checks for connected list controls. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:13:55.948Z — VERIFY — ok

    By: CODER

    Note: Verified 9819e7ec9 with 90 focused Writer checks, 8 Chrome cases, scoped lint, typecheck, build and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:13:55.291Z, excerpt_hash=sha256:b4c22edd1da84118712dc6ce008377be2d0696a99683b5593ad4aec158653d05

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220408-34Z3X7/blueprint/resolved-snapshot.json
    - old_digest: 4338e7377243103433c12f63e185ecdaafaa31006b4d043fc2269139e27ff02c
    - current_digest: 4338e7377243103433c12f63e185ecdaafaa31006b4d043fc2269139e27ff02c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220408-34Z3X7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220408-34Z3X7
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
  Findings: "Traced txtnum.cxx, textsh1.cxx, SwWrtShell::NumOrBulletOn/Off and SwTextNode::GetAdditionalIndentForStartingNewList. The Chrome marker began at 18pt instead of 74.7pt. Both table-cell unit cases received 720 instead of 1320 twips. Transfer the resolved outer margin to all new list levels, with compensation for a previous marker, retain continuation geometry and clear label affinity on removal. The list manager already registers a fresh default list. Verified npm run test:writer -- native-list-enter.test textsh1.test native-cell-list-enter.test native-list-context.test native-label-affinity.test native-cell-list-level.test native-list-tab.test --maxWorkers=1 (90 checks) and 8 Chrome cases in writer-lists, writer-table-row-lists, writer-cell-list-continue, native-label-affinity. Vite build, npm run typecheck, scoped ESLint and staged whitespace validation passed. Temporary browser config removed. Literal spaces and tabs at paragraph start require separate text deletion and measurement work."
id_source: "generated"
---
## Summary

Align connected Writer list controls and selection state

Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.

## Scope

- In scope: Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.
- Out of scope: unrelated refactors not required for "Align connected Writer list controls and selection state".

## Plan

Check Writer list toggle state and selected paragraph behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer list slots, shell state and toolbar controllers. Run targeted Writer unit and browser checks for connected list controls. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:13:55.948Z — VERIFY — ok

By: CODER

Note: Verified 9819e7ec9 with 90 focused Writer checks, 8 Chrome cases, scoped lint, typecheck, build and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:13:55.291Z, excerpt_hash=sha256:b4c22edd1da84118712dc6ce008377be2d0696a99683b5593ad4aec158653d05

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220408-34Z3X7/blueprint/resolved-snapshot.json
- old_digest: 4338e7377243103433c12f63e185ecdaafaa31006b4d043fc2269139e27ff02c
- current_digest: 4338e7377243103433c12f63e185ecdaafaa31006b4d043fc2269139e27ff02c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220408-34Z3X7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220408-34Z3X7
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

Traced txtnum.cxx, textsh1.cxx, SwWrtShell::NumOrBulletOn/Off and SwTextNode::GetAdditionalIndentForStartingNewList. The Chrome marker began at 18pt instead of 74.7pt. Both table-cell unit cases received 720 instead of 1320 twips. Transfer the resolved outer margin to all new list levels, with compensation for a previous marker, retain continuation geometry and clear label affinity on removal. The list manager already registers a fresh default list. Verified npm run test:writer -- native-list-enter.test textsh1.test native-cell-list-enter.test native-list-context.test native-label-affinity.test native-cell-list-level.test native-list-tab.test --maxWorkers=1 (90 checks) and 8 Chrome cases in writer-lists, writer-table-row-lists, writer-cell-list-continue, native-label-affinity. Vite build, npm run typecheck, scoped ESLint and staged whitespace validation passed. Temporary browser config removed. Literal spaces and tabs at paragraph start require separate text deletion and measurement work.

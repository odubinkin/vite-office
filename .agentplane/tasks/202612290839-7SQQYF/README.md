---
id: "202612290839-7SQQYF"
title: "Audit Writer viewport on toolbar focus and table commands"
result_summary: "Reveal the Writer caret after cell border changes and history"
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
  updated_at: "2026-12-29T08:40:22.901Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T08:43:10.114Z"
  updated_by: "CODER"
  note: "Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T08:43:10.635Z"
  updated_by: "EVALUATOR"
  note: "Reveal the Writer caret after cell border changes and history"
  evaluated_sha: "2c9cfb59f1140186ad517e35d0b41753695955e6"
  blueprint_digest: "88ae75f8bf1ded6640e6ec134e3c2e00a181ab036e99270d12a3516d542ce5e1"
  evidence_refs:
    - ".agentplane/tasks/202612290839-7SQQYF/README.md"
    - ".agentplane/tasks/202612290839-7SQQYF/quality/20261229-084310635-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290839-7SQQYF/quality/20261229-084310635-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290839-7SQQYF/quality/20261229-084310635-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290839-7SQQYF/blueprint/resolved-snapshot.json"
    - "2c9cfb59f1140186ad517e35d0b41753695955e6"
  findings:
    - "Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "2c9cfb59f1140186ad517e35d0b41753695955e6"
  message: "🐛 7SQQYF code: Reveal the Writer caret after cell border changes and history"
comments:
  -
    author: "CODER"
    body: "Start: Check scrolling and focus across Writer toolbar and table actions."
  -
    author: "CODER"
    body: "Verified: Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T08:40:23.506Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer toolbar and table actions."
  -
    type: "verify"
    at: "2026-12-29T08:43:10.114Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T08:44:24.533Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T08:44:24.534Z"
doc_updated_by: "CODER"
description: "Keep manual scrolling independent of toolbar focus and follow explicit Writer actions in existing controls."
sections:
  Summary: "Check Writer viewport on toolbar focus and table commands."
  Scope: "Writer cursor reveal, toolbar focus and existing table actions with focused tests."
  Plan: "Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T08:43:10.114Z — VERIFY — ok

    By: CODER

    Note: Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:43:09.482Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290839-7SQQYF/blueprint/resolved-snapshot.json
    - old_digest: 88ae75f8bf1ded6640e6ec134e3c2e00a181ab036e99270d12a3516d542ce5e1
    - current_digest: 88ae75f8bf1ded6640e6ec134e3c2e00a181ab036e99270d12a3516d542ce5e1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290839-7SQQYF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290839-7SQQYF
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-cursor-reveal.test native-table-border-owner-history.test native-table-border-changed-items.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "reveals the active cell after border|nested table permits border resizing|changes borders in the nested table|reveals a clipped row|skips covered fragments" --timeout=120000
    Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sw/browser/presentation/writer-cursor-reveal.ts e2e/writer-table-travel.spec.ts --max-warnings 0)
    Result: pass
    Evidence: In pinned core/frmedt/fetab.cxx SwFEShell::SetTabBorders calls EndAllActionAndCall. SwCursorShell::EndAction requests SCROLLWIN in core/crsr/crsrsh.cxx. Before the fix Chromium confirmed a solid left border on row 42 but viewport intersection remained zero. The same scenario now reveals the cell after apply, undo and redo. Nested resize and merged travel remain green.
    Scope: Current cell border and distance snapshot comparisons during Writer edit reveal. No changes to table dialog behavior or passive resizing.
id_source: "generated"
---
## Summary

Check Writer viewport on toolbar focus and table commands.

## Scope

Writer cursor reveal, toolbar focus and existing table actions with focused tests.

## Plan

Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T08:43:10.114Z — VERIFY — ok

By: CODER

Note: Passed 23 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:43:09.482Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290839-7SQQYF/blueprint/resolved-snapshot.json
- old_digest: 88ae75f8bf1ded6640e6ec134e3c2e00a181ab036e99270d12a3516d542ce5e1
- current_digest: 88ae75f8bf1ded6640e6ec134e3c2e00a181ab036e99270d12a3516d542ce5e1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290839-7SQQYF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290839-7SQQYF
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

Command: npm run test:writer -- writer-cursor-reveal.test native-table-border-owner-history.test native-table-border-changed-items.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "reveals the active cell after border|nested table permits border resizing|changes borders in the nested table|reveals a clipped row|skips covered fragments" --timeout=120000
Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sw/browser/presentation/writer-cursor-reveal.ts e2e/writer-table-travel.spec.ts --max-warnings 0)
Result: pass
Evidence: In pinned core/frmedt/fetab.cxx SwFEShell::SetTabBorders calls EndAllActionAndCall. SwCursorShell::EndAction requests SCROLLWIN in core/crsr/crsrsh.cxx. Before the fix Chromium confirmed a solid left border on row 42 but viewport intersection remained zero. The same scenario now reveals the cell after apply, undo and redo. Nested resize and merged travel remain green.
Scope: Current cell border and distance snapshot comparisons during Writer edit reveal. No changes to table dialog behavior or passive resizing.

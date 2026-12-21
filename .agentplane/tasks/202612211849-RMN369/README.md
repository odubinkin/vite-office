---
id: "202612211849-RMN369"
title: "Audit Writer viewport and cursor after undo and redo"
result_summary: "Aligned Writer restored selection visibility and document focus on toolbar presses."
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
  updated_at: "2026-12-21T18:49:33.171Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T19:01:03.978Z"
  updated_by: "CODER"
  note: "Verified 737a5b9e7 with 85 targeted Vitest and 29 Chrome checks, typecheck, build, lint and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T19:01:04.463Z"
  updated_by: "EVALUATOR"
  note: "Writer keeps the editor focused on pointer commands and reveals restored text and table selections."
  evaluated_sha: "737a5b9e7f9d7d844bcd3c3056eb31febd5721b0"
  blueprint_digest: "7dce59d9516008d0e7bfa8ccf6468e60b829214c24923a5f604a2343d4992a39"
  evidence_refs:
    - ".agentplane/tasks/202612211849-RMN369/README.md"
    - ".agentplane/tasks/202612211849-RMN369/quality/20261221-190104463-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211849-RMN369/quality/20261221-190104463-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211849-RMN369/quality/20261221-190104463-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211849-RMN369/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/source/core/undo/native-cursor-range-history.test.ts"
  findings:
    - "Offscreen formatting undo and redo passed via keyboard and toolbar, with stable table drag geometry on both tested widths."
commit:
  hash: "737a5b9e7f9d7d844bcd3c3056eb31febd5721b0"
  message: "🐛 RMN369 code: retain Writer focus and reveal restored history selections"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer cursor position and viewport on undo and redo in long documents."
  -
    author: "CODER"
    body: "Verified: Writer history viewport and focus passed 85 targeted unit tests and 29 Chrome scenarios."
events:
  -
    type: "status"
    at: "2026-12-21T18:49:33.529Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer cursor position and viewport on undo and redo in long documents."
  -
    type: "verify"
    at: "2026-12-21T19:01:03.978Z"
    author: "CODER"
    state: "ok"
    note: "Verified 737a5b9e7 with 85 targeted Vitest and 29 Chrome checks, typecheck, build, lint and whitespace validation."
  -
    type: "status"
    at: "2026-12-21T19:02:12.865Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer history viewport and focus passed 85 targeted unit tests and 29 Chrome scenarios."
doc_version: 3
doc_updated_at: "2026-12-21T19:02:12.866Z"
doc_updated_by: "CODER"
description: "Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions."
sections:
  Summary: |-
    Audit Writer viewport and cursor after undo and redo

    Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.
  Scope: |-
    - In scope: Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport and cursor after undo and redo".
  Plan: "Check Writer cursor position and viewport on undo and redo in long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer undo handlers and scroll-to-cursor behavior for body text and table edits. Run targeted Writer undo and viewport unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T19:01:03.978Z — VERIFY — ok

    By: CODER

    Note: Verified 737a5b9e7 with 85 targeted Vitest and 29 Chrome checks, typecheck, build, lint and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:01:03.375Z, excerpt_hash=sha256:dac181b42b97adc1b2cba302add490664de1619778c9c0aaf0e3d8dd3868b7ac

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211849-RMN369/blueprint/resolved-snapshot.json
    - old_digest: 7dce59d9516008d0e7bfa8ccf6468e60b829214c24923a5f604a2343d4992a39
    - current_digest: 7dce59d9516008d0e7bfa8ccf6468e60b829214c24923a5f604a2343d4992a39
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211849-RMN369

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211849-RMN369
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
  Findings: "Compared SwWrtShell::Do, SwCursorShell::EndAction, UpdateCursor and MakeSelVisible plus VCL ToolBox mouse handling. Both long body and cell formatting fixtures kept an offscreen selection after successful undo. Chrome showed Bold and Undo holding focus. Writer body now opts into focus retention for mouse presses on docked command buttons. Completed history operations reveal the restored mark even at unchanged text and offsets. An initial unconditional history reveal displaced the 390 px column handle, so stationary collapsed cursors keep the passive layout guard. All 29 Chrome checks passed on the final build (writer-viewport, writer-native-table-column-drag, writer-native-table-row-drag, shared/toolbar-navigation). Focused test:writer history, layout, cursor and toolbar files passed 83, test:shared CommandToolbar.test.tsx passed 2. Typecheck, Vite build, scoped ESLint and Prettier, git diff --check passed. Temporary config removed."
id_source: "generated"
---
## Summary

Audit Writer viewport and cursor after undo and redo

Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.

## Scope

- In scope: Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.
- Out of scope: unrelated refactors not required for "Audit Writer viewport and cursor after undo and redo".

## Plan

Check Writer cursor position and viewport on undo and redo in long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer undo handlers and scroll-to-cursor behavior for body text and table edits. Run targeted Writer undo and viewport unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T19:01:03.978Z — VERIFY — ok

By: CODER

Note: Verified 737a5b9e7 with 85 targeted Vitest and 29 Chrome checks, typecheck, build, lint and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:01:03.375Z, excerpt_hash=sha256:dac181b42b97adc1b2cba302add490664de1619778c9c0aaf0e3d8dd3868b7ac

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211849-RMN369/blueprint/resolved-snapshot.json
- old_digest: 7dce59d9516008d0e7bfa8ccf6468e60b829214c24923a5f604a2343d4992a39
- current_digest: 7dce59d9516008d0e7bfa8ccf6468e60b829214c24923a5f604a2343d4992a39
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211849-RMN369

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211849-RMN369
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

Compared SwWrtShell::Do, SwCursorShell::EndAction, UpdateCursor and MakeSelVisible plus VCL ToolBox mouse handling. Both long body and cell formatting fixtures kept an offscreen selection after successful undo. Chrome showed Bold and Undo holding focus. Writer body now opts into focus retention for mouse presses on docked command buttons. Completed history operations reveal the restored mark even at unchanged text and offsets. An initial unconditional history reveal displaced the 390 px column handle, so stationary collapsed cursors keep the passive layout guard. All 29 Chrome checks passed on the final build (writer-viewport, writer-native-table-column-drag, writer-native-table-row-drag, shared/toolbar-navigation). Focused test:writer history, layout, cursor and toolbar files passed 83, test:shared CommandToolbar.test.tsx passed 2. Typecheck, Vite build, scoped ESLint and Prettier, git diff --check passed. Temporary config removed.

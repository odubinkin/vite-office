---
id: "202612220511-5FNEMR"
title: "Audit Writer and Calc menubar press-drag-release"
result_summary: "Aligned Writer and Calc menubar press and drag release with VCL."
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
  updated_at: "2026-12-22T05:11:32.488Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:17:26.891Z"
  updated_by: "CODER"
  note: "Verified f04e688f7 with 98 shared and 24 Writer tests, 13 Chrome cases, Vite build, scoped ESLint, typecheck and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:17:27.404Z"
  updated_by: "EVALUATOR"
  note: "Writer and Calc menu gestures execute on drag release."
  evaluated_sha: "f04e688f7ddd7d0058a44794b40b7677e5a88a1a"
  blueprint_digest: "91d56c3832a4a93c37dc703c1a1ec7e9704ec27c22e036f1b952c869d7aecd73"
  evidence_refs:
    - ".agentplane/tasks/202612220511-5FNEMR/README.md"
    - ".agentplane/tasks/202612220511-5FNEMR/quality/20261222-051727404-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220511-5FNEMR/quality/20261222-051727404-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220511-5FNEMR/quality/20261222-051727404-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220511-5FNEMR/blueprint/resolved-snapshot.json"
    - "apps/office/src/framework/browser/presentation/CommandMenuBar.tsx"
    - "apps/office/e2e/shared/menubar-pointer.spec.ts"
    - "apps/office/e2e/writer-submenu-preselection.spec.ts"
  findings:
    - "Both suites support single-gesture Undo with focus restored. Nested ruler toggle dispatches once."
commit:
  hash: "f04e688f7ddd7d0058a44794b40b7677e5a88a1a"
  message: "🐛 5FNEMR code: open Writer and Calc menus on press and activate during drag release"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc menubar press-drag-release and focus restoration."
  -
    author: "CODER"
    body: "Verified: 122 targeted tests, 13 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:11:32.851Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc menubar press-drag-release and focus restoration."
  -
    type: "verify"
    at: "2026-12-22T05:17:26.891Z"
    author: "CODER"
    state: "ok"
    note: "Verified f04e688f7 with 98 shared and 24 Writer tests, 13 Chrome cases, Vite build, scoped ESLint, typecheck and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T05:18:44.406Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 122 targeted tests, 13 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:18:44.406Z"
doc_updated_by: "CODER"
description: "Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus."
sections:
  Summary: |-
    Audit Writer and Calc menubar press-drag-release

    Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.
  Scope: |-
    - In scope: Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc menubar press-drag-release".
  Plan: "Check Writer and Calc menubar press-drag-release and focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL menu mouse press, release, cancellation and nested command activation. Run targeted shared menubar unit and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:17:26.891Z — VERIFY — ok

    By: CODER

    Note: Verified f04e688f7 with 98 shared and 24 Writer tests, 13 Chrome cases, Vite build, scoped ESLint, typecheck and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:17:26.226Z, excerpt_hash=sha256:c0334880e8cb98d66ee6142f976d447d15150697bb3df199c94656b5ace999ab

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220511-5FNEMR/blueprint/resolved-snapshot.json
    - old_digest: 91d56c3832a4a93c37dc703c1a1ec7e9704ec27c22e036f1b952c869d7aecd73
    - current_digest: 91d56c3832a4a93c37dc703c1a1ec7e9704ec27c22e036f1b952c869d7aecd73
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220511-5FNEMR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220511-5FNEMR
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
  Findings: "VCL MenuBarWindow::MouseButtonDown opens the root on press. MenuFloatingWindow::ImplHighlightItem opens a pressed child immediately and MouseButtonUp accepts an enabled command. winproc.cxx closes on outside release. Both browser baselines failed to find Edit while held. Mouse gestures now support direct release, nested selection and cancellation without double dispatch. Verified enabled and disabled Undo, redo, focus, auxiliary buttons, normal clicks, keyboard navigation and narrow layouts. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Audit Writer and Calc menubar press-drag-release

Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.

## Scope

- In scope: Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc menubar press-drag-release".

## Plan

Check Writer and Calc menubar press-drag-release and focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL menu mouse press, release, cancellation and nested command activation. Run targeted shared menubar unit and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:17:26.891Z — VERIFY — ok

By: CODER

Note: Verified f04e688f7 with 98 shared and 24 Writer tests, 13 Chrome cases, Vite build, scoped ESLint, typecheck and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:17:26.226Z, excerpt_hash=sha256:c0334880e8cb98d66ee6142f976d447d15150697bb3df199c94656b5ace999ab

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220511-5FNEMR/blueprint/resolved-snapshot.json
- old_digest: 91d56c3832a4a93c37dc703c1a1ec7e9704ec27c22e036f1b952c869d7aecd73
- current_digest: 91d56c3832a4a93c37dc703c1a1ec7e9704ec27c22e036f1b952c869d7aecd73
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220511-5FNEMR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220511-5FNEMR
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

VCL MenuBarWindow::MouseButtonDown opens the root on press. MenuFloatingWindow::ImplHighlightItem opens a pressed child immediately and MouseButtonUp accepts an enabled command. winproc.cxx closes on outside release. Both browser baselines failed to find Edit while held. Mouse gestures now support direct release, nested selection and cancellation without double dispatch. Verified enabled and disabled Undo, redo, focus, auxiliary buttons, normal clicks, keyboard navigation and narrow layouts. Removed temporary Chrome config.

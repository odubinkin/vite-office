---
id: "202612211909-KY3VGA"
title: "Audit Writer and Calc toolbox popup focus return"
result_summary: "Aligned Writer and Calc focus restoration for docked formatting popups."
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
  updated_at: "2026-12-21T19:09:20.992Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T19:14:39.462Z"
  updated_by: "CODER"
  note: "Verified 98f7967f4 with 13 focused Vitest checks and 26 Chrome scenarios, build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T19:14:39.950Z"
  updated_by: "EVALUATOR"
  note: "Restored previous document client or keyboard opener for shared formatting popups."
  evaluated_sha: "98f7967f41060d5d1f68e0a48587471a176dadb0"
  blueprint_digest: "9e98a0b9f16fdd8e55a74faf48f6a8b9b45bd1d395d0f1393047f8843ceb17a1"
  evidence_refs:
    - ".agentplane/tasks/202612211909-KY3VGA/README.md"
    - ".agentplane/tasks/202612211909-KY3VGA/quality/20261221-191439950-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211909-KY3VGA/quality/20261221-191439950-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211909-KY3VGA/quality/20261221-191439950-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211909-KY3VGA/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-popup-focus.spec.ts"
    - "apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx"
  findings:
    - "Both applications support immediate typing or travel after palette selection, with outside focus transfers and keyboard activation covered."
commit:
  hash: "98f7967f41060d5d1f68e0a48587471a176dadb0"
  message: "🐛 KY3VGA code: return toolbar popup focus to the previous editor or keyboard tool"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc popup control activation and editor focus restoration."
  -
    author: "CODER"
    body: "Verified: Shared palette and split popup focus passed 13 unit and 26 Chrome scenarios."
events:
  -
    type: "status"
    at: "2026-12-21T19:09:21.355Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc popup control activation and editor focus restoration."
  -
    type: "verify"
    at: "2026-12-21T19:14:39.462Z"
    author: "CODER"
    state: "ok"
    note: "Verified 98f7967f4 with 13 focused Vitest checks and 26 Chrome scenarios, build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T19:15:47.019Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Shared palette and split popup focus passed 13 unit and 26 Chrome scenarios."
doc_version: 3
doc_updated_at: "2026-12-21T19:15:47.020Z"
doc_updated_by: "CODER"
description: "Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel."
sections:
  Summary: |-
    Audit Writer and Calc toolbox popup focus return

    Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.
  Scope: |-
    - In scope: Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbox popup focus return".
  Plan: "Check Writer and Calc popup control activation and editor focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL floating window focus, ToolBox and SVX palette dispatch. Run targeted SVX popup and Writer and Calc keyboard and pointer checks in Chrome. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T19:14:39.462Z — VERIFY — ok

    By: CODER

    Note: Verified 98f7967f4 with 13 focused Vitest checks and 26 Chrome scenarios, build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:14:38.825Z, excerpt_hash=sha256:240bff6949edf9e250ca9c5026ea1ca41c75496317d2394829a12d80e23a39fe

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211909-KY3VGA/blueprint/resolved-snapshot.json
    - old_digest: 9e98a0b9f16fdd8e55a74faf48f6a8b9b45bd1d395d0f1393047f8843ceb17a1
    - current_digest: 9e98a0b9f16fdd8e55a74faf48f6a8b9b45bd1d395d0f1393047f8843ceb17a1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211909-KY3VGA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211909-KY3VGA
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
  Findings: "Compared svtools PopupWindowController::createPopupWindow GrabFocus with VCL FloatingWindow::StartPopupMode and ImplEndPopupMode saved focus. Before the change Chrome lost the Writer and Calc editor after color selection and the grid after currency selection. Save the active opted-in document client when a mouse opens a docked popup and the originating tool for a keyboard opening. Returning via Escape or selection respects this distinction and an outside click retains its target. Updated the border scenario that expected the main button even after pointer opening from the grid and separately verified keyboard return to the main button on both widths. test:shared CommandToolbar.test.tsx ColorControl.test.tsx border-popup.test.tsx passed 13. Chrome shared/toolbar-popup-focus, shared/toolbar-navigation, calc/borders, calc/colors and calc/formatting-toolbar passed 26 focused scenarios. Vite build, typecheck, scoped Prettier and ESLint and git diff --check passed. Temporary config removed."
id_source: "generated"
---
## Summary

Audit Writer and Calc toolbox popup focus return

Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.

## Scope

- In scope: Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbox popup focus return".

## Plan

Check Writer and Calc popup control activation and editor focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL floating window focus, ToolBox and SVX palette dispatch. Run targeted SVX popup and Writer and Calc keyboard and pointer checks in Chrome. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T19:14:39.462Z — VERIFY — ok

By: CODER

Note: Verified 98f7967f4 with 13 focused Vitest checks and 26 Chrome scenarios, build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:14:38.825Z, excerpt_hash=sha256:240bff6949edf9e250ca9c5026ea1ca41c75496317d2394829a12d80e23a39fe

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211909-KY3VGA/blueprint/resolved-snapshot.json
- old_digest: 9e98a0b9f16fdd8e55a74faf48f6a8b9b45bd1d395d0f1393047f8843ceb17a1
- current_digest: 9e98a0b9f16fdd8e55a74faf48f6a8b9b45bd1d395d0f1393047f8843ceb17a1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211909-KY3VGA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211909-KY3VGA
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

Compared svtools PopupWindowController::createPopupWindow GrabFocus with VCL FloatingWindow::StartPopupMode and ImplEndPopupMode saved focus. Before the change Chrome lost the Writer and Calc editor after color selection and the grid after currency selection. Save the active opted-in document client when a mouse opens a docked popup and the originating tool for a keyboard opening. Returning via Escape or selection respects this distinction and an outside click retains its target. Updated the border scenario that expected the main button even after pointer opening from the grid and separately verified keyboard return to the main button on both widths. test:shared CommandToolbar.test.tsx ColorControl.test.tsx border-popup.test.tsx passed 13. Chrome shared/toolbar-popup-focus, shared/toolbar-navigation, calc/borders, calc/colors and calc/formatting-toolbar passed 26 focused scenarios. Vite build, typecheck, scoped Prettier and ESLint and git diff --check passed. Temporary config removed.

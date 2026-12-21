---
id: "202612211259-RAFCAR"
title: "Audit connected Calc row and column header gestures"
result_summary: "Aligned Calc header selection and resize feedback across panes"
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
  updated_at: "2026-12-21T12:59:39.194Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T13:15:42.330Z"
  updated_by: "CODER"
  note: "Verified 9504e03a3 with 28 focused Calc unit and 22 targeted Chrome checks plus build, typecheck, scoped ESLint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T13:15:43.441Z"
  updated_by: "EVALUATOR"
  note: "Calc header sizing, gesture admission and active pane coordinates match native results in tested scenarios."
  evaluated_sha: "9504e03a3ab1b64cca1bf8df158e65282d3509ec"
  blueprint_digest: "01c6630afa14828dc123a2e32fcd40446e5f02e233c79b74a209c0d4b39e85de"
  evidence_refs:
    - ".agentplane/tasks/202612211259-RAFCAR/README.md"
    - ".agentplane/tasks/202612211259-RAFCAR/quality/20261221-131543441-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211259-RAFCAR/quality/20261221-131543441-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211259-RAFCAR/quality/20261221-131543441-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211259-RAFCAR/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/header-gestures.spec.ts"
    - "apps/office/e2e/calc/xlsx-split-grid.spec.ts"
    - "apps/office/e2e/calc/xlsx-frozen-grid.spec.ts"
  findings:
    - "Both split and frozen headers now use the active orthogonal origin. RTL width and live drag measurements share one geometry calculation."
commit:
  hash: "9504e03a3ab1b64cca1bf8df158e65282d3509ec"
  message: "🐛 RAFCAR code: align Calc header selection and resize tracking with native panes"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc row and column header gesture behavior."
  -
    author: "CODER"
    body: "Verified: targeted Calc pointer and pane tests, browser checks, typecheck and lint passed."
events:
  -
    type: "status"
    at: "2026-12-21T12:59:39.764Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc row and column header gesture behavior."
  -
    type: "verify"
    at: "2026-12-21T13:15:42.330Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9504e03a3 with 28 focused Calc unit and 22 targeted Chrome checks plus build, typecheck, scoped ESLint and whitespace."
  -
    type: "status"
    at: "2026-12-21T13:18:00.762Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: targeted Calc pointer and pane tests, browser checks, typecheck and lint passed."
doc_version: 3
doc_updated_at: "2026-12-21T13:18:00.764Z"
doc_updated_by: "CODER"
description: "Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions."
sections:
  Summary: |-
    Audit connected Calc row and column header gestures

    Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.
  Scope: |-
    - In scope: Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.
    - Out of scope: unrelated refactors not required for "Audit connected Calc row and column header gestures".
  Plan: "Check connected header selection and size gestures against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc header gestures. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T13:15:42.330Z — VERIFY — ok

    By: CODER

    Note: Verified 9504e03a3 with 28 focused Calc unit and 22 targeted Chrome checks plus build, typecheck, scoped ESLint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:15:40.881Z, excerpt_hash=sha256:29bddd2736d5de2c980d50850aaed4619a9fa4c4a87f0cc8a7aee5287c2e6734

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211259-RAFCAR/blueprint/resolved-snapshot.json
    - old_digest: 01c6630afa14828dc123a2e32fcd40446e5f02e233c79b74a209c0d4b39e85de
    - current_digest: 01c6630afa14828dc123a2e32fcd40446e5f02e233c79b74a209c0d4b39e85de
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211259-RAFCAR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211259-RAFCAR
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
  Findings: "Compared sc/source/ui/view/hdrcont.cxx MouseButtonDown, GetScrPos, ShowDragHelp and MouseButtonUp, colrowba.cxx SelectWindow and lcl_MetricString, and select.cxx ScHeaderFunctionSet::SetCursorAtPoint. Confirmed RTL resize produced 98 instead of 96 pixels, no drag help, the wrong split origin, and O1 instead of A1 at a frozen header. Control-click on macOS invoked the platform context menu, so the additive selection test uses ControlOrMeta. Reused the existing structural protection check and confirmed active pane, range extension, capture, metric and inch hints, cancel and undo. Ran npm run test:calc -- pointer-selection.test.ts ScHeaderResizeHandle.test.tsx calc-header-sizing.test.tsx calc-pointer-selection.test.tsx --maxWorkers=2 (28 passed), vite build and Playwright calc/header-gestures calc/xlsx-split-grid calc/xlsx-frozen-grid calc/formula-pointing calc/cell-selection (22 passed, temporary Chrome configuration removed), npm run typecheck, scoped ESLint, git diff --cached --check."
id_source: "generated"
---
## Summary

Audit connected Calc row and column header gestures

Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.

## Scope

- In scope: Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.
- Out of scope: unrelated refactors not required for "Audit connected Calc row and column header gestures".

## Plan

Check connected header selection and size gestures against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc header gestures. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T13:15:42.330Z — VERIFY — ok

By: CODER

Note: Verified 9504e03a3 with 28 focused Calc unit and 22 targeted Chrome checks plus build, typecheck, scoped ESLint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:15:40.881Z, excerpt_hash=sha256:29bddd2736d5de2c980d50850aaed4619a9fa4c4a87f0cc8a7aee5287c2e6734

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211259-RAFCAR/blueprint/resolved-snapshot.json
- old_digest: 01c6630afa14828dc123a2e32fcd40446e5f02e233c79b74a209c0d4b39e85de
- current_digest: 01c6630afa14828dc123a2e32fcd40446e5f02e233c79b74a209c0d4b39e85de
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211259-RAFCAR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211259-RAFCAR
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

Compared sc/source/ui/view/hdrcont.cxx MouseButtonDown, GetScrPos, ShowDragHelp and MouseButtonUp, colrowba.cxx SelectWindow and lcl_MetricString, and select.cxx ScHeaderFunctionSet::SetCursorAtPoint. Confirmed RTL resize produced 98 instead of 96 pixels, no drag help, the wrong split origin, and O1 instead of A1 at a frozen header. Control-click on macOS invoked the platform context menu, so the additive selection test uses ControlOrMeta. Reused the existing structural protection check and confirmed active pane, range extension, capture, metric and inch hints, cancel and undo. Ran npm run test:calc -- pointer-selection.test.ts ScHeaderResizeHandle.test.tsx calc-header-sizing.test.tsx calc-pointer-selection.test.tsx --maxWorkers=2 (28 passed), vite build and Playwright calc/header-gestures calc/xlsx-split-grid calc/xlsx-frozen-grid calc/formula-pointing calc/cell-selection (22 passed, temporary Chrome configuration removed), npm run typecheck, scoped ESLint, git diff --cached --check.

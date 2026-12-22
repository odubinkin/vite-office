---
id: "202612220241-9ERTSA"
title: "Audit Calc drag selection across panes"
result_summary: "Aligned Calc cell selection and AutoFill at split and frozen boundaries."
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
  updated_at: "2026-12-22T02:41:36.277Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:50:47.835Z"
  updated_by: "CODER"
  note: "Verified b0d30dc59 with 58 focused Calc cases, ten browser scenarios, typecheck, build, lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:50:48.328Z"
  updated_by: "EVALUATOR"
  note: "Selection and AutoFill follow the captured window through normal splits and promote frozen axes."
  evaluated_sha: "b0d30dc5944e8a6b40db65619d007c3c72be5ca2"
  blueprint_digest: "77d78a703a1d255d2895803b060a56200802a0e65371ca6f433fe053b466ec5a"
  evidence_refs:
    - ".agentplane/tasks/202612220241-9ERTSA/README.md"
    - ".agentplane/tasks/202612220241-9ERTSA/quality/20261222-025048328-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220241-9ERTSA/quality/20261222-025048328-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220241-9ERTSA/quality/20261222-025048328-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220241-9ERTSA/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/xlsx-split-grid.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Tests verify anchored selection and live repeated scrolling, cancellation, fill preview and commit."
commit:
  hash: "b0d30dc5944e8a6b40db65619d007c3c72be5ca2"
  message: "🐛 9ERTSA code: retain Calc selection capture across pane boundaries"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc grid drag selection, pane boundary switching and scrolling."
  -
    author: "CODER"
    body: "Verified: Calc pointer capture, scrolling and fill tests passed in mounted and built clients."
events:
  -
    type: "status"
    at: "2026-12-22T02:41:36.637Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc grid drag selection, pane boundary switching and scrolling."
  -
    type: "verify"
    at: "2026-12-22T02:50:47.835Z"
    author: "CODER"
    state: "ok"
    note: "Verified b0d30dc59 with 58 focused Calc cases, ten browser scenarios, typecheck, build, lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T02:51:56.982Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc pointer capture, scrolling and fill tests passed in mounted and built clients."
doc_version: 3
doc_updated_at: "2026-12-22T02:51:56.982Z"
doc_updated_by: "CODER"
description: "Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior."
sections:
  Summary: |-
    Audit Calc drag selection across panes

    Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.
  Scope: |-
    - In scope: Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc drag selection across panes".
  Plan: "Check Calc grid drag selection, pane boundary switching and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc select.cxx and gridwin.cxx. Run targeted Calc selection unit and Chrome browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:50:47.835Z — VERIFY — ok

    By: CODER

    Note: Verified b0d30dc59 with 58 focused Calc cases, ten browser scenarios, typecheck, build, lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:50:47.184Z, excerpt_hash=sha256:bd8627d0d654de53f0b33d472353f607af0de7c4988fd60db20e398e5e664d56

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220241-9ERTSA/blueprint/resolved-snapshot.json
    - old_digest: 77d78a703a1d255d2895803b060a56200802a0e65371ca6f433fe053b466ec5a
    - current_digest: 77d78a703a1d255d2895803b060a56200802a0e65371ca6f433fe053b466ec5a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220241-9ERTSA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220241-9ERTSA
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
  Findings: "ScViewFunctionSet::SetCursorAtPoint in sc/source/ui/view/select.cxx uses GetWhich for GetPosFromPixel (viewdata.cxx), only promotes frozen axes, ignores repeated switch points and resets the selection timer. ScTabView::ActivatePart in tabview3.cxx changes the selection engine window. VCL seleng.cxx retains outside input until the active deadline. In Chrome the scrolled two-axis XLSX fixture originally selected F13:H13 instead of F11:H13. Preserving capture then exposed integer DOM rounding at F10. Using the calibrated pane scroll track keeps F11 first, then E10 at the next deadline. AutoFill now previews and commits 41 above G12 across the divider. Frozen window tests cover stationary replay and 49/50 ms corner transitions. From apps/office, npm run test:calc -- calc-page-cursor.test calc-pointer-selection.test calc-auto-fill.test calc-cell-selection.test --maxWorkers=1 passed 58. Built with Vite and ran Playwright xlsx-split-grid.spec auto-fill.spec cell-selection.spec -g 'AutoFill scrolls|stationary fill|accepts a fill|pressed header|capturing pane|drag scrolling|split pane|split window|split.*drag|dragged block|row and column selection' --workers=1 in Chrome. All 10 passed. Temporary Chrome config removed. Scoped eslint, typecheck, git diff --check passed."
id_source: "generated"
---
## Summary

Audit Calc drag selection across panes

Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.

## Scope

- In scope: Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.
- Out of scope: unrelated refactors not required for "Audit Calc drag selection across panes".

## Plan

Check Calc grid drag selection, pane boundary switching and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc select.cxx and gridwin.cxx. Run targeted Calc selection unit and Chrome browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:50:47.835Z — VERIFY — ok

By: CODER

Note: Verified b0d30dc59 with 58 focused Calc cases, ten browser scenarios, typecheck, build, lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:50:47.184Z, excerpt_hash=sha256:bd8627d0d654de53f0b33d472353f607af0de7c4988fd60db20e398e5e664d56

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220241-9ERTSA/blueprint/resolved-snapshot.json
- old_digest: 77d78a703a1d255d2895803b060a56200802a0e65371ca6f433fe053b466ec5a
- current_digest: 77d78a703a1d255d2895803b060a56200802a0e65371ca6f433fe053b466ec5a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220241-9ERTSA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220241-9ERTSA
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

ScViewFunctionSet::SetCursorAtPoint in sc/source/ui/view/select.cxx uses GetWhich for GetPosFromPixel (viewdata.cxx), only promotes frozen axes, ignores repeated switch points and resets the selection timer. ScTabView::ActivatePart in tabview3.cxx changes the selection engine window. VCL seleng.cxx retains outside input until the active deadline. In Chrome the scrolled two-axis XLSX fixture originally selected F13:H13 instead of F11:H13. Preserving capture then exposed integer DOM rounding at F10. Using the calibrated pane scroll track keeps F11 first, then E10 at the next deadline. AutoFill now previews and commits 41 above G12 across the divider. Frozen window tests cover stationary replay and 49/50 ms corner transitions. From apps/office, npm run test:calc -- calc-page-cursor.test calc-pointer-selection.test calc-auto-fill.test calc-cell-selection.test --maxWorkers=1 passed 58. Built with Vite and ran Playwright xlsx-split-grid.spec auto-fill.spec cell-selection.spec -g 'AutoFill scrolls|stationary fill|accepts a fill|pressed header|capturing pane|drag scrolling|split pane|split window|split.*drag|dragged block|row and column selection' --workers=1 in Chrome. All 10 passed. Temporary Chrome config removed. Scoped eslint, typecheck, git diff --check passed.

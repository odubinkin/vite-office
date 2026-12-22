---
id: "202612220503-M4JZFJ"
title: "Audit shared menu pointer and keyboard transitions"
result_summary: "Restored keyboard focus after pointer dismissal of Writer and Calc submenus."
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
  updated_at: "2026-12-22T05:03:28.808Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:09:55.735Z"
  updated_by: "CODER"
  note: "Verified 2f19a984c with 63 focused popup tests, 12 distinct Chrome scenarios across runs including corrected and strengthened focus tests, Vite build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:09:56.237Z"
  updated_by: "EVALUATOR"
  note: "Keyboard focus survives pointer closure of a shared command submenu."
  evaluated_sha: "2f19a984ca4c4280940fbe9fb23b162f546d29e4"
  blueprint_digest: "9c3e5e34d053942846b08e89f334521e51db5611f8b498e0a48e7480deaad193"
  evidence_refs:
    - ".agentplane/tasks/202612220503-M4JZFJ/README.md"
    - ".agentplane/tasks/202612220503-M4JZFJ/quality/20261222-050956237-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220503-M4JZFJ/quality/20261222-050956237-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220503-M4JZFJ/quality/20261222-050956237-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220503-M4JZFJ/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/context-menu-position.spec.ts"
    - "apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx"
    - "apps/office/src/sw/browser/presentation/native-popup-highlight.test.tsx"
  findings:
    - "Home navigates the parent after hover dismissal. Escape and typing reach the original Writer or Calc cell."
commit:
  hash: "2f19a984ca4c4280940fbe9fb23b162f546d29e4"
  message: "🐛 M4JZFJ code: return keyboard focus to the parent popup after pointer dismissal"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc shared menu pointer and keyboard transitions."
  -
    author: "CODER"
    body: "Verified: 63 popup unit tests and 12 distinct Chrome cases passed across targeted checks, including corrected focus assertions. Build, types, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:03:30.145Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc shared menu pointer and keyboard transitions."
  -
    type: "verify"
    at: "2026-12-22T05:09:55.735Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2f19a984c with 63 focused popup tests, 12 distinct Chrome scenarios across runs including corrected and strengthened focus tests, Vite build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T05:11:08.351Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 63 popup unit tests and 12 distinct Chrome cases passed across targeted checks, including corrected focus assertions. Build, types, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:11:08.352Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling."
sections:
  Summary: |-
    Audit shared menu pointer and keyboard transitions

    Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.
  Scope: |-
    - In scope: Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.
    - Out of scope: unrelated refactors not required for "Audit shared menu pointer and keyboard transitions".
  Plan: "Check Writer and Calc shared menu pointer and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL menu hover timers, nested popup keyboard transitions and focus. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:09:55.735Z — VERIFY — ok

    By: CODER

    Note: Verified 2f19a984c with 63 focused popup tests, 12 distinct Chrome scenarios across runs including corrected and strengthened focus tests, Vite build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:09:55.053Z, excerpt_hash=sha256:484ffe83e01a1d056e0e8e731fa71d1f3dd72e2de89a1162770e1e03384aeabe

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220503-M4JZFJ/blueprint/resolved-snapshot.json
    - old_digest: 9c3e5e34d053942846b08e89f334521e51db5611f8b498e0a48e7480deaad193
    - current_digest: 9c3e5e34d053942846b08e89f334521e51db5611f8b498e0a48e7480deaad193
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220503-M4JZFJ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220503-M4JZFJ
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
  Findings: "VCL MenuFloatingWindow::HighlightChanged and SubmenuClose call KillActivePopup, which runs StopExecute. FloatingWindow::ImplEndPopupMode in vcl/source/window/floatwin.cxx:902-911 transfers focus from a disappearing child to a surviving popup. Both Writer and Calc lost keyboard focus on a delayed return from a context submenu to Copy in Chrome. Restore the parent only while a closing descendant owns focus, keeping pointer highlight and scroll. Test disabled siblings and both timers. Corrected the browser assertion to identify the clicked Writer cell paragraph as its original focus owner. Checked actual typing after Escape. Removed temporary browser configuration."
id_source: "generated"
---
## Summary

Audit shared menu pointer and keyboard transitions

Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.

## Scope

- In scope: Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.
- Out of scope: unrelated refactors not required for "Audit shared menu pointer and keyboard transitions".

## Plan

Check Writer and Calc shared menu pointer and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL menu hover timers, nested popup keyboard transitions and focus. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:09:55.735Z — VERIFY — ok

By: CODER

Note: Verified 2f19a984c with 63 focused popup tests, 12 distinct Chrome scenarios across runs including corrected and strengthened focus tests, Vite build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:09:55.053Z, excerpt_hash=sha256:484ffe83e01a1d056e0e8e731fa71d1f3dd72e2de89a1162770e1e03384aeabe

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220503-M4JZFJ/blueprint/resolved-snapshot.json
- old_digest: 9c3e5e34d053942846b08e89f334521e51db5611f8b498e0a48e7480deaad193
- current_digest: 9c3e5e34d053942846b08e89f334521e51db5611f8b498e0a48e7480deaad193
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220503-M4JZFJ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220503-M4JZFJ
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

VCL MenuFloatingWindow::HighlightChanged and SubmenuClose call KillActivePopup, which runs StopExecute. FloatingWindow::ImplEndPopupMode in vcl/source/window/floatwin.cxx:902-911 transfers focus from a disappearing child to a surviving popup. Both Writer and Calc lost keyboard focus on a delayed return from a context submenu to Copy in Chrome. Restore the parent only while a closing descendant owns focus, keeping pointer highlight and scroll. Test disabled siblings and both timers. Corrected the browser assertion to identify the clicked Writer cell paragraph as its original focus owner. Checked actual typing after Escape. Removed temporary browser configuration.

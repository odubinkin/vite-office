---
id: "202612220519-WYNGP3"
title: "Audit Writer and Calc popup drag release"
result_summary: "Aligned Writer and Calc popup drag release with VCL."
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
  updated_at: "2026-12-22T05:19:17.255Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:24:28.920Z"
  updated_by: "CODER"
  note: "Verified 03f530512 with 98 shared and 59 Writer tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:24:29.508Z"
  updated_by: "EVALUATOR"
  note: "Writer and Calc popup drags use the released command."
  evaluated_sha: "03f530512c17e35120c11a8aff0bea0c8a0f5d5d"
  blueprint_digest: "143f44450a140113858ab702f455337435d42c42051375db81304e7a8c26ec6c"
  evidence_refs:
    - ".agentplane/tasks/202612220519-WYNGP3/README.md"
    - ".agentplane/tasks/202612220519-WYNGP3/quality/20261222-052429508-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220519-WYNGP3/quality/20261222-052429508-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220519-WYNGP3/quality/20261222-052429508-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220519-WYNGP3/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/context-menu-position.spec.ts"
    - "apps/office/src/framework/browser/presentation/use-menu-drag-release.ts"
    - "apps/office/src/sw/browser/presentation/native-popup-mouse.test.tsx"
  findings:
    - "Both baseline regressions passed after sharing release handling across menu types."
commit:
  hash: "03f530512c17e35120c11a8aff0bea0c8a0f5d5d"
  message: "🐛 WYNGP3 code: share drag release handling across Writer and Calc command menus"
comments:
  -
    author: "CODER"
    body: "Start: compare context menu drag gestures and release with VCL."
  -
    author: "CODER"
    body: "Verified: 157 targeted tests, 10 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:19:17.710Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare context menu drag gestures and release with VCL."
  -
    type: "verify"
    at: "2026-12-22T05:24:28.920Z"
    author: "CODER"
    state: "ok"
    note: "Verified 03f530512 with 98 shared and 59 Writer tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T05:25:44.021Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 157 targeted tests, 10 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:25:44.021Z"
doc_updated_by: "CODER"
description: "Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions."
sections:
  Summary: |-
    Audit Writer and Calc popup drag release

    Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.
  Scope: |-
    - In scope: Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc popup drag release".
  Plan: "Compare popup press, release, drag and focus in both suites with native VCL. Reproduce and fix discrepancies on connected commands and verify focused tests."
  Verify Steps: "Trace VCL menu press and release paths. Run targeted shared popup and Writer and Calc browser checks, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:24:28.920Z — VERIFY — ok

    By: CODER

    Note: Verified 03f530512 with 98 shared and 59 Writer tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:24:28.101Z, excerpt_hash=sha256:34b80645ed36a5ed73bf49f06eb1b3e5ef84e4eb20e7b05b4045c1e138f5bbf0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220519-WYNGP3/blueprint/resolved-snapshot.json
    - old_digest: 143f44450a140113858ab702f455337435d42c42051375db81304e7a8c26ec6c
    - current_digest: 143f44450a140113858ab702f455337435d42c42051375db81304e7a8c26ec6c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220519-WYNGP3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220519-WYNGP3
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
  Findings: "VCL MenuFloatingWindow::MouseButtonUp executes enabled leaf commands at release. winproc.cxx handles outside cancellation and toolbox2.cxx preserves toolbar popups on release. Both Writer row insertion and Calc sheet grid toggle kept the context popup open in baseline Chrome. Shared menu drag handling now executes the released leaf once, skipping disabled targets and preserving same-button browser clicks. Verified Writer row count and undo and Calc grid state and sheet count. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer and Calc popup drag release

Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.

## Scope

- In scope: Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc popup drag release".

## Plan

Compare popup press, release, drag and focus in both suites with native VCL. Reproduce and fix discrepancies on connected commands and verify focused tests.

## Verify Steps

Trace VCL menu press and release paths. Run targeted shared popup and Writer and Calc browser checks, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:24:28.920Z — VERIFY — ok

By: CODER

Note: Verified 03f530512 with 98 shared and 59 Writer tests, 10 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:24:28.101Z, excerpt_hash=sha256:34b80645ed36a5ed73bf49f06eb1b3e5ef84e4eb20e7b05b4045c1e138f5bbf0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220519-WYNGP3/blueprint/resolved-snapshot.json
- old_digest: 143f44450a140113858ab702f455337435d42c42051375db81304e7a8c26ec6c
- current_digest: 143f44450a140113858ab702f455337435d42c42051375db81304e7a8c26ec6c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220519-WYNGP3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220519-WYNGP3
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

VCL MenuFloatingWindow::MouseButtonUp executes enabled leaf commands at release. winproc.cxx handles outside cancellation and toolbox2.cxx preserves toolbar popups on release. Both Writer row insertion and Calc sheet grid toggle kept the context popup open in baseline Chrome. Shared menu drag handling now executes the released leaf once, skipping disabled targets and preserving same-button browser clicks. Verified Writer row count and undo and Calc grid state and sheet count. Temporary Chrome configuration removed.

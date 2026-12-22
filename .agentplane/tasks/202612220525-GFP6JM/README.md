---
id: "202612220525-GFP6JM"
title: "Check Space handling in Writer and Calc menus"
result_summary: "Preserved menu focus on Space and restored auxiliary activation."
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
  updated_at: "2026-12-22T05:26:05.998Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:29:43.873Z"
  updated_by: "CODER"
  note: "Verified 7c7ca428b with 98 shared and 60 Writer tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:29:44.406Z"
  updated_by: "EVALUATOR"
  note: "Unselected menu retains focus on Space and closes on Return."
  evaluated_sha: "7c7ca428b8d631a1572a1693f484aa01015fe54d"
  blueprint_digest: "a6049664b1d3aa5870fb6d600857a33205c4becec527660730d435a0d5d5a253"
  evidence_refs:
    - ".agentplane/tasks/202612220525-GFP6JM/README.md"
    - ".agentplane/tasks/202612220525-GFP6JM/quality/20261222-052944406-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220525-GFP6JM/quality/20261222-052944406-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220525-GFP6JM/quality/20261222-052944406-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220525-GFP6JM/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/menu-travel.spec.ts"
    - "apps/office/e2e/shared/menubar-pointer.spec.ts"
    - "apps/office/src/sw/browser/presentation/native-disabled-menubar.test.tsx"
  findings:
    - "Disabled and empty children, standalone and physical auxiliary activation passed."
commit:
  hash: "7c7ca428b8d631a1572a1693f484aa01015fe54d"
  message: "🐛 GFP6JM code: preserve unselected menu focus and auxiliary activation"
comments:
  -
    author: "CODER"
    body: "Start: compare Space activation in Writer and Calc menus with upstream VCL."
  -
    author: "CODER"
    body: "Verified: 158 targeted tests, 9 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:26:06.384Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Space activation in Writer and Calc menus with upstream VCL."
  -
    type: "verify"
    at: "2026-12-22T05:29:43.873Z"
    author: "CODER"
    state: "ok"
    note: "Verified 7c7ca428b with 98 shared and 60 Writer tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T05:30:44.261Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 158 targeted tests, 9 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:30:44.261Z"
doc_updated_by: "CODER"
description: "Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis."
sections:
  Summary: |-
    Check Space handling in Writer and Calc menus

    Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.
  Scope: |-
    - In scope: Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.
    - Out of scope: unrelated refactors not required for "Check Space handling in Writer and Calc menus".
  Plan: "Compare Space with upstream menu bar and floating menu handling, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL Space and Return handling. Run targeted menu tests and Chrome checks in both editors, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:29:43.873Z — VERIFY — ok

    By: CODER

    Note: Verified 7c7ca428b with 98 shared and 60 Writer tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:29:43.164Z, excerpt_hash=sha256:ff30c1b95356f512d8d6e455aec05032d3b761e2383c88789af9b0338a268fe1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220525-GFP6JM/blueprint/resolved-snapshot.json
    - old_digest: a6049664b1d3aa5870fb6d600857a33205c4becec527660730d435a0d5d5a253
    - current_digest: a6049664b1d3aa5870fb6d600857a33205c4becec527660730d435a0d5d5a253
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220525-GFP6JM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220525-GFP6JM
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
  Findings: "MenuFloatingWindow::KeyInput dismisses a missing or disabled selection on Return. Space previously dismissed an unselected Edit menu in both Chrome baselines. Preserve the registered browser Space adapter for enabled items only. Targeted empty child checks exposed missing standalone auxiliary activation, now distinguished from a physical mouse press with click count. Real middle and right mouse gestures toggle once in both editors."
id_source: "generated"
---
## Summary

Check Space handling in Writer and Calc menus

Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.

## Scope

- In scope: Compare VCL menu keyboard handling with top-level triggers and open menus, including browser click synthesis.
- Out of scope: unrelated refactors not required for "Check Space handling in Writer and Calc menus".

## Plan

Compare Space with upstream menu bar and floating menu handling, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL Space and Return handling. Run targeted menu tests and Chrome checks in both editors, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:29:43.873Z — VERIFY — ok

By: CODER

Note: Verified 7c7ca428b with 98 shared and 60 Writer tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:29:43.164Z, excerpt_hash=sha256:ff30c1b95356f512d8d6e455aec05032d3b761e2383c88789af9b0338a268fe1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220525-GFP6JM/blueprint/resolved-snapshot.json
- old_digest: a6049664b1d3aa5870fb6d600857a33205c4becec527660730d435a0d5d5a253
- current_digest: a6049664b1d3aa5870fb6d600857a33205c4becec527660730d435a0d5d5a253
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220525-GFP6JM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220525-GFP6JM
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

MenuFloatingWindow::KeyInput dismisses a missing or disabled selection on Return. Space previously dismissed an unselected Edit menu in both Chrome baselines. Preserve the registered browser Space adapter for enabled items only. Targeted empty child checks exposed missing standalone auxiliary activation, now distinguished from a physical mouse press with click count. Real middle and right mouse gestures toggle once in both editors.

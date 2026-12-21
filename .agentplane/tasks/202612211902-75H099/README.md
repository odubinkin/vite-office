---
id: "202612211902-75H099"
title: "Audit Calc toolbar focus and subsequent grid input"
result_summary: "Aligned Calc grid and edit selection focus on primary toolbar commands."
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
  updated_at: "2026-12-21T19:02:41.771Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T19:07:43.524Z"
  updated_by: "CODER"
  note: "Verified f576eadd8 with 21 focused Vitest and 26 Chrome checks, build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T19:07:44.012Z"
  updated_by: "EVALUATOR"
  note: "Calc grid and text editors retain focus during docked toolbar commands."
  evaluated_sha: "f576eadd87718db438f1f189ca395173c03f1aa7"
  blueprint_digest: "679229b17f1b82c0a6cf300ae2e1ed633fa70d37777e35e3b0d9cdbf4d703823"
  evidence_refs:
    - ".agentplane/tasks/202612211902-75H099/README.md"
    - ".agentplane/tasks/202612211902-75H099/quality/20261221-190744012-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211902-75H099/quality/20261221-190744012-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211902-75H099/quality/20261221-190744012-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211902-75H099/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formatting-toolbar.spec.ts"
    - "apps/office/src/framework/browser/presentation/CommandToolbar.test.tsx"
  findings:
    - "All three focus regressions now pass in Chrome, with Writer history selection and popup keyboard navigation preserved."
commit:
  hash: "f576eadd87718db438f1f189ca395173c03f1aa7"
  message: "🐛 75H099 code: retain Calc grid and edit focus on primary toolbar presses"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc toolbar mouse activation, cell cursor and keyboard focus."
  -
    author: "CODER"
    body: "Verified: Calc toolbar focus passed 21 targeted Vitest tests and 26 Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-21T19:02:42.133Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc toolbar mouse activation, cell cursor and keyboard focus."
  -
    type: "verify"
    at: "2026-12-21T19:07:43.524Z"
    author: "CODER"
    state: "ok"
    note: "Verified f576eadd8 with 21 focused Vitest and 26 Chrome checks, build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T19:08:55.222Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc toolbar focus passed 21 targeted Vitest tests and 26 Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-21T19:08:55.222Z"
doc_updated_by: "CODER"
description: "Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior."
sections:
  Summary: |-
    Audit Calc toolbar focus and subsequent grid input

    Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.
  Scope: |-
    - In scope: Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc toolbar focus and subsequent grid input".
  Plan: "Check Calc toolbar mouse activation, cell cursor and keyboard focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox and Calc grid and edit shell focus handling. Run targeted Calc toolbar unit and Chrome tests with grid navigation and text input. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T19:07:43.524Z — VERIFY — ok

    By: CODER

    Note: Verified f576eadd8 with 21 focused Vitest and 26 Chrome checks, build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:07:42.879Z, excerpt_hash=sha256:a4a8e124ba6b9388c954996905252b3753ee3b92c66ce462da864b001902b40f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211902-75H099/blueprint/resolved-snapshot.json
    - old_digest: 679229b17f1b82c0a6cf300ae2e1ed633fa70d37777e35e3b0d9cdbf4d703823
    - current_digest: 679229b17f1b82c0a6cf300ae2e1ed633fa70d37777e35e3b0d9cdbf4d703823
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211902-75H099

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211902-75H099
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
  Findings: "Compared VCL ToolBox::MouseButtonDown, Calc ScEditShell emphasis commands in editsh.cxx and SvxCurrencyToolBoxControl. Before the change Chrome reported inactive focus after a command press for the grid, in-cell editor and input line. Moved focus retention from CommandButton to OfficeToolbar so primary split actions follow the same rule. Only opted-in grid and editor clients retain focus. Popup triggers, nested menus and keyboard events keep their own handling. Chrome now moves the grid cursor after Bold, Currency and Undo, and replaces the selected character after Bold and Italic in both edit clients. Focused test:shared CommandToolbar.test.tsx passed 3. test:calc calc-edit-emphasis, calc-edit-font, calc-character-format and calc-cursor-commands passed 18. Chrome passed 26 targeted scenarios across formatting-toolbar, standard-toolbar, colors, borders, toolbar-navigation and writer-viewport. Temporary config removed. Vite build, typecheck, scoped ESLint, Prettier and diff check passed."
id_source: "generated"
---
## Summary

Audit Calc toolbar focus and subsequent grid input

Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.

## Scope

- In scope: Compare existing Calc formatting and standard toolbar pointer activation with upstream grid and text editing focus. Verify arrows and typing, preserving keyboard toolbox navigation and popup behavior.
- Out of scope: unrelated refactors not required for "Audit Calc toolbar focus and subsequent grid input".

## Plan

Check Calc toolbar mouse activation, cell cursor and keyboard focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox and Calc grid and edit shell focus handling. Run targeted Calc toolbar unit and Chrome tests with grid navigation and text input. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T19:07:43.524Z — VERIFY — ok

By: CODER

Note: Verified f576eadd8 with 21 focused Vitest and 26 Chrome checks, build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:07:42.879Z, excerpt_hash=sha256:a4a8e124ba6b9388c954996905252b3753ee3b92c66ce462da864b001902b40f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211902-75H099/blueprint/resolved-snapshot.json
- old_digest: 679229b17f1b82c0a6cf300ae2e1ed633fa70d37777e35e3b0d9cdbf4d703823
- current_digest: 679229b17f1b82c0a6cf300ae2e1ed633fa70d37777e35e3b0d9cdbf4d703823
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211902-75H099

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211902-75H099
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

Compared VCL ToolBox::MouseButtonDown, Calc ScEditShell emphasis commands in editsh.cxx and SvxCurrencyToolBoxControl. Before the change Chrome reported inactive focus after a command press for the grid, in-cell editor and input line. Moved focus retention from CommandButton to OfficeToolbar so primary split actions follow the same rule. Only opted-in grid and editor clients retain focus. Popup triggers, nested menus and keyboard events keep their own handling. Chrome now moves the grid cursor after Bold, Currency and Undo, and replaces the selected character after Bold and Italic in both edit clients. Focused test:shared CommandToolbar.test.tsx passed 3. test:calc calc-edit-emphasis, calc-edit-font, calc-character-format and calc-cursor-commands passed 18. Chrome passed 26 targeted scenarios across formatting-toolbar, standard-toolbar, colors, borders, toolbar-navigation and writer-viewport. Temporary config removed. Vite build, typecheck, scoped ESLint, Prettier and diff check passed.

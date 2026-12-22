---
id: "202612220921-6883NA"
title: "Audit Writer and Calc toolbar overflow against VCL"
result_summary: "Aligned toolbar overflow with VCL."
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
  updated_at: "2026-12-22T09:22:00.119Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:30:52.251Z"
  updated_by: "CODER"
  note: "Verified 67678f788 with 101 targeted tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:30:52.799Z"
  updated_by: "EVALUATOR"
  note: "Writer and Calc overflow command gestures match the checked VCL paths."
  evaluated_sha: "67678f7881f598a5054ae79aa99e4bb6cafbff09"
  blueprint_digest: "2d502f16f0d5994aca8bfaa4c0269be79b18b03dbcf9501d625718465e993572"
  evidence_refs:
    - ".agentplane/tasks/202612220921-6883NA/README.md"
    - ".agentplane/tasks/202612220921-6883NA/quality/20261222-093052799-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220921-6883NA/quality/20261222-093052799-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220921-6883NA/quality/20261222-093052799-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220921-6883NA/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-navigation.spec.ts"
    - "apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx"
  findings:
    - "Shared menu release handling preserves keyboard activation and executes the released command once."
commit:
  hash: "67678f7881f598a5054ae79aa99e4bb6cafbff09"
  message: "🐛 6883NA code: align toolbar overflow press and release with VCL"
comments:
  -
    author: "CODER"
    body: "Start: compare toolbar overflow and button behavior with VCL at different window widths."
  -
    author: "CODER"
    body: "Verified: 101 targeted tests, 17 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T09:22:00.499Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare toolbar overflow and button behavior with VCL at different window widths."
  -
    type: "verify"
    at: "2026-12-22T09:30:52.251Z"
    author: "CODER"
    state: "ok"
    note: "Verified 67678f788 with 101 targeted tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:32:03.489Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 101 targeted tests, 17 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:32:03.490Z"
doc_updated_by: "CODER"
description: "Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice."
sections:
  Summary: |-
    Audit Writer and Calc toolbar overflow against VCL

    Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.
  Scope: |-
    - In scope: Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar overflow against VCL".
  Plan: "Compare toolbar layout, overflow behavior and imagery with VCL, reproduce discrepancies in connected commands and fix them without changing available UI, dialog or file behavior. Validate with focused checks."
  Verify Steps: "Trace native toolbar and overflow menu paths. Run targeted toolbar tests and Chrome scenarios for both editors, typecheck, scoped lint and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:30:52.251Z — VERIFY — ok

    By: CODER

    Note: Verified 67678f788 with 101 targeted tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:30:51.563Z, excerpt_hash=sha256:1bff164ed90db071a69ec68155f690b640160c9c1d6e81da456720472b76cba0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220921-6883NA/blueprint/resolved-snapshot.json
    - old_digest: 2d502f16f0d5994aca8bfaa4c0269be79b18b03dbcf9501d625718465e993572
    - current_digest: 2d502f16f0d5994aca8bfaa4c0269be79b18b03dbcf9501d625718465e993572
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220921-6883NA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220921-6883NA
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
  Findings: "Compared ToolBox::MouseButtonDown, UpdateCustomMenu, ExecuteCustomMenu and MenuFloatingWindow mouse and key handling. Both browser regressions reproduced the absent menu on press. Verified drag release, pointer exit, auxiliary activation and unselected Enter alongside clipping and image checks. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer and Calc toolbar overflow against VCL

Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.

## Scope

- In scope: Check already connected toolbar commands, imagery and behavior on narrow windows and during resizing against LibreOffice.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar overflow against VCL".

## Plan

Compare toolbar layout, overflow behavior and imagery with VCL, reproduce discrepancies in connected commands and fix them without changing available UI, dialog or file behavior. Validate with focused checks.

## Verify Steps

Trace native toolbar and overflow menu paths. Run targeted toolbar tests and Chrome scenarios for both editors, typecheck, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:30:52.251Z — VERIFY — ok

By: CODER

Note: Verified 67678f788 with 101 targeted tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:30:51.563Z, excerpt_hash=sha256:1bff164ed90db071a69ec68155f690b640160c9c1d6e81da456720472b76cba0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220921-6883NA/blueprint/resolved-snapshot.json
- old_digest: 2d502f16f0d5994aca8bfaa4c0269be79b18b03dbcf9501d625718465e993572
- current_digest: 2d502f16f0d5994aca8bfaa4c0269be79b18b03dbcf9501d625718465e993572
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220921-6883NA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220921-6883NA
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

Compared ToolBox::MouseButtonDown, UpdateCustomMenu, ExecuteCustomMenu and MenuFloatingWindow mouse and key handling. Both browser regressions reproduced the absent menu on press. Verified drag release, pointer exit, auxiliary activation and unselected Enter alongside clipping and image checks. Temporary Chrome configuration removed.

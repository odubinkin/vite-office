---
id: "202612211749-E0VK60"
title: "Review Calc name box keyboard and focus behavior"
result_summary: "Aligned closed name box travel and input focus with Calc."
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
  updated_at: "2026-12-21T17:49:12.089Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:52:31.732Z"
  updated_by: "CODER"
  note: "Verified 903f39715 with nine unit tests and nine distinct Chrome checks, typecheck, build, lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:52:32.221Z"
  updated_by: "EVALUATOR"
  note: "Name box travel, cancellation and focus follow traced Calc handlers."
  evaluated_sha: "903f39715e62c0ed2a80210c7cea611b60cfd355"
  blueprint_digest: "5ac5c62466a7176a1071fbb621ae80009c7a0310e6f765a743567825b79443a6"
  evidence_refs:
    - ".agentplane/tasks/202612211749-E0VK60/README.md"
    - ".agentplane/tasks/202612211749-E0VK60/quality/20261221-175232221-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211749-E0VK60/quality/20261221-175232221-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211749-E0VK60/quality/20261221-175232221-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211749-E0VK60/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/name-box.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-name-box.test.tsx"
  findings:
    - "Named range preview preserved the cursor at B2 until activation. Formula draft accepted text after Escape."
commit:
  hash: "903f39715e62c0ed2a80210c7cea611b60cfd355"
  message: "🐛 E0VK60 code: separate Calc name box travel from activation and restore input focus"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc name box keyboard, dropdown and focus behavior."
  -
    author: "CODER"
    body: "Verified: Calc name box keyboard travel and focus checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:49:12.448Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc name box keyboard, dropdown and focus behavior."
  -
    type: "verify"
    at: "2026-12-21T17:52:31.732Z"
    author: "CODER"
    state: "ok"
    note: "Verified 903f39715 with nine unit tests and nine distinct Chrome checks, typecheck, build, lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T17:53:40.017Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc name box keyboard travel and focus checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:53:40.017Z"
doc_updated_by: "CODER"
description: "Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands."
sections:
  Summary: |-
    Review Calc name box keyboard and focus behavior

    Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.
  Scope: |-
    - In scope: Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.
    - Out of scope: unrelated refactors not required for "Review Calc name box keyboard and focus behavior".
  Plan: "Check Calc name box keyboard, dropdown and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScPosWnd entry and combo handlers. Run targeted Calc name box unit and browser tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:52:31.732Z — VERIFY — ok

    By: CODER

    Note: Verified 903f39715 with nine unit tests and nine distinct Chrome checks, typecheck, build, lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:52:31.091Z, excerpt_hash=sha256:bbf101aea9eb682a866583c7691aaf9566affccf7d79c9f25978afec5e4738db

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211749-E0VK60/blueprint/resolved-snapshot.json
    - old_digest: 5ac5c62466a7176a1071fbb621ae80009c7a0310e6f765a743567825b79443a6
    - current_digest: 5ac5c62466a7176a1071fbb621ae80009c7a0310e6f765a743567825b79443a6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211749-E0VK60

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211749-E0VK60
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
  Findings: "Traced ScPosWnd::ModifyHdl, KeyInputHdl and ReleaseFocus_Impl in inputwin.cxx, VCL combobox.cxx and imp_listbox.cxx, and changed_by_direct_pick in salvtables.cxx. Before the fix ArrowDown left B2 and opened a popup. After the fix closed entry arrows preview names and actions, Alt+Down and Alt+Up open and close the picker and Escape restores the formula line when active. Page travel uses the VCL default 25-row maximum. Ran npm run test:calc -- calc-name-box.test.tsx calc-presenters.test.tsx --maxWorkers=1 (9 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Chrome calc/formula-pointing and calc/name-box passed 8 tests, then both name-box tests passed including the additional formula caret check. Removed local Chrome config."
id_source: "generated"
---
## Summary

Review Calc name box keyboard and focus behavior

Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.

## Scope

- In scope: Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.
- Out of scope: unrelated refactors not required for "Review Calc name box keyboard and focus behavior".

## Plan

Check Calc name box keyboard, dropdown and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScPosWnd entry and combo handlers. Run targeted Calc name box unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:52:31.732Z — VERIFY — ok

By: CODER

Note: Verified 903f39715 with nine unit tests and nine distinct Chrome checks, typecheck, build, lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:52:31.091Z, excerpt_hash=sha256:bbf101aea9eb682a866583c7691aaf9566affccf7d79c9f25978afec5e4738db

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211749-E0VK60/blueprint/resolved-snapshot.json
- old_digest: 5ac5c62466a7176a1071fbb621ae80009c7a0310e6f765a743567825b79443a6
- current_digest: 5ac5c62466a7176a1071fbb621ae80009c7a0310e6f765a743567825b79443a6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211749-E0VK60

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211749-E0VK60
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

Traced ScPosWnd::ModifyHdl, KeyInputHdl and ReleaseFocus_Impl in inputwin.cxx, VCL combobox.cxx and imp_listbox.cxx, and changed_by_direct_pick in salvtables.cxx. Before the fix ArrowDown left B2 and opened a popup. After the fix closed entry arrows preview names and actions, Alt+Down and Alt+Up open and close the picker and Escape restores the formula line when active. Page travel uses the VCL default 25-row maximum. Ran npm run test:calc -- calc-name-box.test.tsx calc-presenters.test.tsx --maxWorkers=1 (9 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Chrome calc/formula-pointing and calc/name-box passed 8 tests, then both name-box tests passed including the additional formula caret check. Removed local Chrome config.

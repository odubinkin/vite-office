---
id: "202612211728-AWCN0T"
title: "Audit Calc protected sheet cursor travel"
result_summary: "Skipped protected and hidden spans in Calc form traversal while preserving target addresses."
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
  updated_at: "2026-12-21T17:28:37.835Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:33:06.974Z"
  updated_by: "CODER"
  note: "Verified 2e1d85672 with 21 targeted Calc unit tests and 11 Chrome scenarios plus build, types, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:33:07.508Z"
  updated_by: "EVALUATOR"
  note: "Calc protected travel skips runs while retaining form order."
  evaluated_sha: "2e1d85672773783fd05656e1248b2cf82ca138c1"
  blueprint_digest: "939bce06ee7591a99b7101d2f30b1b432eae81c61d2708cd0d08a7f10256f3c5"
  evidence_refs:
    - ".agentplane/tasks/202612211728-AWCN0T/README.md"
    - ".agentplane/tasks/202612211728-AWCN0T/quality/20261221-173307508-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211728-AWCN0T/quality/20261221-173307508-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211728-AWCN0T/quality/20261221-173307508-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211728-AWCN0T/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/protected-travel.spec.ts"
    - "apps/office/src/sc/source/ui/view/tabview2-protection.test.ts"
  findings:
    - "The long protected form regression passed for both directions and Chrome verified focus and addresses through row 4097."
commit:
  hash: "2e1d85672773783fd05656e1248b2cf82ca138c1"
  message: "🐛 AWCN0T code: skip protected and hidden runs during Calc form traversal"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc protected grid cursor movement and selection rules."
  -
    author: "CODER"
    body: "Verified: Calc protected cursor, selection and keyboard navigation checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:28:38.194Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc protected grid cursor movement and selection rules."
  -
    type: "verify"
    at: "2026-12-21T17:33:06.974Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2e1d85672 with 21 targeted Calc unit tests and 11 Chrome scenarios plus build, types, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T17:34:14.209Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc protected cursor, selection and keyboard navigation checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:34:14.210Z"
doc_updated_by: "CODER"
description: "Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows."
sections:
  Summary: |-
    Audit Calc protected sheet cursor travel

    Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.
  Scope: |-
    - In scope: Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.
    - Out of scope: unrelated refactors not required for "Audit Calc protected sheet cursor travel".
  Plan: "Check Calc protected grid cursor movement and selection rules against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc tab view and protected sheet selection. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:33:06.974Z — VERIFY — ok

    By: CODER

    Note: Verified 2e1d85672 with 21 targeted Calc unit tests and 11 Chrome scenarios plus build, types, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:33:06.341Z, excerpt_hash=sha256:33dcc8b3e0c640c469417ada9a2fd1c42c2163d98c984d6a388eef57d9d7616f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211728-AWCN0T/blueprint/resolved-snapshot.json
    - old_digest: 939bce06ee7591a99b7101d2f30b1b432eae81c61d2708cd0d08a7f10256f3c5
    - current_digest: 939bce06ee7591a99b7101d2f30b1b432eae81c61d2708cd0d08a7f10256f3c5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211728-AWCN0T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211728-AWCN0T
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
  Findings: "Compared tabview2.cxx SkipCursorVertical and protected expansion, tabview3.cxx MoveCursorRel, MoveCursorEnter and FindNextUnprot, and table1.cxx GetNextPos and SkipRow. Small-form addresses already matched. A C5 to C4097 move inspected attributes 4093 times. Skipping equal protected and hidden runs reduced both directions below 20 probes and retained destinations, including a hidden but unlocked cell. Ran npm run test:calc -- tabview2-protection.test.ts calc-cursor-commands.test.tsx calc-cell-protection.test.tsx calc-general-options.test.tsx --maxWorkers=1 (21 passed), Vite build, npm run typecheck, scoped Prettier and ESLint, git diff --cached --check and Playwright calc/protected-travel calc/cell-selection (11 passed, temporary Chrome config removed)."
id_source: "generated"
---
## Summary

Audit Calc protected sheet cursor travel

Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.

## Scope

- In scope: Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.
- Out of scope: unrelated refactors not required for "Audit Calc protected sheet cursor travel".

## Plan

Check Calc protected grid cursor movement and selection rules against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc tab view and protected sheet selection. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:33:06.974Z — VERIFY — ok

By: CODER

Note: Verified 2e1d85672 with 21 targeted Calc unit tests and 11 Chrome scenarios plus build, types, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:33:06.341Z, excerpt_hash=sha256:33dcc8b3e0c640c469417ada9a2fd1c42c2163d98c984d6a388eef57d9d7616f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211728-AWCN0T/blueprint/resolved-snapshot.json
- old_digest: 939bce06ee7591a99b7101d2f30b1b432eae81c61d2708cd0d08a7f10256f3c5
- current_digest: 939bce06ee7591a99b7101d2f30b1b432eae81c61d2708cd0d08a7f10256f3c5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211728-AWCN0T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211728-AWCN0T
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

Compared tabview2.cxx SkipCursorVertical and protected expansion, tabview3.cxx MoveCursorRel, MoveCursorEnter and FindNextUnprot, and table1.cxx GetNextPos and SkipRow. Small-form addresses already matched. A C5 to C4097 move inspected attributes 4093 times. Skipping equal protected and hidden runs reduced both directions below 20 probes and retained destinations, including a hidden but unlocked cell. Ran npm run test:calc -- tabview2-protection.test.ts calc-cursor-commands.test.tsx calc-cell-protection.test.tsx calc-general-options.test.tsx --maxWorkers=1 (21 passed), Vite build, npm run typecheck, scoped Prettier and ESLint, git diff --cached --check and Playwright calc/protected-travel calc/cell-selection (11 passed, temporary Chrome config removed).

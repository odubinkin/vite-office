---
id: "202612220548-A3WZP0"
title: "Audit Calc automatic row height for range edits"
result_summary: "Aligned Calc automatic row sizing for wrap, range edits and history."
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
  updated_at: "2026-12-22T05:48:54.674Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:00:49.219Z"
  updated_by: "CODER"
  note: "Verified bf009e9e2 with 59 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped lint, typecheck and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:00:49.755Z"
  updated_by: "EVALUATOR"
  note: "Calc measures selected rows and restores automatic heights with range history."
  evaluated_sha: "bf009e9e236a82cc7735d454f38b426b5fb02b5b"
  blueprint_digest: "9ddd5791c894258ebfdc6dd5c9c94c5bb0344b7c59611f73875b4f9e368d8ea7"
  evidence_refs:
    - ".agentplane/tasks/202612220548-A3WZP0/README.md"
    - ".agentplane/tasks/202612220548-A3WZP0/quality/20261222-060049755-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220548-A3WZP0/quality/20261222-060049755-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220548-A3WZP0/quality/20261222-060049755-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220548-A3WZP0/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/wrap-text.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-wrap-text.test.tsx"
    - "apps/office/src/sc/source/ui/view/viewfunc.optimal.ts"
  findings:
    - "Paste, wrap, numeric exception, manual and grouped row checks passed."
commit:
  hash: "bf009e9e236a82cc7735d454f38b426b5fb02b5b"
  message: "🐛 A3WZP0 code: measure Calc range row heights on wrap, paste and history"
comments:
  -
    author: "CODER"
    body: "Start: check Calc automatic row sizing for existing range and format commands."
  -
    author: "CODER"
    body: "Verified: 59 targeted tests, 8 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:48:55.053Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: check Calc automatic row sizing for existing range and format commands."
  -
    type: "verify"
    at: "2026-12-22T06:00:49.219Z"
    author: "CODER"
    state: "ok"
    note: "Verified bf009e9e2 with 59 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped lint, typecheck and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:02:06.422Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 59 targeted tests, 8 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:02:06.423Z"
doc_updated_by: "CODER"
description: "Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention."
sections:
  Summary: |-
    Audit Calc automatic row height for range edits

    Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.
  Scope: |-
    - In scope: Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.
    - Out of scope: unrelated refactors not required for "Audit Calc automatic row height for range edits".
  Plan: "Compare connected Calc wrap and range edit paths with upstream block height adjustment. Correct confirmed sizing mismatches, verify paste, wrap and history. Keep commands, dialog and file behavior unchanged."
  Verify Steps: "Trace Calc row adjustments, reproduce actual range edits in targeted tests, check Chrome geometry, history, manual height retention, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:00:49.219Z — VERIFY — ok

    By: CODER

    Note: Verified bf009e9e2 with 59 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped lint, typecheck and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:00:48.569Z, excerpt_hash=sha256:0b25de4354a0e418c5562b026af44d34f5e55c9b4cdc5fbeee88f5a53776be7e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220548-A3WZP0/blueprint/resolved-snapshot.json
    - old_digest: 9ddd5791c894258ebfdc6dd5c9c94c5bb0344b7c59611f73875b4f9e368d8ea7
    - current_digest: 9ddd5791c894258ebfdc6dd5c9c94c5bb0344b7c59611f73875b4f9e368d8ea7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220548-A3WZP0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220548-A3WZP0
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
  Findings: "Compared ScViewFunc::AdjustBlockHeight, ScColumn::GetOptimalHeight/GetNeededSize, ScUndoPaste::DoChange and ScUndoSelectionAttr::DoChange. Browser baselines kept wrapped and pasted rows at 17px. Attribute estimates clipped 75px of text into 73px and undo left a pasted row at 31px. Real device font metrics, shared grid wrapping policy and paste history adjustment fix these paths. Numeric wrapping no longer doubles a 17px row. A disjoint selection reset a gap from 720 to 256 twips. Apply and history now use marked row spans and independent sheet measurements. Manual sizes retained. Optional device metric only, file IO unchanged. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Audit Calc automatic row height for range edits

Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.

## Scope

- In scope: Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.
- Out of scope: unrelated refactors not required for "Audit Calc automatic row height for range edits".

## Plan

Compare connected Calc wrap and range edit paths with upstream block height adjustment. Correct confirmed sizing mismatches, verify paste, wrap and history. Keep commands, dialog and file behavior unchanged.

## Verify Steps

Trace Calc row adjustments, reproduce actual range edits in targeted tests, check Chrome geometry, history, manual height retention, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:00:49.219Z — VERIFY — ok

By: CODER

Note: Verified bf009e9e2 with 59 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped lint, typecheck and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:00:48.569Z, excerpt_hash=sha256:0b25de4354a0e418c5562b026af44d34f5e55c9b4cdc5fbeee88f5a53776be7e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220548-A3WZP0/blueprint/resolved-snapshot.json
- old_digest: 9ddd5791c894258ebfdc6dd5c9c94c5bb0344b7c59611f73875b4f9e368d8ea7
- current_digest: 9ddd5791c894258ebfdc6dd5c9c94c5bb0344b7c59611f73875b4f9e368d8ea7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220548-A3WZP0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220548-A3WZP0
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

Compared ScViewFunc::AdjustBlockHeight, ScColumn::GetOptimalHeight/GetNeededSize, ScUndoPaste::DoChange and ScUndoSelectionAttr::DoChange. Browser baselines kept wrapped and pasted rows at 17px. Attribute estimates clipped 75px of text into 73px and undo left a pasted row at 31px. Real device font metrics, shared grid wrapping policy and paste history adjustment fix these paths. Numeric wrapping no longer doubles a 17px row. A disjoint selection reset a gap from 720 to 256 twips. Apply and history now use marked row spans and independent sheet measurements. Manual sizes retained. Optional device metric only, file IO unchanged. Removed temporary Chrome config.

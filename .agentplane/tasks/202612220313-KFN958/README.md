---
id: "202612220313-KFN958"
title: "Audit Calc header drag selection across split panes"
result_summary: "Aligned Calc row and column header capture with ScHeaderFunctionSet on normal and frozen splits."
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
  updated_at: "2026-12-22T03:13:11.943Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T03:18:54.387Z"
  updated_by: "CODER"
  note: "Verified 57e63ab0b with 53 targeted tests and eight Chrome scenarios plus typecheck, build, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T03:18:54.881Z"
  updated_by: "EVALUATOR"
  note: "Both header axes now track the source pane and switch only on frozen crossings."
  evaluated_sha: "57e63ab0bf8c4938cc9c97179b1dcf565fcdb78c"
  blueprint_digest: "11efd44b8901e7ed5f741ef5ea8252bc6e4fd5e3af01e54529a1421773d3c1d6"
  evidence_refs:
    - ".agentplane/tasks/202612220313-KFN958/README.md"
    - ".agentplane/tasks/202612220313-KFN958/quality/20261222-031854881-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220313-KFN958/quality/20261222-031854881-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220313-KFN958/quality/20261222-031854881-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220313-KFN958/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/xlsx-split-grid.spec.ts"
    - "apps/office/src/sc/browser/presentation/ScGridWindow.tsx"
  findings:
    - "Both failing split gestures pass with a controlled Chrome clock and explicit selection checks."
commit:
  hash: "57e63ab0bf8c4938cc9c97179b1dcf565fcdb78c"
  message: "🐛 KFN958 code: retain Calc header drag capture across pane boundaries"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc header selection, capture and scrolling across split and frozen panes."
  -
    author: "CODER"
    body: "Verified: Verified header drag timing, frozen pane promotion and selected ranges with 53 targeted tests and 8 Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-22T03:13:12.305Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc header selection, capture and scrolling across split and frozen panes."
  -
    type: "verify"
    at: "2026-12-22T03:18:54.387Z"
    author: "CODER"
    state: "ok"
    note: "Verified 57e63ab0b with 53 targeted tests and eight Chrome scenarios plus typecheck, build, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T03:20:04.411Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified header drag timing, frozen pane promotion and selected ranges with 53 targeted tests and 8 Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-22T03:20:04.411Z"
doc_updated_by: "CODER"
description: "Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior."
sections:
  Summary: |-
    Audit Calc header drag selection across split panes

    Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.
  Scope: |-
    - In scope: Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc header drag selection across split panes".
  Plan: "Check Calc header selection, capture and scrolling across split and frozen panes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScHeaderFunctionSet and ScHeaderControl selection handlers. Run targeted Calc header unit and Chrome gesture checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T03:18:54.387Z — VERIFY — ok

    By: CODER

    Note: Verified 57e63ab0b with 53 targeted tests and eight Chrome scenarios plus typecheck, build, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:18:53.737Z, excerpt_hash=sha256:d2c38005beac6405289f669d0b0b2c709d38def4288c50d395af994a005a8e14

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220313-KFN958/blueprint/resolved-snapshot.json
    - old_digest: 11efd44b8901e7ed5f741ef5ea8252bc6e4fd5e3af01e54529a1421773d3c1d6
    - current_digest: 11efd44b8901e7ed5f741ef5ea8252bc6e4fd5e3af01e54529a1421773d3c1d6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220313-KFN958

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220313-KFN958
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
  Findings: "ScHeaderFunctionSet::SetCursorAtPoint in sc/source/ui/view/select.cxx tests one axis, skips the first sample beyond a frozen edge, and uses raw header coordinates. The VCL selection engine delays repeated outside moves by 50 ms. Before 57e63ab0b Chrome moved G12 to F12 before 49 ms for columns and still showed G12 at 50 ms for rows. Both now scroll twice on schedule, retain B3 and mark the expected cells. Frozen tests cover stationary replay and the zero pixel. Ran npm run test:calc -- calc-page-cursor.test calc-pointer-selection.test calc-header-sizing.test calc-cell-selection.test --maxWorkers=1 (53 passed), targeted Playwright xlsx-split-grid and header-gestures (8 passed, temporary Chrome config removed), vite build, npm run typecheck, scoped Prettier and ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Calc header drag selection across split panes

Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.

## Scope

- In scope: Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.
- Out of scope: unrelated refactors not required for "Audit Calc header drag selection across split panes".

## Plan

Check Calc header selection, capture and scrolling across split and frozen panes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScHeaderFunctionSet and ScHeaderControl selection handlers. Run targeted Calc header unit and Chrome gesture checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T03:18:54.387Z — VERIFY — ok

By: CODER

Note: Verified 57e63ab0b with 53 targeted tests and eight Chrome scenarios plus typecheck, build, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:18:53.737Z, excerpt_hash=sha256:d2c38005beac6405289f669d0b0b2c709d38def4288c50d395af994a005a8e14

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220313-KFN958/blueprint/resolved-snapshot.json
- old_digest: 11efd44b8901e7ed5f741ef5ea8252bc6e4fd5e3af01e54529a1421773d3c1d6
- current_digest: 11efd44b8901e7ed5f741ef5ea8252bc6e4fd5e3af01e54529a1421773d3c1d6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220313-KFN958

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220313-KFN958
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

ScHeaderFunctionSet::SetCursorAtPoint in sc/source/ui/view/select.cxx tests one axis, skips the first sample beyond a frozen edge, and uses raw header coordinates. The VCL selection engine delays repeated outside moves by 50 ms. Before 57e63ab0b Chrome moved G12 to F12 before 49 ms for columns and still showed G12 at 50 ms for rows. Both now scroll twice on schedule, retain B3 and mark the expected cells. Frozen tests cover stationary replay and the zero pixel. Ran npm run test:calc -- calc-page-cursor.test calc-pointer-selection.test calc-header-sizing.test calc-cell-selection.test --maxWorkers=1 (53 passed), targeted Playwright xlsx-split-grid and header-gestures (8 passed, temporary Chrome config removed), vite build, npm run typecheck, scoped Prettier and ESLint and git diff --cached --check.

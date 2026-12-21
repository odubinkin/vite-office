---
id: "202612211615-AZBSD5"
title: "Audit Calc travel across merged and hidden cells"
result_summary: "Aligned Calc cursor movement, scroll and selection after hiding rows and columns next to merged cells."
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
  updated_at: "2026-12-21T16:15:20.345Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T16:22:25.061Z"
  updated_by: "CODER"
  note: "Verified dbe122623 with 39 focused Calc unit tests and 17 Chrome scenarios plus build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T16:22:25.544Z"
  updated_by: "EVALUATOR"
  note: "Calc follows the native cursor after hiding an active row or column."
  evaluated_sha: "dbe1226236233d7eebc746e51796b1780d289865"
  blueprint_digest: "651b48cbb38ff1ab669c393c356ed95aacd1ba3a3d6e64ede1bf50b5618295f4"
  evidence_refs:
    - ".agentplane/tasks/202612211615-AZBSD5/README.md"
    - ".agentplane/tasks/202612211615-AZBSD5/quality/20261221-162225544-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211615-AZBSD5/quality/20261221-162225544-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211615-AZBSD5/quality/20261221-162225544-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211615-AZBSD5/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/source/ui/view/column-width.test.ts"
  findings:
    - "Both axes restore the incoming line through C3:D4, and offscreen displacement updates scroll and selection anchor."
commit:
  hash: "dbe1226236233d7eebc746e51796b1780d289865"
  message: "🐛 AZBSD5 code: follow Calc cursor through merges after hiding rows or columns"
comments:
  -
    author: "CODER"
    body: "Start: inspect grid cursor movement in Calc."
  -
    author: "CODER"
    body: "Verified: 39 focused Calc tests and 17 Chrome scenarios, build, typecheck, scoped lint and whitespace checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T16:15:20.706Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect grid cursor movement in Calc."
  -
    type: "verify"
    at: "2026-12-21T16:22:25.061Z"
    author: "CODER"
    state: "ok"
    note: "Verified dbe122623 with 39 focused Calc unit tests and 17 Chrome scenarios plus build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T16:23:35.219Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 39 focused Calc tests and 17 Chrome scenarios, build, typecheck, scoped lint and whitespace checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T16:23:35.219Z"
doc_updated_by: "CODER"
description: "Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows."
sections:
  Summary: |-
    Audit Calc travel across merged and hidden cells

    Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.
  Scope: |-
    - In scope: Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Calc travel across merged and hidden cells".
  Plan: "Check merged and hidden cell travel, Enter, Tab and arrows against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc grid cursor and mark movement. Run focused Calc unit and browser tests for merged and hidden axes. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T16:22:25.061Z — VERIFY — ok

    By: CODER

    Note: Verified dbe122623 with 39 focused Calc unit tests and 17 Chrome scenarios plus build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:22:24.437Z, excerpt_hash=sha256:3cf14297260b704c91fcb6d4da1e1cb36db5cf15b34c37d8cded19b696924846

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211615-AZBSD5/blueprint/resolved-snapshot.json
    - old_digest: 651b48cbb38ff1ab669c393c356ed95aacd1ba3a3d6e64ede1bf50b5618295f4
    - current_digest: 651b48cbb38ff1ab669c393c356ed95aacd1ba3a3d6e64ede1bf50b5618295f4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211615-AZBSD5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211615-AZBSD5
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
  Findings: "Native viewfunc.cxx SetWidthOrHeight calls tabview3.cxx MoveCursorRel with line follow. Before the change, hiding B from B4 beside C3:D4 produced C4 in Chrome. A scrolled view retained column index 27 instead of 2. Reused GetRelativeCursor, preserved the incoming axis when clearing marks and synchronized the anchor and viewport after displacement. Passed npm run test:calc -- column-width.test.ts cell-indent-row-height.test.ts tabview3.test.ts tabview2-protection.test.ts cell-merge-history.test.ts --maxWorkers=1 (39), Vite build, Chrome Playwright calc/cell-selection calc/header-gestures (17, temporary Chrome config removed), npm run typecheck, scoped ESLint and git diff --check."
id_source: "generated"
---
## Summary

Audit Calc travel across merged and hidden cells

Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.

## Scope

- In scope: Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit Calc travel across merged and hidden cells".

## Plan

Check merged and hidden cell travel, Enter, Tab and arrows against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc grid cursor and mark movement. Run focused Calc unit and browser tests for merged and hidden axes. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T16:22:25.061Z — VERIFY — ok

By: CODER

Note: Verified dbe122623 with 39 focused Calc unit tests and 17 Chrome scenarios plus build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:22:24.437Z, excerpt_hash=sha256:3cf14297260b704c91fcb6d4da1e1cb36db5cf15b34c37d8cded19b696924846

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211615-AZBSD5/blueprint/resolved-snapshot.json
- old_digest: 651b48cbb38ff1ab669c393c356ed95aacd1ba3a3d6e64ede1bf50b5618295f4
- current_digest: 651b48cbb38ff1ab669c393c356ed95aacd1ba3a3d6e64ede1bf50b5618295f4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211615-AZBSD5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211615-AZBSD5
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

Native viewfunc.cxx SetWidthOrHeight calls tabview3.cxx MoveCursorRel with line follow. Before the change, hiding B from B4 beside C3:D4 produced C4 in Chrome. A scrolled view retained column index 27 instead of 2. Reused GetRelativeCursor, preserved the incoming axis when clearing marks and synchronized the anchor and viewport after displacement. Passed npm run test:calc -- column-width.test.ts cell-indent-row-height.test.ts tabview3.test.ts tabview2-protection.test.ts cell-merge-history.test.ts --maxWorkers=1 (39), Vite build, Chrome Playwright calc/cell-selection calc/header-gestures (17, temporary Chrome config removed), npm run typecheck, scoped ESLint and git diff --check.

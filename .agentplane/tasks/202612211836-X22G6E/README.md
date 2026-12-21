---
id: "202612211836-X22G6E"
title: "Audit Calc selection travel across merged ranges"
result_summary: "Aligned shifted Calc Home and End selection with native cursor and merged cell boundaries."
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
  updated_at: "2026-12-21T18:36:22.413Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T18:40:13.754Z"
  updated_by: "CODER"
  note: "Verified 1519b8ad9 including 30 focused Calc Vitest tests, 11 Chrome checks, typecheck, build, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T18:40:14.246Z"
  updated_by: "EVALUATOR"
  note: "Calc now resolves shifted row and sheet endpoints from the native cursor."
  evaluated_sha: "1519b8ad9555adfc5d6f8e8204b274c3e7a6e14c"
  blueprint_digest: "99de4d52e79e156e6a06547fd36f4bc916ceb95c5cf8a408047a73473d51a968"
  evidence_refs:
    - ".agentplane/tasks/202612211836-X22G6E/README.md"
    - ".agentplane/tasks/202612211836-X22G6E/quality/20261221-184014246-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211836-X22G6E/quality/20261221-184014246-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211836-X22G6E/quality/20261221-184014246-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211836-X22G6E/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Chrome and mounted grid agree after merged selection reversals. Hidden first column and Ctrl variants covered."
commit:
  hash: "1519b8ad9555adfc5d6f8e8204b274c3e7a6e14c"
  message: "🐛 X22G6E code: resolve shifted Calc Home and End from the fixed cursor"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Shift arrow selection reversal across merged ranges."
  -
    author: "CODER"
    body: "Verified: Calc merged selection passed 30 targeted Vitest tests and 11 Chrome scenarios."
events:
  -
    type: "status"
    at: "2026-12-21T18:36:22.777Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Shift arrow selection reversal across merged ranges."
  -
    type: "verify"
    at: "2026-12-21T18:40:13.754Z"
    author: "CODER"
    state: "ok"
    note: "Verified 1519b8ad9 including 30 focused Calc Vitest tests, 11 Chrome checks, typecheck, build, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T18:41:09.865Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc merged selection passed 30 targeted Vitest tests and 11 Chrome scenarios."
doc_version: 3
doc_updated_at: "2026-12-21T18:41:09.866Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions."
sections:
  Summary: |-
    Audit Calc selection travel across merged ranges

    Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.
  Scope: |-
    - In scope: Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.
    - Out of scope: unrelated refactors not required for "Audit Calc selection travel across merged ranges".
  Plan: "Check Calc Shift arrow selection reversal across merged ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScTabView selection and cursor movement in tabview.cxx. Run targeted Calc keyboard selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T18:40:13.754Z — VERIFY — ok

    By: CODER

    Note: Verified 1519b8ad9 including 30 focused Calc Vitest tests, 11 Chrome checks, typecheck, build, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:40:13.076Z, excerpt_hash=sha256:8aeb562daffa00706c2429350e42827632aa6cdb5e077790a0e5e9338142f2e4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211836-X22G6E/blueprint/resolved-snapshot.json
    - old_digest: 99de4d52e79e156e6a06547fd36f4bc916ceb95c5cf8a408047a73473d51a968
    - current_digest: 99de4d52e79e156e6a06547fd36f4bc916ceb95c5cf8a408047a73473d51a968
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211836-X22G6E

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211836-X22G6E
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
  Findings: "Compared ScCellShell::ExecutePage, ScTabView::MoveCursorEnd and MoveCursorRel, ScViewData::GetMoveCursor and ScViewFunctionSet::SetCursorAtCell. Shift+Home followed by Shift+End from merged C3:D4 selected C2:G4 in Chrome and the mounted test. The endpoint now uses the fixed cursor, applies hidden and protected destination rules and marks the complete merge through G4 from C3. Arrow, area and page expansion retain their separate ExpandBlock path. npm run test:calc -- calc-page-cursor.test.tsx calc-cursor-commands.test.tsx tabview2-protection.test.ts row-visibility.test.ts column-geometry.test.ts --maxWorkers=1 passed 30. Playwright calc/cell-selection passed 11 with installed Chrome and the temporary config removed. Typecheck, Vite build, scoped Prettier, ESLint and git diff --check passed."
id_source: "generated"
---
## Summary

Audit Calc selection travel across merged ranges

Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.

## Scope

- In scope: Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.
- Out of scope: unrelated refactors not required for "Audit Calc selection travel across merged ranges".

## Plan

Check Calc Shift arrow selection reversal across merged ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScTabView selection and cursor movement in tabview.cxx. Run targeted Calc keyboard selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T18:40:13.754Z — VERIFY — ok

By: CODER

Note: Verified 1519b8ad9 including 30 focused Calc Vitest tests, 11 Chrome checks, typecheck, build, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:40:13.076Z, excerpt_hash=sha256:8aeb562daffa00706c2429350e42827632aa6cdb5e077790a0e5e9338142f2e4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211836-X22G6E/blueprint/resolved-snapshot.json
- old_digest: 99de4d52e79e156e6a06547fd36f4bc916ceb95c5cf8a408047a73473d51a968
- current_digest: 99de4d52e79e156e6a06547fd36f4bc916ceb95c5cf8a408047a73473d51a968
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211836-X22G6E

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211836-X22G6E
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

Compared ScCellShell::ExecutePage, ScTabView::MoveCursorEnd and MoveCursorRel, ScViewData::GetMoveCursor and ScViewFunctionSet::SetCursorAtCell. Shift+Home followed by Shift+End from merged C3:D4 selected C2:G4 in Chrome and the mounted test. The endpoint now uses the fixed cursor, applies hidden and protected destination rules and marks the complete merge through G4 from C3. Arrow, area and page expansion retain their separate ExpandBlock path. npm run test:calc -- calc-page-cursor.test.tsx calc-cursor-commands.test.tsx tabview2-protection.test.ts row-visibility.test.ts column-geometry.test.ts --maxWorkers=1 passed 30. Playwright calc/cell-selection passed 11 with installed Chrome and the temporary config removed. Typecheck, Vite build, scoped Prettier, ESLint and git diff --check passed.

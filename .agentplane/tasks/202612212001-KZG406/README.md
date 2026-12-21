---
id: "202612212001-KZG406"
title: "Audit existing Calc input and selection preferences in grid interaction"
result_summary: "Aligned Calc Select All preference, corner press timing and formula focus."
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
  updated_at: "2026-12-21T20:01:57.477Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T20:06:03.600Z"
  updated_by: "CODER"
  note: "Verified 6db47b64c with 39 Calc tests and 19 Chrome scenarios, scoped lint, build, type and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T20:06:04.087Z"
  updated_by: "EVALUATOR"
  note: "Existing corner and Select All paths match upstream timing and preference."
  evaluated_sha: "6db47b64cd77e88dcf67bf18857db024b4dfe6eb"
  blueprint_digest: "98d4f679c2b3bb9d8ecff150e8154a9b5b03c8ad317ff6bc5d8a11862ed575c1"
  evidence_refs:
    - ".agentplane/tasks/202612212001-KZG406/README.md"
    - ".agentplane/tasks/202612212001-KZG406/quality/20261221-200604087-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212001-KZG406/quality/20261221-200604087-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212001-KZG406/quality/20261221-200604087-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212001-KZG406/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/header-gestures.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-data-selection.test.tsx"
    - "apps/office/src/sc/browser/presentation/calc-pointer-selection.test.tsx"
  findings:
    - "Formula text and editor focus persist on press. Sheet selection honors the configured first-range setting."
commit:
  hash: "6db47b64cd77e88dcf67bf18857db024b4dfe6eb"
  message: "🐛 KZG406 code: match Calc corner presses and configured Select All behavior"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc input preferences and grid selection with keyboard and mouse."
  -
    author: "CODER"
    body: "Verified: Verified selection preferences and corner gestures with 39 scoped tests and 19 Chrome cases."
events:
  -
    type: "status"
    at: "2026-12-21T20:01:57.836Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc input preferences and grid selection with keyboard and mouse."
  -
    type: "verify"
    at: "2026-12-21T20:06:03.600Z"
    author: "CODER"
    state: "ok"
    note: "Verified 6db47b64c with 39 Calc tests and 19 Chrome scenarios, scoped lint, build, type and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T20:07:12.918Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified selection preferences and corner gestures with 39 scoped tests and 19 Chrome cases."
doc_version: 3
doc_updated_at: "2026-12-21T20:07:12.919Z"
doc_updated_by: "CODER"
description: "Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests."
sections:
  Summary: |-
    Audit existing Calc input and selection preferences in grid interaction

    Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.
  Scope: |-
    - In scope: Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.
    - Out of scope: unrelated refactors not required for "Audit existing Calc input and selection preferences in grid interaction".
  Plan: "Check Calc input preferences and grid selection with keyboard and mouse against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc.xcs, ScInputOptions and grid interaction handlers. Run targeted Calc selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T20:06:03.600Z — VERIFY — ok

    By: CODER

    Note: Verified 6db47b64c with 39 Calc tests and 19 Chrome scenarios, scoped lint, build, type and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:06:03.006Z, excerpt_hash=sha256:d024d892f6a46b625fd4128fa7269c0f98cf79d30d39927689a12717b6cbfcf7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212001-KZG406/blueprint/resolved-snapshot.json
    - old_digest: 98d4f679c2b3bb9d8ecff150e8154a9b5b03c8ad317ff6bc5d8a11862ed575c1
    - current_digest: 98d4f679c2b3bb9d8ecff150e8154a9b5b03c8ad317ff6bc5d8a11862ed575c1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212001-KZG406

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212001-KZG406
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
  Findings: "ScCornerButton::MouseButtonDown in tabview.cxx takes grid focus on press, passes the Ctrl modifier to SelectAll and ignores formula mode. cellsh3.cxx SID_SELECTALL reads Calc.xcs SelectRangeBeforeAll (true by default). Before correction Chrome reported D4 unselected during press and focused Vitest cases showed an unwanted full-sheet formula reference and ignored false override. After correction npm run test:calc targeting calc-pointer-selection, calc-data-selection, calc-general-options, calc-cell-selection and calc-presenters passed 39 tests. Vite build and Playwright calc/header-gestures and calc/cell-selection passed all 19 Chrome tests. npm run typecheck, scoped ESLint and git diff --check passed. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit existing Calc input and selection preferences in grid interaction

Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.

## Scope

- In scope: Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.
- Out of scope: unrelated refactors not required for "Audit existing Calc input and selection preferences in grid interaction".

## Plan

Check Calc input preferences and grid selection with keyboard and mouse against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc.xcs, ScInputOptions and grid interaction handlers. Run targeted Calc selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T20:06:03.600Z — VERIFY — ok

By: CODER

Note: Verified 6db47b64c with 39 Calc tests and 19 Chrome scenarios, scoped lint, build, type and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:06:03.006Z, excerpt_hash=sha256:d024d892f6a46b625fd4128fa7269c0f98cf79d30d39927689a12717b6cbfcf7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212001-KZG406/blueprint/resolved-snapshot.json
- old_digest: 98d4f679c2b3bb9d8ecff150e8154a9b5b03c8ad317ff6bc5d8a11862ed575c1
- current_digest: 98d4f679c2b3bb9d8ecff150e8154a9b5b03c8ad317ff6bc5d8a11862ed575c1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212001-KZG406

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212001-KZG406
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

ScCornerButton::MouseButtonDown in tabview.cxx takes grid focus on press, passes the Ctrl modifier to SelectAll and ignores formula mode. cellsh3.cxx SID_SELECTALL reads Calc.xcs SelectRangeBeforeAll (true by default). Before correction Chrome reported D4 unselected during press and focused Vitest cases showed an unwanted full-sheet formula reference and ignored false override. After correction npm run test:calc targeting calc-pointer-selection, calc-data-selection, calc-general-options, calc-cell-selection and calc-presenters passed 39 tests. Vite build and Playwright calc/header-gestures and calc/cell-selection passed all 19 Chrome tests. npm run typecheck, scoped ESLint and git diff --check passed. Temporary Chrome config removed.

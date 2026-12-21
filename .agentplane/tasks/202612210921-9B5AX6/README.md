---
id: "202612210921-9B5AX6"
title: "Align Calc grid selection autoscroll timing with upstream"
result_summary: "Aligned Calc drag repeat timing for grid selection and autofill."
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
  updated_at: "2026-12-21T09:22:06.523Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T09:38:04.779Z"
  updated_by: "CODER"
  note: "Verified e3fc417fc with 15 focused Calc pointer and autofill checks, office types, scoped lint and diff whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T09:38:07.269Z"
  updated_by: "EVALUATOR"
  note: "Calc grid repeat timing follows selection distance and header defaults."
  evaluated_sha: "e3fc417fc4fd42b2d2d6cf52a0b35e9e10cc760c"
  blueprint_digest: "1f5e2c066d4979819e2a0a88554dcd244ca1607856e6c5aea986b16fbeaf3181"
  evidence_refs:
    - ".agentplane/tasks/202612210921-9B5AX6/README.md"
    - ".agentplane/tasks/202612210921-9B5AX6/quality/20261221-093807269-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210921-9B5AX6/quality/20261221-093807269-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210921-9B5AX6/quality/20261221-093807269-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210921-9B5AX6/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-pointer-selection.test.tsx"
    - "apps/office/src/sc/browser/presentation/calc-grid-pointer.ts"
  findings:
    - "Reproduced a delayed repeat and checked the corrected 150 ms boundary and cancellation."
commit:
  hash: "e3fc417fc4fd42b2d2d6cf52a0b35e9e10cc760c"
  message: "🐛 9B5AX6 code: match Calc grid drag repeat timing to selection distance"
comments:
  -
    author: "CODER"
    body: "Start: trace Calc grid selection repeat and align pointer timing and cleanup with upstream."
  -
    author: "CODER"
    body: "Verified: accelerated selection repeat and header timing pass focused Calc tests and type checks."
events:
  -
    type: "status"
    at: "2026-12-21T09:22:06.887Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc grid selection repeat and align pointer timing and cleanup with upstream."
  -
    type: "verify"
    at: "2026-12-21T09:38:04.779Z"
    author: "CODER"
    state: "ok"
    note: "Verified e3fc417fc with 15 focused Calc pointer and autofill checks, office types, scoped lint and diff whitespace."
  -
    type: "status"
    at: "2026-12-21T09:42:27.726Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: accelerated selection repeat and header timing pass focused Calc tests and type checks."
doc_version: 3
doc_updated_at: "2026-12-21T09:42:27.728Z"
doc_updated_by: "CODER"
description: "Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls."
sections:
  Summary: |-
    Align Calc grid selection autoscroll timing with upstream

    Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.
  Scope: |-
    - In scope: Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.
    - Out of scope: unrelated refactors not required for "Align Calc grid selection autoscroll timing with upstream".
  Plan: "Trace native grid and header repeat rules, correct the connected pointer paths and cover timing and release with focused tests."
  Verify Steps: "Compare select.cxx and seleng with browser handlers. Run focused Calc pointer and autofill tests, scoped ESLint, office types and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T09:38:04.779Z — VERIFY — ok

    By: CODER

    Note: Verified e3fc417fc with 15 focused Calc pointer and autofill checks, office types, scoped lint and diff whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:38:01.974Z, excerpt_hash=sha256:1edc4f736ed8f0890ed3b441d83c0ebd6a96e165a37f26827270a0a4e66453ff

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210921-9B5AX6/blueprint/resolved-snapshot.json
    - old_digest: 1f5e2c066d4979819e2a0a88554dcd244ca1607856e6c5aea986b16fbeaf3181
    - current_digest: 1f5e2c066d4979819e2a0a88554dcd244ca1607856e6c5aea986b16fbeaf3181
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210921-9B5AX6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210921-9B5AX6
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
  Findings: "Scope covers connected grid selection and fill repeat timing. Evidence from vendor/libreoffice-reference/sc/source/ui/view/select.cxx CalcUpdateInterval and SetCursorAtPoint, include/vcl/seleng.hxx and vcl/source/window/seleng.cxx SetUpdateInterval establishes the fastest axis, 25 ms floor and default header interval of 50 ms. Browser viewport bounds approximate the native desktop. Before correction the repeat test at half margin still showed row 3 after 150 ms. Result for e3fc417fc passed npm run test:calc -- calc-pointer-selection.test.tsx calc-auto-fill.test.tsx in apps/office (15 checks), npm run typecheck, scoped ESLint --max-warnings 0 and git diff --check. Tests cover release, Escape and frozen fill tracking."
id_source: "generated"
---
## Summary

Align Calc grid selection autoscroll timing with upstream

Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.

## Scope

- In scope: Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.
- Out of scope: unrelated refactors not required for "Align Calc grid selection autoscroll timing with upstream".

## Plan

Trace native grid and header repeat rules, correct the connected pointer paths and cover timing and release with focused tests.

## Verify Steps

Compare select.cxx and seleng with browser handlers. Run focused Calc pointer and autofill tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T09:38:04.779Z — VERIFY — ok

By: CODER

Note: Verified e3fc417fc with 15 focused Calc pointer and autofill checks, office types, scoped lint and diff whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:38:01.974Z, excerpt_hash=sha256:1edc4f736ed8f0890ed3b441d83c0ebd6a96e165a37f26827270a0a4e66453ff

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210921-9B5AX6/blueprint/resolved-snapshot.json
- old_digest: 1f5e2c066d4979819e2a0a88554dcd244ca1607856e6c5aea986b16fbeaf3181
- current_digest: 1f5e2c066d4979819e2a0a88554dcd244ca1607856e6c5aea986b16fbeaf3181
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210921-9B5AX6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210921-9B5AX6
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

Scope covers connected grid selection and fill repeat timing. Evidence from vendor/libreoffice-reference/sc/source/ui/view/select.cxx CalcUpdateInterval and SetCursorAtPoint, include/vcl/seleng.hxx and vcl/source/window/seleng.cxx SetUpdateInterval establishes the fastest axis, 25 ms floor and default header interval of 50 ms. Browser viewport bounds approximate the native desktop. Before correction the repeat test at half margin still showed row 3 after 150 ms. Result for e3fc417fc passed npm run test:calc -- calc-pointer-selection.test.tsx calc-auto-fill.test.tsx in apps/office (15 checks), npm run typecheck, scoped ESLint --max-warnings 0 and git diff --check. Tests cover release, Escape and frozen fill tracking.

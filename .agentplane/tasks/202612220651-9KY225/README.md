---
id: "202612220651-9KY225"
title: "Check IME composition and mixed-script Calc editing"
result_summary: "Aligned Calc IME composition and completion."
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
  updated_at: "2026-12-22T06:51:44.236Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:57:51.609Z"
  updated_by: "CODER"
  note: "Verified 297410d37 with 44 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:57:52.107Z"
  updated_by: "EVALUATOR"
  note: "Calc in-cell IME updates the input line and completes only after confirmation."
  evaluated_sha: "297410d37ef5cfe03bd7cfc8d20b4e5011c6488b"
  blueprint_digest: "01e68333a4776af0b4e2684be968b85db80ee57faf4e0e29f0b9864dcdcb6fca"
  evidence_refs:
    - ".agentplane/tasks/202612220651-9KY225/README.md"
    - ".agentplane/tasks/202612220651-9KY225/quality/20261222-065752107-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220651-9KY225/quality/20261222-065752107-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220651-9KY225/quality/20261222-065752107-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220651-9KY225/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-text-fit.spec.ts"
    - "apps/office/src/sc/browser/presentation/cell-input-selection.ts"
    - "apps/office/src/sc/browser/presentation/ScCellInput.tsx"
  findings:
    - "All six Chrome composition checks and adjacent editing scenarios passed."
commit:
  hash: "297410d37ef5cfe03bd7cfc8d20b4e5011c6488b"
  message: "🐛 9KY225 code: mirror live Calc IME drafts and complete on confirmation"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc IME composition and mixed script editing with upstream."
  -
    author: "CODER"
    body: "Verified: 44 targeted tests, 13 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:51:44.594Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc IME composition and mixed script editing with upstream."
  -
    type: "verify"
    at: "2026-12-22T06:57:51.609Z"
    author: "CODER"
    state: "ok"
    note: "Verified 297410d37 with 44 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:59:17.857Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 44 targeted tests, 13 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:59:17.858Z"
doc_updated_by: "CODER"
description: "Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation."
sections:
  Summary: |-
    Check IME composition and mixed-script Calc editing

    Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.
  Scope: |-
    - In scope: Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.
    - Out of scope: unrelated refactors not required for "Check IME composition and mixed-script Calc editing".
  Plan: "Audit connected Calc in-cell composition and mixed-script editing. Reproduce and fix discrepancies against upstream. Check horizontal and vertical input and preserve existing dialog and file behavior."
  Verify Steps: "Trace native composition and Calc browser handlers. Check mixed text and IME updates, confirmation and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:57:51.609Z — VERIFY — ok

    By: CODER

    Note: Verified 297410d37 with 44 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:57:50.953Z, excerpt_hash=sha256:64db54091e08241938a7ac3ef97cfb7321e20883b1b8c928a27a2daccbfb8393

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220651-9KY225/blueprint/resolved-snapshot.json
    - old_digest: 01e68333a4776af0b4e2684be968b85db80ee57faf4e0e29f0b9864dcdcb6fca
    - current_digest: 01e68333a4776af0b4e2684be968b85db80ee57faf4e0e29f0b9864dcdcb6fca
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220651-9KY225

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220651-9KY225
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
  Findings: "EditEngine updates the provisional range and ScInputHandler refreshes the model on each composition command, invoking AutoInput after EndExtTextInput. Chrome CDP reproduced stale input lines on wrapped and vertical surfaces and missing completion on confirmation. Active drafts now update without replacing the composing DOM or selecting the candidate. Tested cancellation, selected suffix replacement, mixed Latin and Japanese glyphs, direct font formatting, commit and Undo. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Check IME composition and mixed-script Calc editing

Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.

## Scope

- In scope: Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.
- Out of scope: unrelated refactors not required for "Check IME composition and mixed-script Calc editing".

## Plan

Audit connected Calc in-cell composition and mixed-script editing. Reproduce and fix discrepancies against upstream. Check horizontal and vertical input and preserve existing dialog and file behavior.

## Verify Steps

Trace native composition and Calc browser handlers. Check mixed text and IME updates, confirmation and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:57:51.609Z — VERIFY — ok

By: CODER

Note: Verified 297410d37 with 44 targeted Calc tests, 13 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:57:50.953Z, excerpt_hash=sha256:64db54091e08241938a7ac3ef97cfb7321e20883b1b8c928a27a2daccbfb8393

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220651-9KY225/blueprint/resolved-snapshot.json
- old_digest: 01e68333a4776af0b4e2684be968b85db80ee57faf4e0e29f0b9864dcdcb6fca
- current_digest: 01e68333a4776af0b4e2684be968b85db80ee57faf4e0e29f0b9864dcdcb6fca
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220651-9KY225

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220651-9KY225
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

EditEngine updates the provisional range and ScInputHandler refreshes the model on each composition command, invoking AutoInput after EndExtTextInput. Chrome CDP reproduced stale input lines on wrapped and vertical surfaces and missing completion on confirmation. Active drafts now update without replacing the composing DOM or selecting the candidate. Tested cancellation, selected suffix replacement, mixed Latin and Japanese glyphs, direct font formatting, commit and Undo. Temporary Chrome configuration removed.

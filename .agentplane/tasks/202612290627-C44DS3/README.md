---
id: "202612290627-C44DS3"
title: "Audit Calc arrow travel and selection against native view code"
result_summary: "skip hidden Calc pane origins before recounting visible cells"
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
  updated_at: "2026-12-29T06:27:46.426Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T06:34:14.719Z"
  updated_by: "CODER"
  note: "24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T06:34:15.564Z"
  updated_by: "EVALUATOR"
  note: "skip hidden Calc pane origins before recounting visible cells"
  evaluated_sha: "a14bdea0bff3902bdebc33c36bd62fc0cc6dd26b"
  blueprint_digest: "9597f825abcee99c91ef749e66c8dab2d42251c37a887dd0390e6fc95a7ebf2c"
  evidence_refs:
    - ".agentplane/tasks/202612290627-C44DS3/README.md"
    - ".agentplane/tasks/202612290627-C44DS3/quality/20261229-063415564-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290627-C44DS3/quality/20261229-063415564-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290627-C44DS3/quality/20261229-063415564-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290627-C44DS3/blueprint/resolved-snapshot.json"
    - "a14bdea0bff3902bdebc33c36bd62fc0cc6dd26b"
  findings:
    - "24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed."
commit:
  hash: "a14bdea0bff3902bdebc33c36bd62fc0cc6dd26b"
  message: "🐛 C44DS3 code: skip hidden Calc pane origins before recounting visible cells"
comments:
  -
    author: "CODER"
    body: "Start: audit Calc travel against pinned source and verify existing grid interaction."
  -
    author: "CODER"
    body: "Verified: 24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed."
events:
  -
    type: "status"
    at: "2026-12-29T06:27:46.808Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit Calc travel against pinned source and verify existing grid interaction."
  -
    type: "verify"
    at: "2026-12-29T06:34:14.719Z"
    author: "CODER"
    state: "ok"
    note: "24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed."
  -
    type: "status"
    at: "2026-12-29T06:35:44.083Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed."
doc_version: 3
doc_updated_at: "2026-12-29T06:35:44.084Z"
doc_updated_by: "CODER"
description: "Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests."
sections:
  Summary: |-
    Audit Calc arrow travel and selection against native view code

    Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.
  Scope: |-
    - In scope: Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc arrow travel and selection against native view code".
  Plan: "Compare arrow motion and selection against native Calc view code, repair confirmed differences in the existing command path and prove with targeted tests."
  Verify Steps: "Run focused Calc travel unit and browser tests, production build, scoped lint and git diff --check. Compare with pinned Calc view sources."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T06:34:14.719Z — VERIFY — ok

    By: CODER

    Note: 24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:34:13.767Z, excerpt_hash=sha256:6fd1d845197088483097f363bb8a5e9b3f81df377925019f3fc3804bed3e212b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290627-C44DS3/blueprint/resolved-snapshot.json
    - old_digest: 9597f825abcee99c91ef749e66c8dab2d42251c37a887dd0390e6fc95a7ebf2c
    - current_digest: 9597f825abcee99c91ef749e66c8dab2d42251c37a887dd0390e6fc95a7ebf2c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290627-C44DS3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290627-C44DS3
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
  Findings: |-
    Command: npm run test:calc -- viewdata.page.test tabview2-protection.test and focused Playwright cell-selection and formula-pointing cases.
    Result: pass
    Evidence: Baseline returned 8 instead of 9. Both axes match ScTabView::AlignToCursor in tabview3.cxx after skipping the hidden run before recounting.
    Scope: Existing Calc viewport following only.
id_source: "generated"
---
## Summary

Audit Calc arrow travel and selection against native view code

Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.

## Scope

- In scope: Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc arrow travel and selection against native view code".

## Plan

Compare arrow motion and selection against native Calc view code, repair confirmed differences in the existing command path and prove with targeted tests.

## Verify Steps

Run focused Calc travel unit and browser tests, production build, scoped lint and git diff --check. Compare with pinned Calc view sources.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T06:34:14.719Z — VERIFY — ok

By: CODER

Note: 24 focused Calc unit tests and 8 browser tests passed. Production build, scoped ESLint and git diff --check passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:34:13.767Z, excerpt_hash=sha256:6fd1d845197088483097f363bb8a5e9b3f81df377925019f3fc3804bed3e212b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290627-C44DS3/blueprint/resolved-snapshot.json
- old_digest: 9597f825abcee99c91ef749e66c8dab2d42251c37a887dd0390e6fc95a7ebf2c
- current_digest: 9597f825abcee99c91ef749e66c8dab2d42251c37a887dd0390e6fc95a7ebf2c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290627-C44DS3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290627-C44DS3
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

Command: npm run test:calc -- viewdata.page.test tabview2-protection.test and focused Playwright cell-selection and formula-pointing cases.
Result: pass
Evidence: Baseline returned 8 instead of 9. Both axes match ScTabView::AlignToCursor in tabview3.cxx after skipping the hidden run before recounting.
Scope: Existing Calc viewport following only.

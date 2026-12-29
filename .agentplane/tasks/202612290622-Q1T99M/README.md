---
id: "202612290622-Q1T99M"
title: "Keep the Calc grid usable on short screens"
result_summary: "keep the Calc worksheet beside its tools on short screens"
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
  updated_at: "2026-12-29T06:22:30.973Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T06:25:33.150Z"
  updated_by: "CODER"
  note: "15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T06:25:33.962Z"
  updated_by: "EVALUATOR"
  note: "keep the Calc worksheet beside its tools on short screens"
  evaluated_sha: "17fca8680567a5ecbc1703c2c11546f7ebb7bdba"
  blueprint_digest: "db9c8065cb5f107832a97f8006a876bd9c1c314995c79c1a9bb2acc325638eff"
  evidence_refs:
    - ".agentplane/tasks/202612290622-Q1T99M/README.md"
    - ".agentplane/tasks/202612290622-Q1T99M/quality/20261229-062533962-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290622-Q1T99M/quality/20261229-062533962-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290622-Q1T99M/quality/20261229-062533962-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290622-Q1T99M/blueprint/resolved-snapshot.json"
    - "17fca8680567a5ecbc1703c2c11546f7ebb7bdba"
  findings:
    - "15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace."
commit:
  hash: "17fca8680567a5ecbc1703c2c11546f7ebb7bdba"
  message: "🐛 Q1T99M code: keep the Calc worksheet beside its tools on short screens"
comments:
  -
    author: "CODER"
    body: "Start: correct the short-screen Calc worksheet in the connected UI audit."
  -
    author: "CODER"
    body: "Verified: 15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-29T06:22:31.333Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: correct the short-screen Calc worksheet in the connected UI audit."
  -
    type: "verify"
    at: "2026-12-29T06:25:33.150Z"
    author: "CODER"
    state: "ok"
    note: "15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-29T06:26:57.983Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-29T06:26:57.983Z"
doc_updated_by: "CODER"
description: "Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage."
sections:
  Summary: |-
    Keep the Calc grid usable on short screens

    Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.
  Scope: |-
    - In scope: Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.
    - Out of scope: unrelated refactors not required for "Keep the Calc grid usable on short screens".
  Plan: "Inspect the short-screen worksheet layout, keep first cells actionable without hiding commands, and check click and edit with targeted browser tests."
  Verify Steps: "Targeted Chromium checks for Calc grid interaction, dialog and sidebar layouts, production build, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T06:25:33.150Z — VERIFY — ok

    By: CODER

    Note: 15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:25:32.262Z, excerpt_hash=sha256:e8384c629a1f91a37b63de09f2c2044d1118e52ca5adaefa1ee244ea95c6f4db

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290622-Q1T99M/blueprint/resolved-snapshot.json
    - old_digest: db9c8065cb5f107832a97f8006a876bd9c1c314995c79c1a9bb2acc325638eff
    - current_digest: db9c8065cb5f107832a97f8006a876bd9c1c314995c79c1a9bb2acc325638eff
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290622-Q1T99M

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290622-Q1T99M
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
    Command: npm run build, scoped ESLint, git diff --check, npm run test:calc -- calc-functions-sidebar.test calc-number-format-sidebar.test --maxWorkers=1 and node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 functions-sidebar.spec.ts dialog-surfaces.spec.ts sheet-context-menu.spec.ts
    Result: pass
    Evidence: 15 Vitest and 11 Chromium cases. At 640x360 A1 receives clicks with the rail collapsed or expanded. Editing A1 opens the populated sheet confirmation as expected. Desktop and phone scenarios also passed.
    Scope: the Calc sheet dock below the desktop breakpoint on short screens. Logs in .agentplane/tmp/dialog-review.
id_source: "generated"
---
## Summary

Keep the Calc grid usable on short screens

Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.

## Scope

- In scope: Resolve the 640x360 hidden first row found while checking dialog layout. Preserve normal worksheet, dock and dialog behavior with targeted browser coverage.
- Out of scope: unrelated refactors not required for "Keep the Calc grid usable on short screens".

## Plan

Inspect the short-screen worksheet layout, keep first cells actionable without hiding commands, and check click and edit with targeted browser tests.

## Verify Steps

Targeted Chromium checks for Calc grid interaction, dialog and sidebar layouts, production build, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T06:25:33.150Z — VERIFY — ok

By: CODER

Note: 15 focused unit tests and 11 Chromium scenarios passed along with build, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:25:32.262Z, excerpt_hash=sha256:e8384c629a1f91a37b63de09f2c2044d1118e52ca5adaefa1ee244ea95c6f4db

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290622-Q1T99M/blueprint/resolved-snapshot.json
- old_digest: db9c8065cb5f107832a97f8006a876bd9c1c314995c79c1a9bb2acc325638eff
- current_digest: db9c8065cb5f107832a97f8006a876bd9c1c314995c79c1a9bb2acc325638eff
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290622-Q1T99M

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290622-Q1T99M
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

Command: npm run build, scoped ESLint, git diff --check, npm run test:calc -- calc-functions-sidebar.test calc-number-format-sidebar.test --maxWorkers=1 and node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 functions-sidebar.spec.ts dialog-surfaces.spec.ts sheet-context-menu.spec.ts
Result: pass
Evidence: 15 Vitest and 11 Chromium cases. At 640x360 A1 receives clicks with the rail collapsed or expanded. Editing A1 opens the populated sheet confirmation as expected. Desktop and phone scenarios also passed.
Scope: the Calc sheet dock below the desktop breakpoint on short screens. Logs in .agentplane/tmp/dialog-review.

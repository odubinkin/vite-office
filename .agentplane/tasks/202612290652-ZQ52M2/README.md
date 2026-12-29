---
id: "202612290652-ZQ52M2"
title: "Audit Writer table arrow travel and selection boundaries"
result_summary: "retain aligned empty Writer caret positions during vertical cell travel"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T06:53:11.970Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T06:58:54.356Z"
  updated_by: "CODER"
  note: "21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T06:58:55.946Z"
  updated_by: "EVALUATOR"
  note: "retain aligned empty Writer caret positions during vertical cell travel"
  evaluated_sha: "0312a77b1d52d1805ff1ebef0af8b9297713ed1a"
  blueprint_digest: "ce4df5b51a02fc144f19e55e74b5013f33ffab98485599444aa63daba8c23aca"
  evidence_refs:
    - ".agentplane/tasks/202612290652-ZQ52M2/README.md"
    - ".agentplane/tasks/202612290652-ZQ52M2/quality/20261229-065855946-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290652-ZQ52M2/quality/20261229-065855946-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290652-ZQ52M2/quality/20261229-065855946-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290652-ZQ52M2/blueprint/resolved-snapshot.json"
    - "0312a77b1d52d1805ff1ebef0af8b9297713ed1a"
  findings:
    - "21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed."
commit:
  hash: "0312a77b1d52d1805ff1ebef0af8b9297713ed1a"
  message: "🐛 ZQ52M2 code: retain aligned empty Writer caret positions during vertical cell travel"
comments:
  -
    author: "CODER"
    body: "Start: Compare Writer table cursor movement and selection boundaries with the pinned source."
  -
    author: "CODER"
    body: "Verified: 21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed."
events:
  -
    type: "status"
    at: "2026-12-29T06:53:12.363Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Writer table cursor movement and selection boundaries with the pinned source."
  -
    type: "verify"
    at: "2026-12-29T06:58:54.356Z"
    author: "CODER"
    state: "ok"
    note: "21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed."
  -
    type: "status"
    at: "2026-12-29T07:00:19.244Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed."
doc_version: 3
doc_updated_at: "2026-12-29T07:00:19.245Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table keyboard travel with pinned Writer cursor code and repair reproducible mismatches with focused coverage."
sections:
  Summary: "Check existing Writer arrow behavior at table and selection boundaries."
  Scope: "Writer keyboard travel, caret projection and related targeted tests only."
  Plan: "Inspect arrow paths at cell boundaries, reproduce discrepancies against native cursor rules, correct the affected travel and verify it in focused tests."
  Verify Steps: "Inspect pinned Writer cursor behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T06:58:54.356Z — VERIFY — ok

    By: CODER

    Note: 21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:58:52.663Z, excerpt_hash=sha256:77ddb1cdec1bd2454024d8d48b797ddac4f270b9119b52c93d0c4e582aa42ad5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290652-ZQ52M2/blueprint/resolved-snapshot.json
    - old_digest: ce4df5b51a02fc144f19e55e74b5013f33ffab98485599444aa63daba8c23aca
    - current_digest: ce4df5b51a02fc144f19e55e74b5013f33ffab98485599444aa63daba8c23aca
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290652-ZQ52M2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290652-ZQ52M2
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat the targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test writer-table-geometry.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "empty centered cell|table arrows retain|vertical travel|inline coordinate|Vertical arrows follow|physical arrows follow|Shift travel stops"
    Result: pass
    Evidence: Before correction both directions inserted ! before Short instead of after it. The corrected tests cover both directions to start-aligned text and an exact midpoint in centered text. SwTextFrame::FormatEmpty, SwTextMargin::GetLineStart and SwCursorShell::UpdateCursor preserve the aligned insertion position used by SwCursor::UpDown.
    Scope: Existing empty Writer paragraph geometry for arrow movement and caret reveal, including table cells.
id_source: "generated"
---
## Summary

Check existing Writer arrow behavior at table and selection boundaries.

## Scope

Writer keyboard travel, caret projection and related targeted tests only.

## Plan

Inspect arrow paths at cell boundaries, reproduce discrepancies against native cursor rules, correct the affected travel and verify it in focused tests.

## Verify Steps

Inspect pinned Writer cursor behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T06:58:54.356Z — VERIFY — ok

By: CODER

Note: 21 targeted Writer unit tests and 21 browser cases passed. Vite build, TypeScript, scoped ESLint and git diff --check passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:58:52.663Z, excerpt_hash=sha256:77ddb1cdec1bd2454024d8d48b797ddac4f270b9119b52c93d0c4e582aa42ad5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290652-ZQ52M2/blueprint/resolved-snapshot.json
- old_digest: ce4df5b51a02fc144f19e55e74b5013f33ffab98485599444aa63daba8c23aca
- current_digest: ce4df5b51a02fc144f19e55e74b5013f33ffab98485599444aa63daba8c23aca
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290652-ZQ52M2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290652-ZQ52M2
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat the targeted checks.

## Findings

Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test writer-table-geometry.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "empty centered cell|table arrows retain|vertical travel|inline coordinate|Vertical arrows follow|physical arrows follow|Shift travel stops"
Result: pass
Evidence: Before correction both directions inserted ! before Short instead of after it. The corrected tests cover both directions to start-aligned text and an exact midpoint in centered text. SwTextFrame::FormatEmpty, SwTextMargin::GetLineStart and SwCursorShell::UpdateCursor preserve the aligned insertion position used by SwCursor::UpDown.
Scope: Existing empty Writer paragraph geometry for arrow movement and caret reveal, including table cells.

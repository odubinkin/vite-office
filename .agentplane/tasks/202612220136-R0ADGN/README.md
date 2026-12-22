---
id: "202612220136-R0ADGN"
title: "Audit horizontal Writer travel across soft wraps"
result_summary: "Aligned Writer line measurement and travel at soft hyphen boundaries."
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
  updated_at: "2026-12-22T01:36:21.007Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:41:32.202Z"
  updated_by: "CODER"
  note: "Verified 59364e958 with 75 targeted tests and 16 Chrome cases, scoped lint, typecheck, whitespace and build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:41:32.698Z"
  updated_by: "EVALUATOR"
  note: "Soft hyphen geometry now respects the Writer line boundary."
  evaluated_sha: "59364e95850981bcb0ca73e81e58c896f6a655a6"
  blueprint_digest: "5df2196df0624d8bf46c7ec59b147559d242f25c7ad7279a473a4cece3a4aa79"
  evidence_refs:
    - ".agentplane/tasks/202612220136-R0ADGN/README.md"
    - ".agentplane/tasks/202612220136-R0ADGN/quality/20261222-014132698-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220136-R0ADGN/quality/20261222-014132698-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220136-R0ADGN/quality/20261222-014132698-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220136-R0ADGN/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/src/vcl/browser/text-line-measurement.test.ts"
  findings:
    - "Verified Home End, vertical movement, left and right travel, selection and editing at hard breaks, soft hyphens and zero-width spaces."
commit:
  hash: "59364e95850981bcb0ca73e81e58c896f6a655a6"
  message: "🐛 R0ADGN code: keep soft hyphen paint out of the following Writer line"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer horizontal character movement and selection at soft wraps."
  -
    author: "CODER"
    body: "Verified: 75 focused tests, 16 Chrome scenarios, scoped lint, typecheck, build and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T01:36:21.364Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer horizontal character movement and selection at soft wraps."
  -
    type: "verify"
    at: "2026-12-22T01:41:32.202Z"
    author: "CODER"
    state: "ok"
    note: "Verified 59364e958 with 75 targeted tests and 16 Chrome cases, scoped lint, typecheck, whitespace and build."
  -
    type: "status"
    at: "2026-12-22T01:42:42.797Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 75 focused tests, 16 Chrome scenarios, scoped lint, typecheck, build and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T01:42:42.798Z"
doc_updated_by: "CODER"
description: "Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged."
sections:
  Summary: |-
    Audit horizontal Writer travel across soft wraps

    Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.
  Scope: |-
    - In scope: Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.
    - Out of scope: unrelated refactors not required for "Audit horizontal Writer travel across soft wraps".
  Plan: "Check Writer horizontal character movement and selection at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwCursor and browser caret handling. Run targeted Writer geometry tests and Chrome horizontal travel scenarios. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:41:32.202Z — VERIFY — ok

    By: CODER

    Note: Verified 59364e958 with 75 targeted tests and 16 Chrome cases, scoped lint, typecheck, whitespace and build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:41:31.550Z, excerpt_hash=sha256:3b61c2cfeb3a5ebc8f4d66b07b1cd4f6c132d4a8dfcb76ddb0a25d41e3b6d2ce

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220136-R0ADGN/blueprint/resolved-snapshot.json
    - old_digest: 5df2196df0624d8bf46c7ec59b147559d242f25c7ad7279a473a4cece3a4aa79
    - current_digest: 5df2196df0624d8bf46c7ec59b147559d242f25c7ad7279a473a4cece3a4aa79
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220136-R0ADGN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220136-R0ADGN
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
  Findings: "Compared SwCursor::LeftRight, SwSoftHyphPortion::FormatEOL and SwTextFrame::LeftMargin. Ordinary wrap offsets passed. Chrome returned the preceding painted hyphen and the next glyph for the same range. Home reached 16 instead of 15 and Down returned to 14. Shared line measurement and Writer hit-testing now use the glyph rectangle. In apps/office ran npm run test:writer -- native-line-margin.test native-paragraph-lines.test native-cursor-frame-chain.test native-frame-position-mapping.test writer-geometry.test --maxWorkers=1 (70 passed), npm run test:shared -- text-line-measurement.test --maxWorkers=1 (5 passed), scoped ESLint, typecheck and vite build. Playwright writer-table-navigation.spec writer-table-travel.spec writer-paragraph-break-controls.spec writer-native-cursor-frame-chain.spec -g 'at a cell wrap|logical order through mixed|soft wrap|trailing break|inserts a line break|follow Home|table arrows|wrapped' --workers=1 passed 16 Chrome checks using a temporary config now removed."
id_source: "generated"
---
## Summary

Audit horizontal Writer travel across soft wraps

Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.

## Scope

- In scope: Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.
- Out of scope: unrelated refactors not required for "Audit horizontal Writer travel across soft wraps".

## Plan

Check Writer horizontal character movement and selection at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwCursor and browser caret handling. Run targeted Writer geometry tests and Chrome horizontal travel scenarios. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:41:32.202Z — VERIFY — ok

By: CODER

Note: Verified 59364e958 with 75 targeted tests and 16 Chrome cases, scoped lint, typecheck, whitespace and build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:41:31.550Z, excerpt_hash=sha256:3b61c2cfeb3a5ebc8f4d66b07b1cd4f6c132d4a8dfcb76ddb0a25d41e3b6d2ce

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220136-R0ADGN/blueprint/resolved-snapshot.json
- old_digest: 5df2196df0624d8bf46c7ec59b147559d242f25c7ad7279a473a4cece3a4aa79
- current_digest: 5df2196df0624d8bf46c7ec59b147559d242f25c7ad7279a473a4cece3a4aa79
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220136-R0ADGN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220136-R0ADGN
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

Compared SwCursor::LeftRight, SwSoftHyphPortion::FormatEOL and SwTextFrame::LeftMargin. Ordinary wrap offsets passed. Chrome returned the preceding painted hyphen and the next glyph for the same range. Home reached 16 instead of 15 and Down returned to 14. Shared line measurement and Writer hit-testing now use the glyph rectangle. In apps/office ran npm run test:writer -- native-line-margin.test native-paragraph-lines.test native-cursor-frame-chain.test native-frame-position-mapping.test writer-geometry.test --maxWorkers=1 (70 passed), npm run test:shared -- text-line-measurement.test --maxWorkers=1 (5 passed), scoped ESLint, typecheck and vite build. Playwright writer-table-navigation.spec writer-table-travel.spec writer-paragraph-break-controls.spec writer-native-cursor-frame-chain.spec -g 'at a cell wrap|logical order through mixed|soft wrap|trailing break|inserts a line break|follow Home|table arrows|wrapped' --workers=1 passed 16 Chrome checks using a temporary config now removed.

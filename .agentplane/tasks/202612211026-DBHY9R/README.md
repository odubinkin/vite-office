---
id: "202612211026-DBHY9R"
title: "Align Writer Home and End travel in tables with upstream"
result_summary: "Revealed Writer keyboard boundary destinations in tables and across pages."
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
  updated_at: "2026-12-21T10:26:43.958Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T10:31:45.276Z"
  updated_by: "CODER"
  note: "Verified 1e6d9fede with 56 targeted unit tests and 16 distinct Chrome scenarios, typecheck, build, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T10:31:45.758Z"
  updated_by: "EVALUATOR"
  note: "Writer follows Home and End without waiting for a document change."
  evaluated_sha: "1e6d9fede692bc5672e10b50a441c8c12967a99e"
  blueprint_digest: "8d411e42836ba36a022fd14db2b53335c798f466ea96ba3beb8a0c98b60005f0"
  evidence_refs:
    - ".agentplane/tasks/202612211026-DBHY9R/README.md"
    - ".agentplane/tasks/202612211026-DBHY9R/quality/20261221-103145758-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211026-DBHY9R/quality/20261221-103145758-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211026-DBHY9R/quality/20261221-103145758-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211026-DBHY9R/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/e2e/writer-viewport.spec.ts"
  findings:
    - "Verified cell selection direction and visibility across physical pages."
commit:
  hash: "1e6d9fede692bc5672e10b50a441c8c12967a99e"
  message: "🐛 DBHY9R code: reveal Writer Home and End destinations after keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: audit Writer boundary navigation in table cells and verify the existing shortcuts."
  -
    author: "CODER"
    body: "Verified: Writer line and section boundary movement passed focused navigation and visibility checks."
events:
  -
    type: "status"
    at: "2026-12-21T10:26:44.364Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit Writer boundary navigation in table cells and verify the existing shortcuts."
  -
    type: "verify"
    at: "2026-12-21T10:31:45.276Z"
    author: "CODER"
    state: "ok"
    note: "Verified 1e6d9fede with 56 targeted unit tests and 16 distinct Chrome scenarios, typecheck, build, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T10:32:50.167Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer line and section boundary movement passed focused navigation and visibility checks."
doc_version: 3
doc_updated_at: "2026-12-21T10:32:50.167Z"
doc_updated_by: "CODER"
description: "Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs."
sections:
  Summary: |-
    Align Writer Home and End travel in tables with upstream

    Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.
  Scope: |-
    - In scope: Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.
    - Out of scope: unrelated refactors not required for "Align Writer Home and End travel in tables with upstream".
  Plan: "Trace existing Writer line and document boundary shortcuts through table cells, compare with pinned native owners, regression-test and correct mismatches in movement or selection. Exclude dialogs, file workflow, new commands and full test runs."
  Verify Steps: "Inspect native Writer cursor owners. Run focused Writer navigation tests and Chrome checks for table boundaries. Check types, scoped ESLint and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T10:31:45.276Z — VERIFY — ok

    By: CODER

    Note: Verified 1e6d9fede with 56 targeted unit tests and 16 distinct Chrome scenarios, typecheck, build, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:31:44.639Z, excerpt_hash=sha256:6b598c45f2889f659538dc47f5beb213cd9cdc2b021b2edcef8dcfb56038a640

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211026-DBHY9R/blueprint/resolved-snapshot.json
    - old_digest: 8d411e42836ba36a022fd14db2b53335c798f466ea96ba3beb8a0c98b60005f0
    - current_digest: 8d411e42836ba36a022fd14db2b53335c798f466ea96ba3beb8a0c98b60005f0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211026-DBHY9R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211026-DBHY9R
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
    Scope covers existing Writer Home and End shortcuts with section and selection modifiers. Native txtcrsr.cxx maps the document shortcuts to StartOfSection and EndOfSection. move.cxx handles cell, table and document travel. crsrsh.cxx calls UpdateCursor after MoveSection and requests SCROLLWIN on SttEndDoc. Before the fix, Ctrl+Home reached the first of 25 cell paragraphs with a viewport ratio of zero. The keyboard adapter now schedules the same focused caret reveal as edits after projecting the selection.

    Verification commands from apps/office included npm run test:writer -- native-line-margin.test native-section-navigation.test browser-writer-edit-window.test --maxWorkers=2, npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint on changed files with --max-warnings 0. Ran node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-navigation writer-native-section-navigation writer-viewport native-line-margin --workers=2 from root and repeated writer-viewport with an additional physical-page scenario. Removed temporary Chrome channel override. Ran git diff --cached --check.

    Result and evidence for 1e6d9fede include 56 targeted unit tests, 15 focused Chrome scenarios and the 7-case viewport repeat including one new case. Typecheck, build, lint and whitespace passed. Both the cell and multi-page checks measure the moving point before subsequent typing. Full suite excluded by request.
id_source: "generated"
---
## Summary

Align Writer Home and End travel in tables with upstream

Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.

## Scope

- In scope: Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.
- Out of scope: unrelated refactors not required for "Align Writer Home and End travel in tables with upstream".

## Plan

Trace existing Writer line and document boundary shortcuts through table cells, compare with pinned native owners, regression-test and correct mismatches in movement or selection. Exclude dialogs, file workflow, new commands and full test runs.

## Verify Steps

Inspect native Writer cursor owners. Run focused Writer navigation tests and Chrome checks for table boundaries. Check types, scoped ESLint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T10:31:45.276Z — VERIFY — ok

By: CODER

Note: Verified 1e6d9fede with 56 targeted unit tests and 16 distinct Chrome scenarios, typecheck, build, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:31:44.639Z, excerpt_hash=sha256:6b598c45f2889f659538dc47f5beb213cd9cdc2b021b2edcef8dcfb56038a640

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211026-DBHY9R/blueprint/resolved-snapshot.json
- old_digest: 8d411e42836ba36a022fd14db2b53335c798f466ea96ba3beb8a0c98b60005f0
- current_digest: 8d411e42836ba36a022fd14db2b53335c798f466ea96ba3beb8a0c98b60005f0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211026-DBHY9R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211026-DBHY9R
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

Scope covers existing Writer Home and End shortcuts with section and selection modifiers. Native txtcrsr.cxx maps the document shortcuts to StartOfSection and EndOfSection. move.cxx handles cell, table and document travel. crsrsh.cxx calls UpdateCursor after MoveSection and requests SCROLLWIN on SttEndDoc. Before the fix, Ctrl+Home reached the first of 25 cell paragraphs with a viewport ratio of zero. The keyboard adapter now schedules the same focused caret reveal as edits after projecting the selection.

Verification commands from apps/office included npm run test:writer -- native-line-margin.test native-section-navigation.test browser-writer-edit-window.test --maxWorkers=2, npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint on changed files with --max-warnings 0. Ran node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-navigation writer-native-section-navigation writer-viewport native-line-margin --workers=2 from root and repeated writer-viewport with an additional physical-page scenario. Removed temporary Chrome channel override. Ran git diff --cached --check.

Result and evidence for 1e6d9fede include 56 targeted unit tests, 15 focused Chrome scenarios and the 7-case viewport repeat including one new case. Typecheck, build, lint and whitespace passed. Both the cell and multi-page checks measure the moving point before subsequent typing. Full suite excluded by request.

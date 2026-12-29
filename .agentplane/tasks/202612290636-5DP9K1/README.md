---
id: "202612290636-5DP9K1"
title: "Audit Writer viewport after document edits"
result_summary: "follow the Writer list label caret on horizontal arrow travel"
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
  updated_at: "2026-12-29T06:36:38.322Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T06:42:22.274Z"
  updated_by: "CODER"
  note: "41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T06:42:23.372Z"
  updated_by: "EVALUATOR"
  note: "follow the Writer list label caret on horizontal arrow travel"
  evaluated_sha: "c40b7b193ffcd18bbd9c315902902a79401e50de"
  blueprint_digest: "5fe2d438f80c9cc49ed45a217abbcfc226feeff98ef2788a2ce56064a67e2bd0"
  evidence_refs:
    - ".agentplane/tasks/202612290636-5DP9K1/README.md"
    - ".agentplane/tasks/202612290636-5DP9K1/quality/20261229-064223372-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290636-5DP9K1/quality/20261229-064223372-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290636-5DP9K1/quality/20261229-064223372-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290636-5DP9K1/blueprint/resolved-snapshot.json"
    - "c40b7b193ffcd18bbd9c315902902a79401e50de"
  findings:
    - "41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed."
commit:
  hash: "c40b7b193ffcd18bbd9c315902902a79401e50de"
  message: "🐛 5DP9K1 code: follow the Writer list label caret on horizontal arrow travel"
comments:
  -
    author: "CODER"
    body: "Start: Audit connected Writer edits for viewport drift with focused regression coverage."
  -
    author: "CODER"
    body: "Verified: 41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed."
events:
  -
    type: "status"
    at: "2026-12-29T06:36:38.756Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit connected Writer edits for viewport drift with focused regression coverage."
  -
    type: "verify"
    at: "2026-12-29T06:42:22.274Z"
    author: "CODER"
    state: "ok"
    note: "41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed."
  -
    type: "status"
    at: "2026-12-29T06:43:50.036Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed."
doc_version: 3
doc_updated_at: "2026-12-29T06:43:50.038Z"
doc_updated_by: "CODER"
description: "Trace existing Writer edit and layout actions on later pages against pinned SwView behavior, fix confirmed viewport drift and add focused regression coverage."
sections:
  Summary: "Check Writer viewport stability during existing document edits."
  Scope: "Writer view and edit paths and corresponding targeted tests only."
  Plan: "Trace viewport changes across edits on later pages. Reproduce any unintended jump, align affected paths with upstream and verify with targeted checks."
  Verify Steps: "Compare with pinned Writer source. Run targeted Writer regressions, scoped ESLint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T06:42:22.274Z — VERIFY — ok

    By: CODER

    Note: 41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:42:20.866Z, excerpt_hash=sha256:ad78b875b0897c28d46bf84e0a13328b4d3c90d5f8dcb676e5cea56042fdbb85

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290636-5DP9K1/blueprint/resolved-snapshot.json
    - old_digest: 5fe2d438f80c9cc49ed45a217abbcfc226feeff98ef2788a2ce56064a67e2bd0
    - current_digest: 5fe2d438f80c9cc49ed45a217abbcfc226feeff98ef2788a2ce56064a67e2bd0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290636-5DP9K1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290636-5DP9K1
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the task implementation commit and rerun the targeted regressions."
  Findings: |-
    Command: npm run test:writer -- native-label-affinity.test writer-geometry.test writer-cursor-reveal.test writer-selection.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-viewport.spec.ts writer-table-travel.spec.ts -g "stationary caret through list|horizontal arrows resume|crosses a merged column|Shift arrows extend a box|editing and formatting on a later page"
    Result: pass
    Evidence: Before the fix Left entered the previous paragraph or table cell and typing after Right produced CXurrent item in body text. Left now reveals the painted label caret on later pages and Right returns to offset zero, following SwCursorShell::LeftRight and UpdateCursor in sw/source/core/crsr/crsrsh.cxx.
    Scope: Existing Writer list caret, viewport and adjacent table travel. Other possible document jumps remain outside this regression.
id_source: "generated"
---
## Summary

Check Writer viewport stability during existing document edits.

## Scope

Writer view and edit paths and corresponding targeted tests only.

## Plan

Trace viewport changes across edits on later pages. Reproduce any unintended jump, align affected paths with upstream and verify with targeted checks.

## Verify Steps

Compare with pinned Writer source. Run targeted Writer regressions, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T06:42:22.274Z — VERIFY — ok

By: CODER

Note: 41 targeted Writer unit tests and 10 browser tests passed. Build, scoped ESLint and git diff --check passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:42:20.866Z, excerpt_hash=sha256:ad78b875b0897c28d46bf84e0a13328b4d3c90d5f8dcb676e5cea56042fdbb85

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290636-5DP9K1/blueprint/resolved-snapshot.json
- old_digest: 5fe2d438f80c9cc49ed45a217abbcfc226feeff98ef2788a2ce56064a67e2bd0
- current_digest: 5fe2d438f80c9cc49ed45a217abbcfc226feeff98ef2788a2ce56064a67e2bd0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290636-5DP9K1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290636-5DP9K1
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the task implementation commit and rerun the targeted regressions.

## Findings

Command: npm run test:writer -- native-label-affinity.test writer-geometry.test writer-cursor-reveal.test writer-selection.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-viewport.spec.ts writer-table-travel.spec.ts -g "stationary caret through list|horizontal arrows resume|crosses a merged column|Shift arrows extend a box|editing and formatting on a later page"
Result: pass
Evidence: Before the fix Left entered the previous paragraph or table cell and typing after Right produced CXurrent item in body text. Left now reveals the painted label caret on later pages and Right returns to offset zero, following SwCursorShell::LeftRight and UpdateCursor in sw/source/core/crsr/crsrsh.cxx.
Scope: Existing Writer list caret, viewport and adjacent table travel. Other possible document jumps remain outside this regression.

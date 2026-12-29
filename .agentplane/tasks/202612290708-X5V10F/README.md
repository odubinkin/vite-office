---
id: "202612290708-X5V10F"
title: "Audit Writer table cursor travel across page fragments"
result_summary: "skip covered Writer cell fragments during keyboard travel across pages"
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
  updated_at: "2026-12-29T07:09:13.707Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T07:16:20.323Z"
  updated_by: "CODER"
  note: "44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T07:16:21.453Z"
  updated_by: "EVALUATOR"
  note: "skip covered Writer cell fragments during keyboard travel across pages"
  evaluated_sha: "e3a3157034f78e7bd33b2b46a39395ec197947fe"
  blueprint_digest: "1890baf5bafe8bc1117bbd71ff5dfef37aaff361e24632e6f79104fb4a796f98"
  evidence_refs:
    - ".agentplane/tasks/202612290708-X5V10F/README.md"
    - ".agentplane/tasks/202612290708-X5V10F/quality/20261229-071621453-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290708-X5V10F/quality/20261229-071621453-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290708-X5V10F/quality/20261229-071621453-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290708-X5V10F/blueprint/resolved-snapshot.json"
    - "e3a3157034f78e7bd33b2b46a39395ec197947fe"
  findings:
    - "44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed."
commit:
  hash: "e3a3157034f78e7bd33b2b46a39395ec197947fe"
  message: "🐛 X5V10F code: skip covered Writer cell fragments during keyboard travel across pages"
comments:
  -
    author: "CODER"
    body: "Start: Verify and repair Writer cursor coordinates across split table rows."
  -
    author: "CODER"
    body: "Verified: 44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed."
events:
  -
    type: "status"
    at: "2026-12-29T07:09:14.072Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify and repair Writer cursor coordinates across split table rows."
  -
    type: "verify"
    at: "2026-12-29T07:16:20.323Z"
    author: "CODER"
    state: "ok"
    note: "44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed."
  -
    type: "status"
    at: "2026-12-29T07:17:47.546Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed."
doc_version: 3
doc_updated_at: "2026-12-29T07:17:47.547Z"
doc_updated_by: "CODER"
description: "Check logical and physical keyboard movement within existing Writer tables split across pages. Repair demonstrated discrepancies and verify with focused tests."
sections:
  Summary: "Check Writer cursor movement across split tables."
  Scope: "Writer keyboard geometry, paragraph frame projection and focused tests for existing controls."
  Plan: "Trace the inline reference for cursor travel, reproduce drift with existing pagination and table controls in a table, align with native coordinates and verify."
  Verify Steps: "Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T07:16:20.323Z — VERIFY — ok

    By: CODER

    Note: 44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:16:19.162Z, excerpt_hash=sha256:914e71dc4d8e5232a5f547162aa996a7a0b15e9dbc3027053d916c3125fd299f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290708-X5V10F/blueprint/resolved-snapshot.json
    - old_digest: 1890baf5bafe8bc1117bbd71ff5dfef37aaff361e24632e6f79104fb4a796f98
    - current_digest: 1890baf5bafe8bc1117bbd71ff5dfef37aaff361e24632e6f79104fb4a796f98
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290708-X5V10F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290708-X5V10F
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-geometry.test writer-table-geometry.test native-table-cursor-rings.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "covered fragments|covered row|covered position|headline arrows|crosses a merged column|modified arrows|vertical travel keeps the column|Shift arrows extend a box"
    Result: pass
    Evidence: Down returned to R1C0 instead of R41C0 and Shift+Down did not reach R41C0 before correction. Both now pass with a 40-row merge, repeated headings and adjacent column movement. Compared SwTabFrame split follow rows, lcl_MissProtectedFrames, SwCursor::MovePara and IsInProtectTable.
    Scope: Existing Writer arrow traversal across page fragments. Covered boxes still paint, and horizontal movement resolves the master and covered row offset.
id_source: "generated"
---
## Summary

Check Writer cursor movement across split tables.

## Scope

Writer keyboard geometry, paragraph frame projection and focused tests for existing controls.

## Plan

Trace the inline reference for cursor travel, reproduce drift with existing pagination and table controls in a table, align with native coordinates and verify.

## Verify Steps

Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T07:16:20.323Z — VERIFY — ok

By: CODER

Note: 44 focused Writer unit tests and 17 browser tests passed. Vite build, TypeScript, scoped lint and git diff --check passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:16:19.162Z, excerpt_hash=sha256:914e71dc4d8e5232a5f547162aa996a7a0b15e9dbc3027053d916c3125fd299f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290708-X5V10F/blueprint/resolved-snapshot.json
- old_digest: 1890baf5bafe8bc1117bbd71ff5dfef37aaff361e24632e6f79104fb4a796f98
- current_digest: 1890baf5bafe8bc1117bbd71ff5dfef37aaff361e24632e6f79104fb4a796f98
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290708-X5V10F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290708-X5V10F
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

Command: npm run test:writer -- writer-geometry.test writer-table-geometry.test native-table-cursor-rings.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-table-navigation.spec.ts -g "covered fragments|covered row|covered position|headline arrows|crosses a merged column|modified arrows|vertical travel keeps the column|Shift arrows extend a box"
Result: pass
Evidence: Down returned to R1C0 instead of R41C0 and Shift+Down did not reach R41C0 before correction. Both now pass with a 40-row merge, repeated headings and adjacent column movement. Compared SwTabFrame split follow rows, lcl_MissProtectedFrames, SwCursor::MovePara and IsInProtectTable.
Scope: Existing Writer arrow traversal across page fragments. Covered boxes still paint, and horizontal movement resolves the master and covered row offset.

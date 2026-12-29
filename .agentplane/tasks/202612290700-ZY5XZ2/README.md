---
id: "202612290700-ZY5XZ2"
title: "Preserve Writer cursor coordinates across indented table paragraphs"
result_summary: "preserve Writer frame-relative arrow travel across paragraph indents"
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
  updated_at: "2026-12-29T07:01:11.371Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T07:06:48.866Z"
  updated_by: "CODER"
  note: "36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T07:06:49.576Z"
  updated_by: "EVALUATOR"
  note: "preserve Writer frame-relative arrow travel across paragraph indents"
  evaluated_sha: "adb0a52aad424b835b62b2b768b2d96a8d289066"
  blueprint_digest: "f341a0dc64c991eaa06bf91739db1d8bc17c5693dc3004299b2ee73f838f2eed"
  evidence_refs:
    - ".agentplane/tasks/202612290700-ZY5XZ2/README.md"
    - ".agentplane/tasks/202612290700-ZY5XZ2/quality/20261229-070649576-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290700-ZY5XZ2/quality/20261229-070649576-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290700-ZY5XZ2/quality/20261229-070649576-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290700-ZY5XZ2/blueprint/resolved-snapshot.json"
    - "adb0a52aad424b835b62b2b768b2d96a8d289066"
  findings:
    - "36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed."
commit:
  hash: "adb0a52aad424b835b62b2b768b2d96a8d289066"
  message: "🐛 ZY5XZ2 code: preserve Writer frame-relative arrow travel across paragraph indents"
comments:
  -
    author: "CODER"
    body: "Start: Verify and repair Writer cursor coordinates between paragraphs with different indents."
  -
    author: "CODER"
    body: "Verified: 36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed."
events:
  -
    type: "status"
    at: "2026-12-29T07:01:11.755Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify and repair Writer cursor coordinates between paragraphs with different indents."
  -
    type: "verify"
    at: "2026-12-29T07:06:48.866Z"
    author: "CODER"
    state: "ok"
    note: "36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed."
  -
    type: "status"
    at: "2026-12-29T07:08:24.177Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed."
doc_version: 3
doc_updated_at: "2026-12-29T07:08:24.179Z"
doc_updated_by: "CODER"
description: "Audit Writer vertical movement for existing list and paragraph indentation in table cells against native frame coordinates. Fix verified discrepancies and cover in focused tests."
sections:
  Summary: "Check vertical cursor alignment across indented Writer paragraphs."
  Scope: "Writer keyboard geometry, paragraph frame projection and focused tests for existing controls."
  Plan: "Trace the inline reference for cursor travel, reproduce drift with existing list and indent controls in a table, align with native coordinates and verify."
  Verify Steps: "Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T07:06:48.866Z — VERIFY — ok

    By: CODER

    Note: 36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:06:47.967Z, excerpt_hash=sha256:914e71dc4d8e5232a5f547162aa996a7a0b15e9dbc3027053d916c3125fd299f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290700-ZY5XZ2/blueprint/resolved-snapshot.json
    - old_digest: f341a0dc64c991eaa06bf91739db1d8bc17c5693dc3004299b2ee73f838f2eed
    - current_digest: f341a0dc64c991eaa06bf91739db1d8bc17c5693dc3004299b2ee73f838f2eed
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290700-ZY5XZ2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290700-ZY5XZ2
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-geometry.test writer-table-geometry.test native-label-affinity.test writer-cursor-reveal.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "retains the visual column|screen travel|inline coordinate|empty centered cell|through list edits|vertical travel preserves inline position|physical arrows follow"
    Result: pass
    Evidence: Baseline drift was 48 CSS pixels between list and plain text in both directions and 24 from a marker. SwCursorShell::UpdateCursor and SwCursor::UpDown use frame origins before paragraph indentation. Corrected all three cases and verified ordinary indentation.
    Scope: Existing Writer vertical navigation, list marker geometry and shared screen travel hit testing.
id_source: "generated"
---
## Summary

Check vertical cursor alignment across indented Writer paragraphs.

## Scope

Writer keyboard geometry, paragraph frame projection and focused tests for existing controls.

## Plan

Trace the inline reference for cursor travel, reproduce drift with existing list and indent controls in a table, align with native coordinates and verify.

## Verify Steps

Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T07:06:48.866Z — VERIFY — ok

By: CODER

Note: 36 targeted Writer unit tests and 23 browser cases passed. Production build, scoped ESLint and git diff --check passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:06:47.967Z, excerpt_hash=sha256:914e71dc4d8e5232a5f547162aa996a7a0b15e9dbc3027053d916c3125fd299f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290700-ZY5XZ2/blueprint/resolved-snapshot.json
- old_digest: f341a0dc64c991eaa06bf91739db1d8bc17c5693dc3004299b2ee73f838f2eed
- current_digest: f341a0dc64c991eaa06bf91739db1d8bc17c5693dc3004299b2ee73f838f2eed
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290700-ZY5XZ2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290700-ZY5XZ2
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

Command: npm run test:writer -- writer-geometry.test writer-table-geometry.test native-label-affinity.test writer-cursor-reveal.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "retains the visual column|screen travel|inline coordinate|empty centered cell|through list edits|vertical travel preserves inline position|physical arrows follow"
Result: pass
Evidence: Baseline drift was 48 CSS pixels between list and plain text in both directions and 24 from a marker. SwCursorShell::UpdateCursor and SwCursor::UpDown use frame origins before paragraph indentation. Corrected all three cases and verified ordinary indentation.
Scope: Existing Writer vertical navigation, list marker geometry and shared screen travel hit testing.

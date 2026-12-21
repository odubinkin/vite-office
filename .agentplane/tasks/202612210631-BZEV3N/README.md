---
id: "202612210631-BZEV3N"
title: "Align Writer cursor travel across table frames and cell selections"
result_summary: "Fixed Writer arrow and Tab navigation with focused browser and core regression coverage."
status: "DONE"
priority: "high"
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
  updated_at: "2026-12-21T06:31:34.315Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T08:28:42.364Z"
  updated_by: "CODER"
  note: "Verified 6f069be6d with 16 focused Chrome scenarios, 46 Vitest checks, office types, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T08:28:42.846Z"
  updated_by: "EVALUATOR"
  note: "Writer traversal regressions reproduced and fixed in 6f069be6d."
  evaluated_sha: "6f069be6dbc50c7e8ce78be4b5d37ead576c2321"
  blueprint_digest: "11ca3bdb397b32a9d99d092c2c8634806c1531e462dc3ccc28b5e2e9553f3504"
  evidence_refs:
    - ".agentplane/tasks/202612210631-BZEV3N/README.md"
    - ".agentplane/tasks/202612210631-BZEV3N/quality/20261221-082842846-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210631-BZEV3N/quality/20261221-082842846-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210631-BZEV3N/quality/20261221-082842846-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210631-BZEV3N/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/core/crsr/native-table-shell-owner.test.ts"
  findings:
    - "Actual caret positions, edits, protection and merged box destinations pass focused checks."
commit:
  hash: "6f069be6dbc50c7e8ce78be4b5d37ead576c2321"
  message: "🐛 BZEV3N code: align Writer cursor travel across table frames and merged cells"
comments:
  -
    author: "CODER"
    body: "Start: Verify native frame transitions and selection admission in existing Writer table interactions."
  -
    author: "CODER"
    body: "Verified: Writer table traversal now follows layout frames, writing direction and logical merged rows across the focused regression cases."
events:
  -
    type: "status"
    at: "2026-12-21T06:31:34.722Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify native frame transitions and selection admission in existing Writer table interactions."
  -
    type: "verify"
    at: "2026-12-21T08:28:42.364Z"
    author: "CODER"
    state: "ok"
    note: "Verified 6f069be6d with 16 focused Chrome scenarios, 46 Vitest checks, office types, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T08:29:53.159Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table traversal now follows layout frames, writing direction and logical merged rows across the focused regression cases."
doc_version: 3
doc_updated_at: "2026-12-21T08:29:53.160Z"
doc_updated_by: "CODER"
description: "Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths."
sections:
  Summary: |-
    Align Writer cursor travel across table frames and cell selections

    Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.
  Scope: |-
    - In scope: Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.
    - Out of scope: unrelated refactors not required for "Align Writer cursor travel across table frames and cell selections".
  Plan: "Compare mounted table geometry and editing admission with upstream, fix frame transitions and protect cell selection semantics, and verify production interaction without adding commands."
  Verify Steps: |-
    1. Trace source behavior in the vendored Writer layout and cursor code.
    2. Run focused Writer Vitest and Chromium tests for cell traversal, selection and protected content, checking actual node destinations and edit effects.
    3. Check office types, lint changed files and run git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T08:28:42.364Z — VERIFY — ok

    By: CODER

    Note: Verified 6f069be6d with 16 focused Chrome scenarios, 46 Vitest checks, office types, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:28:41.731Z, excerpt_hash=sha256:483f120bdb30dc4f392d5a70164ba88e9fbe3bc0ea4ee8abfab4de351c94c10e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210631-BZEV3N/blueprint/resolved-snapshot.json
    - old_digest: 11ca3bdb397b32a9d99d092c2c8634806c1531e462dc3ccc28b5e2e9553f3504
    - current_digest: 11ca3bdb397b32a9d99d092c2c8634806c1531e462dc3ccc28b5e2e9553f3504
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210631-BZEV3N

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210631-BZEV3N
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
  Findings: "Compared Writer trvlfrm.cxx lcl_UpDown, SwTableCursor::LeftRight, SwCursor::GoPrevNextCell and SwEditWin::KeyInput with the browser path. Reproduced skipped adjacent and nested cells, stalled Tab on a covered cell, incorrect vertical text travel and Shift extension through paragraphs. After 6f069be6d, Playwright writer-table-travel writer-table-navigation writer-native-table-tab writer-native-table-selection --workers=2 passed 16 with local Chrome and a temporary channel override. Office npm run test:writer -- native-table-traversal.test.ts native-table-shell-owner.test.ts writer-geometry.test.ts browser-writer-edit-window.test.ts native-table-selection.test.tsx native-independent-column-render.test.tsx passed 42. npm run test:shared -- text-line-measurement.test.ts passed 4. Office typecheck, ESLint on changed files and git diff --cached --check passed. Only focused tests were run. No dialog or file workflow changes."
id_source: "generated"
---
## Summary

Align Writer cursor travel across table frames and cell selections

Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.

## Scope

- In scope: Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.
- Out of scope: unrelated refactors not required for "Align Writer cursor travel across table frames and cell selections".

## Plan

Compare mounted table geometry and editing admission with upstream, fix frame transitions and protect cell selection semantics, and verify production interaction without adding commands.

## Verify Steps

1. Trace source behavior in the vendored Writer layout and cursor code.
2. Run focused Writer Vitest and Chromium tests for cell traversal, selection and protected content, checking actual node destinations and edit effects.
3. Check office types, lint changed files and run git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T08:28:42.364Z — VERIFY — ok

By: CODER

Note: Verified 6f069be6d with 16 focused Chrome scenarios, 46 Vitest checks, office types, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:28:41.731Z, excerpt_hash=sha256:483f120bdb30dc4f392d5a70164ba88e9fbe3bc0ea4ee8abfab4de351c94c10e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210631-BZEV3N/blueprint/resolved-snapshot.json
- old_digest: 11ca3bdb397b32a9d99d092c2c8634806c1531e462dc3ccc28b5e2e9553f3504
- current_digest: 11ca3bdb397b32a9d99d092c2c8634806c1531e462dc3ccc28b5e2e9553f3504
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210631-BZEV3N

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210631-BZEV3N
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

Compared Writer trvlfrm.cxx lcl_UpDown, SwTableCursor::LeftRight, SwCursor::GoPrevNextCell and SwEditWin::KeyInput with the browser path. Reproduced skipped adjacent and nested cells, stalled Tab on a covered cell, incorrect vertical text travel and Shift extension through paragraphs. After 6f069be6d, Playwright writer-table-travel writer-table-navigation writer-native-table-tab writer-native-table-selection --workers=2 passed 16 with local Chrome and a temporary channel override. Office npm run test:writer -- native-table-traversal.test.ts native-table-shell-owner.test.ts writer-geometry.test.ts browser-writer-edit-window.test.ts native-table-selection.test.tsx native-independent-column-render.test.tsx passed 42. npm run test:shared -- text-line-measurement.test.ts passed 4. Office typecheck, ESLint on changed files and git diff --cached --check passed. Only focused tests were run. No dialog or file workflow changes.

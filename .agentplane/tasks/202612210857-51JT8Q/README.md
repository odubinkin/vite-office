---
id: "202612210857-51JT8Q"
title: "Align Writer table pointer selection with native table interaction"
result_summary: "Aligned Writer table selection edges and captured drag handling."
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
  updated_at: "2026-12-21T09:08:08.754Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T09:19:59.492Z"
  updated_by: "CODER"
  note: "Verified 26dbc0a92 with 64 focused unit tests, 19 Chrome checks and four final targeted gesture checks, office types, scoped lint and diff whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T09:19:59.991Z"
  updated_by: "EVALUATOR"
  note: "Writer table selection matches the tested native gestures."
  evaluated_sha: "26dbc0a9228eac8b2161220d0f5c0353e3b80082"
  blueprint_digest: "5ea2a8e289c9a9462d32f7c2f78fbd6a2779608e73efb9f7c2f0e75130eb50f5"
  evidence_refs:
    - ".agentplane/tasks/202612210857-51JT8Q/README.md"
    - ".agentplane/tasks/202612210857-51JT8Q/quality/20261221-091959991-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210857-51JT8Q/quality/20261221-091959991-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210857-51JT8Q/quality/20261221-091959991-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210857-51JT8Q/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "Frame direction and the final drag position now determine selected boxes."
commit:
  hash: "26dbc0a9228eac8b2161220d0f5c0353e3b80082"
  message: "🐛 51JT8Q code: align Writer table mouse selection with frame direction and drag endpoints"
comments:
  -
    author: "CODER"
    body: "Start: Trace Writer pointer gestures and reproduce selection differences on the existing table surface before implementing fixes."
  -
    author: "CODER"
    body: "Verified: Writer table mouse selection now follows the rendered frame axes and tracks the actual drag endpoint in the focused checks."
events:
  -
    type: "status"
    at: "2026-12-21T09:08:09.897Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace Writer pointer gestures and reproduce selection differences on the existing table surface before implementing fixes."
  -
    type: "verify"
    at: "2026-12-21T09:19:59.492Z"
    author: "CODER"
    state: "ok"
    note: "Verified 26dbc0a92 with 64 focused unit tests, 19 Chrome checks and four final targeted gesture checks, office types, scoped lint and diff whitespace."
  -
    type: "status"
    at: "2026-12-21T09:21:43.095Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table mouse selection now follows the rendered frame axes and tracks the actual drag endpoint in the focused checks."
doc_version: 3
doc_updated_at: "2026-12-21T09:21:43.098Z"
doc_updated_by: "CODER"
description: "Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes."
sections:
  Summary: |-
    Align Writer table pointer selection with native table interaction

    Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.
  Scope: |-
    - In scope: Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.
    - Out of scope: unrelated refactors not required for "Align Writer table pointer selection with native table interaction".
  Plan: "Compare existing table pointer interactions with Writer, correct confirmed selection issues and verify direction, extent and command effects without changing dialogs or file handling."
  Verify Steps: "Trace Writer mouse selection in vendored sources. Reproduce and verify table pointer gestures with focused browser and related unit checks. Check office types, scoped ESLint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T09:19:59.492Z — VERIFY — ok

    By: CODER

    Note: Verified 26dbc0a92 with 64 focused unit tests, 19 Chrome checks and four final targeted gesture checks, office types, scoped lint and diff whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:19:58.824Z, excerpt_hash=sha256:54e6a0b89f4d5068380427b17760565e70efe5033aac725473d3c9df4147e5b9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210857-51JT8Q/blueprint/resolved-snapshot.json
    - old_digest: 5ea2a8e289c9a9462d32f7c2f78fbd6a2779608e73efb9f7c2f0e75130eb50f5
    - current_digest: 5ea2a8e289c9a9462d32f7c2f78fbd6a2779608e73efb9f7c2f0e75130eb50f5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210857-51JT8Q

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210857-51JT8Q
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
    Scope covers Writer table edge selection, capture and drag endpoints. Dialogs and file actions are unchanged.
    Evidence from vendor/libreoffice-reference/sw/source includes core/frmedt/fetab.cxx (lcl_FindFrame, lcl_ProjectOntoClosestTableFrame, SelTableRowCol, WhichMouseTabCol), uibase/docvw/edtwin.cxx and core/crsr/crsrsh.cxx (UpdateCursor).
    Before correction the RTL and vertical-rl edge cursors were auto and dragging back left two cells selected. After correction Chrome verified edge cursors, selected contents, formatting and undo, and neighboring cells survived text input after dragging back.
    Result for 26dbc0a92 passed office npm run typecheck, scoped eslint --max-warnings 0 and git diff --check. In apps/office npm run test:writer -- native-table-mouse.test native-table-selection.test native-table-shell-owner.test writer-geometry.test browser-writer-edit-window.test passed 64 checks. After vite build, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-travel writer-native-table-mouse writer-native-table-pointer writer-native-table-column-drag writer-native-table-row-drag --workers=2 passed 19 checks. After fixing the return gesture, writer-table-travel -g "mouse drag back|physical table edges" passed four checks including the new regression. Temporary config selected installed Chrome and was removed. Only focused tests ran.
id_source: "generated"
---
## Summary

Align Writer table pointer selection with native table interaction

Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.

## Scope

- In scope: Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.
- Out of scope: unrelated refactors not required for "Align Writer table pointer selection with native table interaction".

## Plan

Compare existing table pointer interactions with Writer, correct confirmed selection issues and verify direction, extent and command effects without changing dialogs or file handling.

## Verify Steps

Trace Writer mouse selection in vendored sources. Reproduce and verify table pointer gestures with focused browser and related unit checks. Check office types, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T09:19:59.492Z — VERIFY — ok

By: CODER

Note: Verified 26dbc0a92 with 64 focused unit tests, 19 Chrome checks and four final targeted gesture checks, office types, scoped lint and diff whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T09:19:58.824Z, excerpt_hash=sha256:54e6a0b89f4d5068380427b17760565e70efe5033aac725473d3c9df4147e5b9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210857-51JT8Q/blueprint/resolved-snapshot.json
- old_digest: 5ea2a8e289c9a9462d32f7c2f78fbd6a2779608e73efb9f7c2f0e75130eb50f5
- current_digest: 5ea2a8e289c9a9462d32f7c2f78fbd6a2779608e73efb9f7c2f0e75130eb50f5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210857-51JT8Q

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210857-51JT8Q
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

Scope covers Writer table edge selection, capture and drag endpoints. Dialogs and file actions are unchanged.
Evidence from vendor/libreoffice-reference/sw/source includes core/frmedt/fetab.cxx (lcl_FindFrame, lcl_ProjectOntoClosestTableFrame, SelTableRowCol, WhichMouseTabCol), uibase/docvw/edtwin.cxx and core/crsr/crsrsh.cxx (UpdateCursor).
Before correction the RTL and vertical-rl edge cursors were auto and dragging back left two cells selected. After correction Chrome verified edge cursors, selected contents, formatting and undo, and neighboring cells survived text input after dragging back.
Result for 26dbc0a92 passed office npm run typecheck, scoped eslint --max-warnings 0 and git diff --check. In apps/office npm run test:writer -- native-table-mouse.test native-table-selection.test native-table-shell-owner.test writer-geometry.test browser-writer-edit-window.test passed 64 checks. After vite build, node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-travel writer-native-table-mouse writer-native-table-pointer writer-native-table-column-drag writer-native-table-row-drag --workers=2 passed 19 checks. After fixing the return gesture, writer-table-travel -g "mouse drag back|physical table edges" passed four checks including the new regression. Temporary config selected installed Chrome and was removed. Only focused tests ran.

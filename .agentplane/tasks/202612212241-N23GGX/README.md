---
id: "202612212241-N23GGX"
title: "Audit Writer table selection typing and deletion"
result_summary: "Retained active cells for tracked Writer edits and refreshed selection geometry after endpoint changes."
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
  updated_at: "2026-12-21T22:41:33.246Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:47:10.511Z"
  updated_by: "CODER"
  note: "Verified b4776fdf5 with 137 focused Writer tests and 13 Chrome cases covering tracked edits, history and table gestures. Typecheck, lint and build passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:47:11.000Z"
  updated_by: "EVALUATOR"
  note: "Writer retains displayed table endpoints for tracked replacement and deletion, updates moved selections and exits empty ones."
  evaluated_sha: "b4776fdf5de46707a20b0d0bb2776745dbd40fcf"
  blueprint_digest: "eeacfe35c63b14a6411f90b98d0558efe55797554c9acc328ef0b75fea76be99"
  evidence_refs:
    - ".agentplane/tasks/202612212241-N23GGX/README.md"
    - ".agentplane/tasks/202612212241-N23GGX/quality/20261221-224711000-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212241-N23GGX/quality/20261221-224711000-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212241-N23GGX/quality/20261221-224711000-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212241-N23GGX/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-insertion-history.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
  findings:
    - "Verified both selection directions and undo redo, including restoration of row and column edge gestures."
commit:
  hash: "b4776fdf5de46707a20b0d0bb2776745dbd40fcf"
  message: "🐛 N23GGX code: preserve Writer table endpoints on tracked edits and refresh moved edge selections"
comments:
  -
    author: "CODER"
    body: "Start: inspect typing, deleting and undoing selected table contents in Writer."
  -
    author: "CODER"
    body: "Verified: Passed 137 focused Writer tests and 13 Chrome scenarios plus build, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-21T22:41:33.603Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect typing, deleting and undoing selected table contents in Writer."
  -
    type: "verify"
    at: "2026-12-21T22:47:10.511Z"
    author: "CODER"
    state: "ok"
    note: "Verified b4776fdf5 with 137 focused Writer tests and 13 Chrome cases covering tracked edits, history and table gestures. Typecheck, lint and build passed."
  -
    type: "status"
    at: "2026-12-21T22:48:18.866Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 137 focused Writer tests and 13 Chrome scenarios plus build, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-21T22:48:18.867Z"
doc_updated_by: "CODER"
description: "Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies."
sections:
  Summary: |-
    Audit Writer table selection typing and deletion

    Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.
  Scope: |-
    - In scope: Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer table selection typing and deletion".
  Plan: "Check typing, deleting and undoing selected table contents in Writer against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer selection handling and SwWrtShell insertion and deletion. Run targeted Writer table editing tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:47:10.511Z — VERIFY — ok

    By: CODER

    Note: Verified b4776fdf5 with 137 focused Writer tests and 13 Chrome cases covering tracked edits, history and table gestures. Typecheck, lint and build passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:47:09.872Z, excerpt_hash=sha256:e574163c1b07e5cad0999fc414b7bc34ac4adee11e2697158d5939899ec9a095

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212241-N23GGX/blueprint/resolved-snapshot.json
    - old_digest: eeacfe35c63b14a6411f90b98d0558efe55797554c9acc328ef0b75fea76be99
    - current_digest: eeacfe35c63b14a6411f90b98d0558efe55797554c9acc328ef0b75fea76be99
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212241-N23GGX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212241-N23GGX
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
  Findings: "SwCursorShell::Push and ClearMark in crsrsh.cxx retain the displayed table point through Insert and DelRight/DelLeft. The first sorted edit range had incorrectly replaced this point when recording changes. All three tracked Chrome cases failed before the repair. Empty tracked selections now release without history. NewTableSelection in swcrsr.cxx uses SEARCH_NONE for moved endpoints. Previously a changed middle column selection still affected nine cells instead of three. Preserve edge selection only at its original endpoints and on history reconstruction. Targeted npm run test:writer -- native-table-cursor-rings.test native-table-selection.test native-table-editing.test (69) and native-table-mouse.test native-table-selection-ownership.test native-table-plain-paste.test (68) passed. Vite build, Playwright writer-table-insertion-history.spec filtered by moving cell (3), writer-native-table-paste.spec writer-native-table-selection-commands.spec writer-native-table-cursor-rings.spec (10), typecheck, scoped ESLint, Prettier and git diff --check passed. Temporary Chrome channel configuration removed."
id_source: "generated"
---
## Summary

Audit Writer table selection typing and deletion

Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.

## Scope

- In scope: Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer table selection typing and deletion".

## Plan

Check typing, deleting and undoing selected table contents in Writer against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer selection handling and SwWrtShell insertion and deletion. Run targeted Writer table editing tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:47:10.511Z — VERIFY — ok

By: CODER

Note: Verified b4776fdf5 with 137 focused Writer tests and 13 Chrome cases covering tracked edits, history and table gestures. Typecheck, lint and build passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:47:09.872Z, excerpt_hash=sha256:e574163c1b07e5cad0999fc414b7bc34ac4adee11e2697158d5939899ec9a095

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212241-N23GGX/blueprint/resolved-snapshot.json
- old_digest: eeacfe35c63b14a6411f90b98d0558efe55797554c9acc328ef0b75fea76be99
- current_digest: eeacfe35c63b14a6411f90b98d0558efe55797554c9acc328ef0b75fea76be99
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212241-N23GGX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212241-N23GGX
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

SwCursorShell::Push and ClearMark in crsrsh.cxx retain the displayed table point through Insert and DelRight/DelLeft. The first sorted edit range had incorrectly replaced this point when recording changes. All three tracked Chrome cases failed before the repair. Empty tracked selections now release without history. NewTableSelection in swcrsr.cxx uses SEARCH_NONE for moved endpoints. Previously a changed middle column selection still affected nine cells instead of three. Preserve edge selection only at its original endpoints and on history reconstruction. Targeted npm run test:writer -- native-table-cursor-rings.test native-table-selection.test native-table-editing.test (69) and native-table-mouse.test native-table-selection-ownership.test native-table-plain-paste.test (68) passed. Vite build, Playwright writer-table-insertion-history.spec filtered by moving cell (3), writer-native-table-paste.spec writer-native-table-selection-commands.spec writer-native-table-cursor-rings.spec (10), typecheck, scoped ESLint, Prettier and git diff --check passed. Temporary Chrome channel configuration removed.

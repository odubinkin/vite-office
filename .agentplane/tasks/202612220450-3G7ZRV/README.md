---
id: "202612220450-3G7ZRV"
title: "Audit Writer deletion keys on selected table cells"
result_summary: "Fixed Writer selection deletion across nested table cell boundaries and verified grouped history."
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
  updated_at: "2026-12-22T04:50:44.914Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:56:29.890Z"
  updated_by: "CODER"
  note: "Verified a015f98ee with 70 targeted Writer tests, ten selected Chrome tests, build, typecheck, scoped lint and git diff --cached --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:56:30.384Z"
  updated_by: "EVALUATOR"
  note: "Nested table selection deletion now creates cell-local undo ranges."
  evaluated_sha: "a015f98ee9ba2e59f0bf6e74ee255f3c1a45fcf8"
  blueprint_digest: "a0f9b04cd7ecf16da7dc4ad6c42951ba97ad50cc4a72b188d0cd89679bc0806b"
  evidence_refs:
    - ".agentplane/tasks/202612220450-3G7ZRV/README.md"
    - ".agentplane/tasks/202612220450-3G7ZRV/quality/20261222-045630384-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220450-3G7ZRV/quality/20261222-045630384-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220450-3G7ZRV/quality/20261222-045630384-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220450-3G7ZRV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
    - "apps/office/src/sw/source/core/edit/eddel.ts"
  findings:
    - "Both keys clear the outer selection without an invalid cross-section undo action. Undo restores selected boxes, content and neighboring columns."
commit:
  hash: "a015f98ee9ba2e59f0bf6e74ee255f3c1a45fcf8"
  message: "🐛 3G7ZRV code: split Writer deletion at nested table cell boundaries"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Delete and Backspace in selected table cells and axes."
  -
    author: "CODER"
    body: "Verified: 70 focused Writer tests, ten Chrome scenarios, Vite build, typecheck, scoped lint and whitespace validation passed."
events:
  -
    type: "status"
    at: "2026-12-22T04:50:45.271Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Delete and Backspace in selected table cells and axes."
  -
    type: "verify"
    at: "2026-12-22T04:56:29.890Z"
    author: "CODER"
    state: "ok"
    note: "Verified a015f98ee with 70 targeted Writer tests, ten selected Chrome tests, build, typecheck, scoped lint and git diff --cached --check."
  -
    type: "status"
    at: "2026-12-22T04:57:25.029Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 70 focused Writer tests, ten Chrome scenarios, Vite build, typecheck, scoped lint and whitespace validation passed."
doc_version: 3
doc_updated_at: "2026-12-22T04:57:25.030Z"
doc_updated_by: "CODER"
description: "Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands."
sections:
  Summary: |-
    Audit Writer deletion keys on selected table cells

    Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.
  Scope: |-
    - In scope: Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.
    - Out of scope: unrelated refactors not required for "Audit Writer deletion keys on selected table cells".
  Plan: "Check Writer Delete and Backspace in selected table cells and axes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer key routing, shell deletion and table selection history. Run targeted Writer table deletion unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:56:29.890Z — VERIFY — ok

    By: CODER

    Note: Verified a015f98ee with 70 targeted Writer tests, ten selected Chrome tests, build, typecheck, scoped lint and git diff --cached --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:56:29.239Z, excerpt_hash=sha256:ab8a3453e518252aed510e5ee9abe759d4c7b11f92e11f50846941d34134541c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220450-3G7ZRV/blueprint/resolved-snapshot.json
    - old_digest: a0f9b04cd7ecf16da7dc4ad6c42951ba97ad50cc4a72b188d0cd89679bc0806b
    - current_digest: a0f9b04cd7ecf16da7dc4ad6c42951ba97ad50cc4a72b188d0cd89679bc0806b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220450-3G7ZRV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220450-3G7ZRV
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
  Findings: "SwTableCursor::MakeBoxSels (sw/source/core/crsr/swcrsr.cxx) uses the first and last content nodes. SwEditShell::DeleteSel (sw/source/core/edit/eddel.cxx) separates cross-section content and moves to the next content node. The initial Chrome trace recorded a SwUndoDelete exception when the first paragraph belonged to a nested table. Traverse actual text owners across box boundaries and retain complete nested tables within ordinary same-box deletion ranges. Verified Delete and Backspace with leading and surrounded tables, undo, redo, typing, and column coverage for a trailing nested table. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer deletion keys on selected table cells

Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.

## Scope

- In scope: Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.
- Out of scope: unrelated refactors not required for "Audit Writer deletion keys on selected table cells".

## Plan

Check Writer Delete and Backspace in selected table cells and axes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer key routing, shell deletion and table selection history. Run targeted Writer table deletion unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:56:29.890Z — VERIFY — ok

By: CODER

Note: Verified a015f98ee with 70 targeted Writer tests, ten selected Chrome tests, build, typecheck, scoped lint and git diff --cached --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:56:29.239Z, excerpt_hash=sha256:ab8a3453e518252aed510e5ee9abe759d4c7b11f92e11f50846941d34134541c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220450-3G7ZRV/blueprint/resolved-snapshot.json
- old_digest: a0f9b04cd7ecf16da7dc4ad6c42951ba97ad50cc4a72b188d0cd89679bc0806b
- current_digest: a0f9b04cd7ecf16da7dc4ad6c42951ba97ad50cc4a72b188d0cd89679bc0806b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220450-3G7ZRV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220450-3G7ZRV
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

SwTableCursor::MakeBoxSels (sw/source/core/crsr/swcrsr.cxx) uses the first and last content nodes. SwEditShell::DeleteSel (sw/source/core/edit/eddel.cxx) separates cross-section content and moves to the next content node. The initial Chrome trace recorded a SwUndoDelete exception when the first paragraph belonged to a nested table. Traverse actual text owners across box boundaries and retain complete nested tables within ordinary same-box deletion ranges. Verified Delete and Backspace with leading and surrounded tables, undo, redo, typing, and column coverage for a trailing nested table. Temporary Chrome configuration removed.

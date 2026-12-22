---
id: "202612220432-8VJNNF"
title: "Audit Writer viewport during list and paragraph editing"
result_summary: "Aligned Writer caret scrolling during list editing and history in body text and tables."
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
  updated_at: "2026-12-22T04:33:03.084Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:39:09.883Z"
  updated_by: "CODER"
  note: "Verified 30153f420 with 100 focused Writer unit tests, 14 Writer viewport Chrome cases, Vite build, typecheck, scoped ESLint and git diff --cached --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:39:10.376Z"
  updated_by: "EVALUATOR"
  note: "Writer follows active paragraph formatting across body and table edits."
  evaluated_sha: "30153f4200d7c3c15387b8260de082c553e3cfa2"
  blueprint_digest: "2f2ea1f0bf13cb17f70901bd38b830b47a22a7a88416a5e8227839fc32ec77f0"
  evidence_refs:
    - ".agentplane/tasks/202612220432-8VJNNF/README.md"
    - ".agentplane/tasks/202612220432-8VJNNF/quality/20261222-043910376-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220432-8VJNNF/quality/20261222-043910376-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220432-8VJNNF/quality/20261222-043910376-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220432-8VJNNF/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "Stationary list edits now reveal the caret while visible lines and comment viewport stay stable."
commit:
  hash: "30153f4200d7c3c15387b8260de082c553e3cfa2"
  message: "🐛 8VJNNF code: reveal the active Writer caret after paragraph and list formatting"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer scroll position during list and paragraph edits on distant pages."
  -
    author: "CODER"
    body: "Verified: Both stationary caret regressions pass within 14 Chrome viewport cases and 100 targeted Writer tests. Build, types, lint and whitespace pass."
events:
  -
    type: "status"
    at: "2026-12-22T04:33:03.444Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer scroll position during list and paragraph edits on distant pages."
  -
    type: "verify"
    at: "2026-12-22T04:39:09.883Z"
    author: "CODER"
    state: "ok"
    note: "Verified 30153f420 with 100 focused Writer unit tests, 14 Writer viewport Chrome cases, Vite build, typecheck, scoped ESLint and git diff --cached --check."
  -
    type: "status"
    at: "2026-12-22T04:40:21.080Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Both stationary caret regressions pass within 14 Chrome viewport cases and 100 targeted Writer tests. Build, types, lint and whitespace pass."
doc_version: 3
doc_updated_at: "2026-12-22T04:40:21.082Z"
doc_updated_by: "CODER"
description: "Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies."
sections:
  Summary: |-
    Audit Writer viewport during list and paragraph editing

    Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.
  Scope: |-
    - In scope: Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport during list and paragraph editing".
  Plan: "Check Writer scroll position during list and paragraph edits on distant pages against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell cursor updates, scrolling and edit reveal. Run targeted Writer viewport and editing unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:39:09.883Z — VERIFY — ok

    By: CODER

    Note: Verified 30153f420 with 100 focused Writer unit tests, 14 Writer viewport Chrome cases, Vite build, typecheck, scoped ESLint and git diff --cached --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:39:09.279Z, excerpt_hash=sha256:092901ea614303524b1d799c042fa3d6fdd055735b145657010f6816cc52e66e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220432-8VJNNF/blueprint/resolved-snapshot.json
    - old_digest: 2f2ea1f0bf13cb17f70901bd38b830b47a22a7a88416a5e8227839fc32ec77f0
    - current_digest: 2f2ea1f0bf13cb17f70901bd38b830b47a22a7a88416a5e8227839fc32ec77f0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220432-8VJNNF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220432-8VJNNF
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
  Findings: "SwEditShell::NumUpDown and SetCurNumRule in sw/source/core/edit/ednumber.cxx end shell actions. SwCursorShell::EndAction and UpdateCursor in sw/source/core/crsr/crsrsh.cxx request SCROLLWIN and MakeSelVisible even for an unchanged point. Two baseline Chrome failures showed an offscreen caret after list edits. Compare active paragraph layout and numbering alongside text and point on revision changes. Both tests pass through history, typing and Enter. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer viewport during list and paragraph editing

Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.

## Scope

- In scope: Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer viewport during list and paragraph editing".

## Plan

Check Writer scroll position during list and paragraph edits on distant pages against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell cursor updates, scrolling and edit reveal. Run targeted Writer viewport and editing unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:39:09.883Z — VERIFY — ok

By: CODER

Note: Verified 30153f420 with 100 focused Writer unit tests, 14 Writer viewport Chrome cases, Vite build, typecheck, scoped ESLint and git diff --cached --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:39:09.279Z, excerpt_hash=sha256:092901ea614303524b1d799c042fa3d6fdd055735b145657010f6816cc52e66e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220432-8VJNNF/blueprint/resolved-snapshot.json
- old_digest: 2f2ea1f0bf13cb17f70901bd38b830b47a22a7a88416a5e8227839fc32ec77f0
- current_digest: 2f2ea1f0bf13cb17f70901bd38b830b47a22a7a88416a5e8227839fc32ec77f0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220432-8VJNNF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220432-8VJNNF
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

SwEditShell::NumUpDown and SetCurNumRule in sw/source/core/edit/ednumber.cxx end shell actions. SwCursorShell::EndAction and UpdateCursor in sw/source/core/crsr/crsrsh.cxx request SCROLLWIN and MakeSelVisible even for an unchanged point. Two baseline Chrome failures showed an offscreen caret after list edits. Compare active paragraph layout and numbering alongside text and point on revision changes. Both tests pass through history, typing and Enter. Temporary Chrome configuration removed.

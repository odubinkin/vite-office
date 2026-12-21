---
id: "202612211544-AHV1HV"
title: "Match Writer word deletion at paragraph and table boundaries"
result_summary: "Aligned Writer word deletion in table and body text with visible boundaries and history."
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
  updated_at: "2026-12-21T15:44:54.660Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T15:52:20.335Z"
  updated_by: "CODER"
  note: "Verified 09fe499a9 with 48 focused Writer unit tests, 27 Chrome checks, lint, build, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T15:52:20.819Z"
  updated_by: "EVALUATOR"
  note: "Writer word deletion follows active point, punctuation and cell boundaries."
  evaluated_sha: "09fe499a98b47051a324905de83d53aeeb6c3e90"
  blueprint_digest: "5dc89c1f6e5a84626c6cf42b94c434e1a01f2716c259becb292c6c1acf2a02c7"
  evidence_refs:
    - ".agentplane/tasks/202612211544-AHV1HV/README.md"
    - ".agentplane/tasks/202612211544-AHV1HV/quality/20261221-155220819-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211544-AHV1HV/quality/20261221-155220819-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211544-AHV1HV/quality/20261221-155220819-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211544-AHV1HV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-editing.test.ts"
  findings:
    - "Both browser failures resolved. Confirmed undo and stable last-page viewport."
commit:
  hash: "09fe499a98b47051a324905de83d53aeeb6c3e90"
  message: "🐛 AHV1HV code: respect Writer word deletion boundaries and visible text"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer word deletion, selection and undo behavior."
  -
    author: "CODER"
    body: "Verified: 48 Writer unit and 27 targeted Chrome checks passed with typecheck, build and lint."
events:
  -
    type: "status"
    at: "2026-12-21T15:44:55.019Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer word deletion, selection and undo behavior."
  -
    type: "verify"
    at: "2026-12-21T15:52:20.335Z"
    author: "CODER"
    state: "ok"
    note: "Verified 09fe499a9 with 48 focused Writer unit tests, 27 Chrome checks, lint, build, types and whitespace."
  -
    type: "status"
    at: "2026-12-21T15:53:25.255Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 48 Writer unit and 27 targeted Chrome checks passed with typecheck, build and lint."
doc_version: 3
doc_updated_at: "2026-12-21T15:53:25.255Z"
doc_updated_by: "CODER"
description: "Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows."
sections:
  Summary: |-
    Match Writer word deletion at paragraph and table boundaries

    Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.
  Scope: |-
    - In scope: Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Match Writer word deletion at paragraph and table boundaries".
  Plan: "Check word deletion at body and table boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer deletion handlers. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T15:52:20.335Z — VERIFY — ok

    By: CODER

    Note: Verified 09fe499a9 with 48 focused Writer unit tests, 27 Chrome checks, lint, build, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:52:19.706Z, excerpt_hash=sha256:746e550d366335ba82f6273c2edd99bc3de9321d7f93d11f2d839057abeb04bd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211544-AHV1HV/blueprint/resolved-snapshot.json
    - old_digest: 5dc89c1f6e5a84626c6cf42b94c434e1a01f2716c259becb292c6c1acf2a02c7
    - current_digest: 5dc89c1f6e5a84626c6cf42b94c434e1a01f2716c259becb292c6c1acf2a02c7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211544-AHV1HV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211544-AHV1HV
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
  Findings: "Traced Accelerators.xcu, SwWrtShell::DelNxtWord/DelPrvWord in delete.cxx, NxtWrdForDelete/PrvWrdForDelete in wrtsh4.cxx and BreakIteratorImpl. Before correction Control+Backspace left thre of three, virtual deleteWordForward left the original text. Now the edit window routes both intents through visible word boundaries with temporary selection, undo and same-section paragraph joining. Verified hidden redline projection and final page scroll. npm run test:writer -- native-table-editing.test.ts native-list-backspace.test.ts native-cell-list-backspace.test.tsx writer-geometry.test.ts --maxWorkers=1 passed 48. Chrome writer-table-navigation and writer-viewport passed 27. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config."
id_source: "generated"
---
## Summary

Match Writer word deletion at paragraph and table boundaries

Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.

## Scope

- In scope: Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.
- Out of scope: unrelated refactors not required for "Match Writer word deletion at paragraph and table boundaries".

## Plan

Check word deletion at body and table boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer deletion handlers. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T15:52:20.335Z — VERIFY — ok

By: CODER

Note: Verified 09fe499a9 with 48 focused Writer unit tests, 27 Chrome checks, lint, build, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:52:19.706Z, excerpt_hash=sha256:746e550d366335ba82f6273c2edd99bc3de9321d7f93d11f2d839057abeb04bd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211544-AHV1HV/blueprint/resolved-snapshot.json
- old_digest: 5dc89c1f6e5a84626c6cf42b94c434e1a01f2716c259becb292c6c1acf2a02c7
- current_digest: 5dc89c1f6e5a84626c6cf42b94c434e1a01f2716c259becb292c6c1acf2a02c7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211544-AHV1HV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211544-AHV1HV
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

Traced Accelerators.xcu, SwWrtShell::DelNxtWord/DelPrvWord in delete.cxx, NxtWrdForDelete/PrvWrdForDelete in wrtsh4.cxx and BreakIteratorImpl. Before correction Control+Backspace left thre of three, virtual deleteWordForward left the original text. Now the edit window routes both intents through visible word boundaries with temporary selection, undo and same-section paragraph joining. Verified hidden redline projection and final page scroll. npm run test:writer -- native-table-editing.test.ts native-list-backspace.test.ts native-cell-list-backspace.test.tsx writer-geometry.test.ts --maxWorkers=1 passed 48. Chrome writer-table-navigation and writer-viewport passed 27. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config.

---
id: "202612220129-T1MRB9"
title: "Align Writer vertical travel at shared soft wrap positions"
result_summary: "Aligned Writer vertical arrow travel and selection reversal at shared soft wraps."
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
  updated_at: "2026-12-22T01:30:01.292Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:34:46.705Z"
  updated_by: "CODER"
  note: "Verified 8ed58bb1d with 70 focused Writer tests and eight Chrome workflows, scoped lint, typecheck, whitespace and build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:34:47.199Z"
  updated_by: "EVALUATOR"
  note: "Writer vertical arrow travel respects shared line ends and selection reversal."
  evaluated_sha: "8ed58bb1d4673bfc415ed648c9ae9014c4b2e95c"
  blueprint_digest: "f0ddc7efdc6073a210654f8ad2d8737122f3f268da11fd9140162ff979111c68"
  evidence_refs:
    - ".agentplane/tasks/202612220129-T1MRB9/README.md"
    - ".agentplane/tasks/202612220129-T1MRB9/quality/20261222-013447199-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220129-T1MRB9/quality/20261222-013447199-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220129-T1MRB9/quality/20261222-013447199-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220129-T1MRB9/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.ts"
  findings:
    - "Two Chrome regressions now keep the two-line word in its cell through End, Down, Up, Down and input."
commit:
  hash: "8ed58bb1d4673bfc415ed648c9ae9014c4b2e95c"
  message: "🐛 T1MRB9 code: retain Writer line-end affinity during vertical cell travel"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer vertical arrow movement and selection after End at soft wraps."
  -
    author: "CODER"
    body: "Verified: 70 targeted Writer tests, eight Chrome workflows, scoped lint, typecheck, build and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T01:30:01.652Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical arrow movement and selection after End at soft wraps."
  -
    type: "verify"
    at: "2026-12-22T01:34:46.705Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8ed58bb1d with 70 focused Writer tests and eight Chrome workflows, scoped lint, typecheck, whitespace and build."
  -
    type: "status"
    at: "2026-12-22T01:35:55.592Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 70 targeted Writer tests, eight Chrome workflows, scoped lint, typecheck, build and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T01:35:55.592Z"
doc_updated_by: "CODER"
description: "Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows."
sections:
  Summary: |-
    Align Writer vertical travel at shared soft wrap positions

    Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.
  Scope: |-
    - In scope: Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Writer vertical travel at shared soft wrap positions".
  Plan: "Check Writer vertical arrow movement and selection after End at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwTextCursor and browser geometry. Run targeted Writer cursor unit and Chrome tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:34:46.705Z — VERIFY — ok

    By: CODER

    Note: Verified 8ed58bb1d with 70 focused Writer tests and eight Chrome workflows, scoped lint, typecheck, whitespace and build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:34:46.056Z, excerpt_hash=sha256:2ec8f153d14564bdc6aedae5918a880913ec743308a701bc62e6994da0b04fd8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220129-T1MRB9/blueprint/resolved-snapshot.json
    - old_digest: f0ddc7efdc6073a210654f8ad2d8737122f3f268da11fd9140162ff979111c68
    - current_digest: f0ddc7efdc6073a210654f8ad2d8737122f3f268da11fd9140162ff979111c68
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220129-T1MRB9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220129-T1MRB9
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
  Findings: "Compared SwTextCursor::CharCursorToLine and SwTextFrame::UnitUp_/UnitDown_ in itrtxt.cxx and frmcrsr.cxx. In Chrome, End at a shared wrap followed by Down entered row 2 instead of the second line of row 1, with and without Shift. Reversing a Shift move also lost the affinity when the DOM collapsed the range. Both sequences now retain the correct inline position through continued typing. In apps/office ran npm run test:writer -- native-line-margin.test native-paragraph-lines.test native-cursor-frame-chain.test native-frame-position-mapping.test writer-geometry.test --maxWorkers=1 (70 passed), typecheck, scoped lint and vite build. Playwright writer-table-navigation.spec writer-paragraph-break-controls.spec writer-native-cursor-frame-chain.spec -g 'soft wrap|trailing break|inserts a line break|follow Home|table arrows|wrapped' --workers=1 passed 8 Chrome scenarios. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Align Writer vertical travel at shared soft wrap positions

Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.

## Scope

- In scope: Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Writer vertical travel at shared soft wrap positions".

## Plan

Check Writer vertical arrow movement and selection after End at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwTextCursor and browser geometry. Run targeted Writer cursor unit and Chrome tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:34:46.705Z — VERIFY — ok

By: CODER

Note: Verified 8ed58bb1d with 70 focused Writer tests and eight Chrome workflows, scoped lint, typecheck, whitespace and build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:34:46.056Z, excerpt_hash=sha256:2ec8f153d14564bdc6aedae5918a880913ec743308a701bc62e6994da0b04fd8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220129-T1MRB9/blueprint/resolved-snapshot.json
- old_digest: f0ddc7efdc6073a210654f8ad2d8737122f3f268da11fd9140162ff979111c68
- current_digest: f0ddc7efdc6073a210654f8ad2d8737122f3f268da11fd9140162ff979111c68
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220129-T1MRB9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220129-T1MRB9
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

Compared SwTextCursor::CharCursorToLine and SwTextFrame::UnitUp_/UnitDown_ in itrtxt.cxx and frmcrsr.cxx. In Chrome, End at a shared wrap followed by Down entered row 2 instead of the second line of row 1, with and without Shift. Reversing a Shift move also lost the affinity when the DOM collapsed the range. Both sequences now retain the correct inline position through continued typing. In apps/office ran npm run test:writer -- native-line-margin.test native-paragraph-lines.test native-cursor-frame-chain.test native-frame-position-mapping.test writer-geometry.test --maxWorkers=1 (70 passed), typecheck, scoped lint and vite build. Playwright writer-table-navigation.spec writer-paragraph-break-controls.spec writer-native-cursor-frame-chain.spec -g 'soft wrap|trailing break|inserts a line break|follow Home|table arrows|wrapped' --workers=1 passed 8 Chrome scenarios. Temporary Chrome config removed.

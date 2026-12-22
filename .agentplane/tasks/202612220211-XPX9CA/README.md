---
id: "202612220211-XPX9CA"
title: "Audit Writer page travel through table selections"
result_summary: "Aligned Writer Shift PageUp and PageDown with table selection boundaries and scroll fallback."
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
  updated_at: "2026-12-22T02:11:18.455Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:15:49.036Z"
  updated_by: "CODER"
  note: "Verified 2f91259c2 with 53 targeted Writer tests, 14 Chrome scenarios, build, lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:15:49.529Z"
  updated_by: "EVALUATOR"
  note: "Page travel respects table selection boundaries on new and restored screen hits."
  evaluated_sha: "2f91259c270efc9df637a26c146b48fe241b0cc5"
  blueprint_digest: "b04286edf6c0265c8f1af95b452ec7b57dd28d025b3c0012f45a044889ba0393"
  evidence_refs:
    - ".agentplane/tasks/202612220211-XPX9CA/README.md"
    - ".agentplane/tasks/202612220211-XPX9CA/quality/20261222-021549529-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220211-XPX9CA/quality/20261222-021549529-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220211-XPX9CA/quality/20261222-021549529-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220211-XPX9CA/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-screen-travel.ts"
  findings:
    - "Both directions cross adjacent tables from the body. Rejected moves scroll without changing selected cells."
commit:
  hash: "2f91259c270efc9df637a26c146b48fe241b0cc5"
  message: "🐛 XPX9CA code: constrain Writer page selection to valid table boundaries"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer PageUp and PageDown table travel and selection behavior."
  -
    author: "CODER"
    body: "Verified: Verified 53 focused Writer tests, 14 Chrome scenarios, build, typecheck, lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T02:11:18.819Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer PageUp and PageDown table travel and selection behavior."
  -
    type: "verify"
    at: "2026-12-22T02:15:49.036Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2f91259c2 with 53 targeted Writer tests, 14 Chrome scenarios, build, lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T02:16:58.925Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 53 focused Writer tests, 14 Chrome scenarios, build, typecheck, lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T02:16:58.926Z"
doc_updated_by: "CODER"
description: "Compare existing Writer PageUp and PageDown travel through tables, Shift selection constraints and scrolling with upstream. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Writer page travel through table selections

    Compare existing Writer PageUp and PageDown travel through tables, Shift selection constraints and scrolling with upstream. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare existing Writer PageUp and PageDown travel through tables, Shift selection constraints and scrolling with upstream. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer page travel through table selections".
  Plan: "Check Writer PageUp and PageDown table travel and selection behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwWrtShell page movement and table cursor checks. Run targeted Writer page travel unit and Chrome scenarios. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:15:49.036Z — VERIFY — ok

    By: CODER

    Note: Verified 2f91259c2 with 53 targeted Writer tests, 14 Chrome scenarios, build, lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:15:48.388Z, excerpt_hash=sha256:4646731c67fe772fd4db20792e2a0ff7c0f49b0bd23f5ee5bf1595479b6eb236

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220211-XPX9CA/blueprint/resolved-snapshot.json
    - old_digest: b04286edf6c0265c8f1af95b452ec7b57dd28d025b3c0012f45a044889ba0393
    - current_digest: b04286edf6c0265c8f1af95b452ec7b57dd28d025b3c0012f45a044889ba0393
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220211-XPX9CA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220211-XPX9CA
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
  Findings: "SwWrtShell::PushCursor and PopCursor in move.cxx use SetCursor. SwCursorShell::SetCursor (crsrsh.cxx) ignores hits inside an active table box and calls SwCursor::IsSelOvr with ChangePos (swcrsr.cxx). Direction comes from the mark for page moves. SwView::PageDownCursor and PageUpCursor fall back to scrolling after rejected pushes. Four Chrome controls failed before the fix. Body selection landed in First16c0 or Second21c0 and table selection crossed to Second7c0 or First23c0. Applied selection constraints before recording a hit and when returning to a saved cursor. Ran npm run test:writer -- native-line-margin.test native-table-selection.test writer-geometry.test --maxWorkers=1 (53 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Chrome via temporary config (removed) ran writer-table-travel.spec writer-table-navigation.spec writer-viewport.spec -g 'Shift page selection|Shift travel|screen travel' (12 passed) plus two additional writer-table-travel.spec checks for a tall selected box and a saved return position (2 passed)."
id_source: "generated"
---
## Summary

Audit Writer page travel through table selections

Compare existing Writer PageUp and PageDown travel through tables, Shift selection constraints and scrolling with upstream. Preserve file and dialog behavior.

## Scope

- In scope: Compare existing Writer PageUp and PageDown travel through tables, Shift selection constraints and scrolling with upstream. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Writer page travel through table selections".

## Plan

Check Writer PageUp and PageDown table travel and selection behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwWrtShell page movement and table cursor checks. Run targeted Writer page travel unit and Chrome scenarios. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:15:49.036Z — VERIFY — ok

By: CODER

Note: Verified 2f91259c2 with 53 targeted Writer tests, 14 Chrome scenarios, build, lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:15:48.388Z, excerpt_hash=sha256:4646731c67fe772fd4db20792e2a0ff7c0f49b0bd23f5ee5bf1595479b6eb236

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220211-XPX9CA/blueprint/resolved-snapshot.json
- old_digest: b04286edf6c0265c8f1af95b452ec7b57dd28d025b3c0012f45a044889ba0393
- current_digest: b04286edf6c0265c8f1af95b452ec7b57dd28d025b3c0012f45a044889ba0393
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220211-XPX9CA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220211-XPX9CA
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

SwWrtShell::PushCursor and PopCursor in move.cxx use SetCursor. SwCursorShell::SetCursor (crsrsh.cxx) ignores hits inside an active table box and calls SwCursor::IsSelOvr with ChangePos (swcrsr.cxx). Direction comes from the mark for page moves. SwView::PageDownCursor and PageUpCursor fall back to scrolling after rejected pushes. Four Chrome controls failed before the fix. Body selection landed in First16c0 or Second21c0 and table selection crossed to Second7c0 or First23c0. Applied selection constraints before recording a hit and when returning to a saved cursor. Ran npm run test:writer -- native-line-margin.test native-table-selection.test writer-geometry.test --maxWorkers=1 (53 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Chrome via temporary config (removed) ran writer-table-travel.spec writer-table-navigation.spec writer-viewport.spec -g 'Shift page selection|Shift travel|screen travel' (12 passed) plus two additional writer-table-travel.spec checks for a tall selected box and a saved return position (2 passed).

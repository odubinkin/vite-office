---
id: "202612212142-BPMZZV"
title: "Audit Writer page boundary edits and viewport recovery"
result_summary: "Aligned Writer character travel across page splits."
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
  updated_at: "2026-12-21T21:43:00.453Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:47:20.617Z"
  updated_by: "CODER"
  note: "Verified d67a069e2 with 6 focused Chrome viewport and 4 geometry tests including replacement, restored text and visible page bounds."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:47:21.112Z"
  updated_by: "EVALUATOR"
  note: "Page boundaries no longer introduce an extra character step in a split Writer paragraph."
  evaluated_sha: "d67a069e23674cdeceb467892cfe02f61c646958"
  blueprint_digest: "063e788ef3586836224b12763c7335f12f9a5650ba4203dcb939c1579080ad1f"
  evidence_refs:
    - ".agentplane/tasks/202612212142-BPMZZV/README.md"
    - ".agentplane/tasks/202612212142-BPMZZV/quality/20261221-214721112-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212142-BPMZZV/quality/20261221-214721112-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212142-BPMZZV/quality/20261221-214721112-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212142-BPMZZV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "DOM frame transitions consumed a key without changing the paragraph offset."
commit:
  hash: "d67a069e23674cdeceb467892cfe02f61c646958"
  message: "🐛 BPMZZV code: move Writer caret by one grapheme across split paragraph pages"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer cursor and scroll recovery during multi-page edits and history."
  -
    author: "CODER"
    body: "Verified: Six targeted Chrome viewport cases and four geometry tests passed including shared page offsets, replacement and undo."
events:
  -
    type: "status"
    at: "2026-12-21T21:43:00.810Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer cursor and scroll recovery during multi-page edits and history."
  -
    type: "verify"
    at: "2026-12-21T21:47:20.617Z"
    author: "CODER"
    state: "ok"
    note: "Verified d67a069e2 with 6 focused Chrome viewport and 4 geometry tests including replacement, restored text and visible page bounds."
  -
    type: "status"
    at: "2026-12-21T21:48:29.118Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Six targeted Chrome viewport cases and four geometry tests passed including shared page offsets, replacement and undo."
doc_version: 3
doc_updated_at: "2026-12-21T21:48:29.119Z"
doc_updated_by: "CODER"
description: "Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start."
sections:
  Summary: |-
    Audit Writer page boundary edits and viewport recovery

    Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.
  Scope: |-
    - In scope: Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.
    - Out of scope: unrelated refactors not required for "Audit Writer page boundary edits and viewport recovery".
  Plan: "Check Writer cursor and scroll recovery during multi-page edits and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursorShell updates, Writer visible area and split paragraph projection. Run targeted Writer page boundary edits, history and scrolling checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:47:20.617Z — VERIFY — ok

    By: CODER

    Note: Verified d67a069e2 with 6 focused Chrome viewport and 4 geometry tests including replacement, restored text and visible page bounds.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:47:19.969Z, excerpt_hash=sha256:72a484a4f60cbbb00b06d64acac8a09d9eeaad7d8776d8fc70414acd3f746152

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212142-BPMZZV/blueprint/resolved-snapshot.json
    - old_digest: 063e788ef3586836224b12763c7335f12f9a5650ba4203dcb939c1579080ad1f
    - current_digest: 063e788ef3586836224b12763c7335f12f9a5650ba4203dcb939c1579080ad1f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212142-BPMZZV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212142-BPMZZV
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
  Findings: "SwTextFrame::GetFrameAtPos (sw/source/core/text/frmcrsr.cxx) places the shared offset on the follow except for right margin affinity. SwCursor::LeftRight moves by content and SwCursorShell makes the character visible. Before d67a069e2 Chrome moved from physical page three to two but left the paragraph position unchanged at 8093 instead of 8092. Click and Home established the initial caret. The edit-only case already passed. Implemented logical steps at the shared boundary and checked horizontal movement, Shift, replacement, undo, redo and backspace in a 16500-character paragraph. Six focused writer-viewport Chrome cases and four writer-geometry Vitest cases passed, as did Vite build, scoped lint, typecheck and whitespace checks. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit Writer page boundary edits and viewport recovery

Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.

## Scope

- In scope: Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.
- Out of scope: unrelated refactors not required for "Audit Writer page boundary edits and viewport recovery".

## Plan

Check Writer cursor and scroll recovery during multi-page edits and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursorShell updates, Writer visible area and split paragraph projection. Run targeted Writer page boundary edits, history and scrolling checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:47:20.617Z — VERIFY — ok

By: CODER

Note: Verified d67a069e2 with 6 focused Chrome viewport and 4 geometry tests including replacement, restored text and visible page bounds.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:47:19.969Z, excerpt_hash=sha256:72a484a4f60cbbb00b06d64acac8a09d9eeaad7d8776d8fc70414acd3f746152

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212142-BPMZZV/blueprint/resolved-snapshot.json
- old_digest: 063e788ef3586836224b12763c7335f12f9a5650ba4203dcb939c1579080ad1f
- current_digest: 063e788ef3586836224b12763c7335f12f9a5650ba4203dcb939c1579080ad1f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212142-BPMZZV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212142-BPMZZV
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

SwTextFrame::GetFrameAtPos (sw/source/core/text/frmcrsr.cxx) places the shared offset on the follow except for right margin affinity. SwCursor::LeftRight moves by content and SwCursorShell makes the character visible. Before d67a069e2 Chrome moved from physical page three to two but left the paragraph position unchanged at 8093 instead of 8092. Click and Home established the initial caret. The edit-only case already passed. Implemented logical steps at the shared boundary and checked horizontal movement, Shift, replacement, undo, redo and backspace in a 16500-character paragraph. Six focused writer-viewport Chrome cases and four writer-geometry Vitest cases passed, as did Vite build, scoped lint, typecheck and whitespace checks. Temporary Chrome config removed.

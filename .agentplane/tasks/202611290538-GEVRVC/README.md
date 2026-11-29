---
id: "202611290538-GEVRVC"
title: "Connect Calc Detective precedent and dependent trace levels"
result_summary: "Connected Calc Detective precedent and dependent arrow levels to the menu, shortcuts, grid and ODS drawing objects."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:38:29.919Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:49:33.116Z"
  updated_by: "CODER"
  note: "Passed 61 tests across 10 affected Calc modules with one worker. Checked menu, shortcuts, depth, cycles, range and cross-sheet arrows, undo, clear all, Worker and ODS. Office types, scoped lint and format, JSDoc, provenance, inventory, dependency boundaries and file size passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:49:43.628Z"
  updated_by: "EVALUATOR"
  note: "Calc Detective trace levels match the pinned level and drawing contracts in the approved scope."
  evaluated_sha: "d26d12d1ad6380962a812dbd3ff2fb7d3ea0564b"
  blueprint_digest: "0828d0c57a0b589d5af67f9ae011faeea3a1255c469eda56d3f16375d2bb2734"
  evidence_refs:
    - ".agentplane/tasks/202611290538-GEVRVC/README.md"
    - ".agentplane/tasks/202611290538-GEVRVC/quality/20261129-054943628-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290538-GEVRVC/quality/20261129-054943628-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290538-GEVRVC/quality/20261129-054943628-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290538-GEVRVC/blueprint/resolved-snapshot.json"
    - "output/calc-next/GEVRVC-final-tests.log"
  findings:
    - "Menu and shortcut dispatch, cycles, range and cross-sheet geometry, native deletion anchors, drawing undo, and persistence are covered."
commit:
  hash: "d26d12d1ad6380962a812dbd3ff2fb7d3ea0564b"
  message: "🧩 GEVRVC code: connect Calc Detective dependency traces"
comments:
  -
    author: "CODER"
    body: "Start: connect Calc Detective trace levels to the native formula-reference and drawing owners."
  -
    author: "CODER"
    body: "Verified: The native Detective level commands, drawing undo, cross-sheet markers, ODS and Worker transfer passed all 61 targeted tests and scoped checks."
events:
  -
    type: "status"
    at: "2026-11-29T05:38:30.282Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc Detective trace levels to the native formula-reference and drawing owners."
  -
    type: "verify"
    at: "2026-11-29T05:49:33.116Z"
    author: "CODER"
    state: "ok"
    note: "Passed 61 tests across 10 affected Calc modules with one worker. Checked menu, shortcuts, depth, cycles, range and cross-sheet arrows, undo, clear all, Worker and ODS. Office types, scoped lint and format, JSDoc, provenance, inventory, dependency boundaries and file size passed."
  -
    type: "status"
    at: "2026-11-29T05:51:06.553Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: The native Detective level commands, drawing undo, cross-sheet markers, ODS and Worker transfer passed all 61 targeted tests and scoped checks."
doc_version: 3
doc_updated_at: "2026-11-29T05:51:06.554Z"
doc_updated_by: "CODER"
description: "Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors."
sections:
  Summary: |-
    Connect Calc Detective precedent and dependent trace levels

    Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.
  Scope: |-
    - In scope: Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.
    - Out of scope: unrelated refactors not required for "Connect Calc Detective precedent and dependent trace levels".
  Plan: "Trace pinned detfunc level expansion, drawing identity, cross-sheet markers and deletion. Connect the four native slots to in-workbook formula traversal and existing draw-page and undo owners. Preserve arrows through native ODS highlighted ranges and Worker transfer. Leave Trace Error, automatic refresh and fill mode as separate command paths."
  Verify Steps: |-
    Inspect the pinned level insertion and deletion, draw arrow geometry, ODS Detective object format and relevant upstream tests.
    Run only affected Calc trace, drawing, formula, grid and ODS tests with one worker. Cover ranges, cycles, levels, cross-sheet indicators, undo, remove all, cut and Worker and ODS transfer.
    Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc inventory and source provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:49:33.116Z — VERIFY — ok

    By: CODER

    Note: Passed 61 tests across 10 affected Calc modules with one worker. Checked menu, shortcuts, depth, cycles, range and cross-sheet arrows, undo, clear all, Worker and ODS. Office types, scoped lint and format, JSDoc, provenance, inventory, dependency boundaries and file size passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:49:15.290Z, excerpt_hash=sha256:2f9bec8cc256710438a4ea8d5b484b923a5edd4401838fcdc19e0bf21d813b70

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290538-GEVRVC/blueprint/resolved-snapshot.json
    - old_digest: 0828d0c57a0b589d5af67f9ae011faeea3a1255c469eda56d3f16375d2bb2734
    - current_digest: 0828d0c57a0b589d5af67f9ae011faeea3a1255c469eda56d3f16375d2bb2734
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290538-GEVRVC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290538-GEVRVC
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
    Checked the pinned LibreOffice trace commands, drawing anchors and ODF detective markup. The Calc menu and accelerators add and remove displayed levels in both directions. The drawing layer retains same-sheet range frames and cross-sheet markers through undo, Worker transfer and ODS export/import. Remove All clears arrows and invalid-data circles.

    The pinned Remove Dependents implementation retains an outgoing-only marker and removes sibling arrows that share a source anchor at a removed level. Both behaviors are covered by tests and documented as CALC-903 and CALC-904.

    Targeted Vitest passed 61 tests in 10 files with one worker. The regression adjacent to upstream testTdf150219 covers a transferred cross-sheet trace followed by document-level formula deletion. The Calc UI currently has no Cut command, so this test does not exercise cutting to the clipboard. Trace Error and trace replay are outside this task.

    Office TypeScript, scoped ESLint and Prettier, git diff check, JSDoc for 18 affected sources, file size, dependency boundaries, policy routing, Calc parity inventory and scoped provenance for 11 modules passed. The full test suite was not run.
id_source: "generated"
---
## Summary

Connect Calc Detective precedent and dependent trace levels

Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.

## Scope

- In scope: Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.
- Out of scope: unrelated refactors not required for "Connect Calc Detective precedent and dependent trace levels".

## Plan

Trace pinned detfunc level expansion, drawing identity, cross-sheet markers and deletion. Connect the four native slots to in-workbook formula traversal and existing draw-page and undo owners. Preserve arrows through native ODS highlighted ranges and Worker transfer. Leave Trace Error, automatic refresh and fill mode as separate command paths.

## Verify Steps

Inspect the pinned level insertion and deletion, draw arrow geometry, ODS Detective object format and relevant upstream tests.
Run only affected Calc trace, drawing, formula, grid and ODS tests with one worker. Cover ranges, cycles, levels, cross-sheet indicators, undo, remove all, cut and Worker and ODS transfer.
Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc inventory and source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:49:33.116Z — VERIFY — ok

By: CODER

Note: Passed 61 tests across 10 affected Calc modules with one worker. Checked menu, shortcuts, depth, cycles, range and cross-sheet arrows, undo, clear all, Worker and ODS. Office types, scoped lint and format, JSDoc, provenance, inventory, dependency boundaries and file size passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:49:15.290Z, excerpt_hash=sha256:2f9bec8cc256710438a4ea8d5b484b923a5edd4401838fcdc19e0bf21d813b70

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290538-GEVRVC/blueprint/resolved-snapshot.json
- old_digest: 0828d0c57a0b589d5af67f9ae011faeea3a1255c469eda56d3f16375d2bb2734
- current_digest: 0828d0c57a0b589d5af67f9ae011faeea3a1255c469eda56d3f16375d2bb2734
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290538-GEVRVC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290538-GEVRVC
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

Checked the pinned LibreOffice trace commands, drawing anchors and ODF detective markup. The Calc menu and accelerators add and remove displayed levels in both directions. The drawing layer retains same-sheet range frames and cross-sheet markers through undo, Worker transfer and ODS export/import. Remove All clears arrows and invalid-data circles.

The pinned Remove Dependents implementation retains an outgoing-only marker and removes sibling arrows that share a source anchor at a removed level. Both behaviors are covered by tests and documented as CALC-903 and CALC-904.

Targeted Vitest passed 61 tests in 10 files with one worker. The regression adjacent to upstream testTdf150219 covers a transferred cross-sheet trace followed by document-level formula deletion. The Calc UI currently has no Cut command, so this test does not exercise cutting to the clipboard. Trace Error and trace replay are outside this task.

Office TypeScript, scoped ESLint and Prettier, git diff check, JSDoc for 18 affected sources, file size, dependency boundaries, policy routing, Calc parity inventory and scoped provenance for 11 modules passed. The full test suite was not run.

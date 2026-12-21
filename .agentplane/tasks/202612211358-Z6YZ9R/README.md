---
id: "202612211358-Z6YZ9R"
title: "Apply native Writer ruler snapping to table borders"
result_summary: "Aligned physical table ruler snapping and stabilized Writer viewport and cursor projection."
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
  updated_at: "2026-12-21T13:59:03.550Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T14:14:16.220Z"
  updated_by: "CODER"
  note: "Verified 4b07de72f with 171 targeted unit and 37 Chrome tests, five isolated travel repeats, Vite build, typecheck, lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T14:14:16.700Z"
  updated_by: "EVALUATOR"
  note: "Writer tracks ruler tick spacing and keeps the resize viewport stable."
  evaluated_sha: "4b07de72f95777fdf7936d9f3df59bb67face05c"
  blueprint_digest: "99ad42876e843de774d2b19e6189b2baf65dbbb3fdd4c2e403161224ca7bb4ba"
  evidence_refs:
    - ".agentplane/tasks/202612211358-Z6YZ9R/README.md"
    - ".agentplane/tasks/202612211358-Z6YZ9R/quality/20261221-141416700-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211358-Z6YZ9R/quality/20261221-141416700-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211358-Z6YZ9R/quality/20261221-141416700-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211358-Z6YZ9R/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-column-drag.spec.ts"
    - "apps/office/src/svx/source/dialog/native-table-ruler.test.ts"
  findings:
    - "Chrome confirms ordinary, free, coarse, linear and proportional drags at both widths. Model tests include physical scale and inch units."
commit:
  hash: "4b07de72f95777fdf7936d9f3df59bb67face05c"
  message: "🐛 Z6YZ9R code: snap Writer table borders to ruler ticks and preserve viewport during resize"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer ruler snapping and table geometry."
  -
    author: "CODER"
    body: "Verified: Writer ruler modifiers, viewport and cursor travel passed targeted checks."
events:
  -
    type: "status"
    at: "2026-12-21T13:59:03.927Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer ruler snapping and table geometry."
  -
    type: "verify"
    at: "2026-12-21T14:14:16.220Z"
    author: "CODER"
    state: "ok"
    note: "Verified 4b07de72f with 171 targeted unit and 37 Chrome tests, five isolated travel repeats, Vite build, typecheck, lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T14:15:31.554Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer ruler modifiers, viewport and cursor travel passed targeted checks."
doc_version: 3
doc_updated_at: "2026-12-21T14:15:31.556Z"
doc_updated_by: "CODER"
description: "Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations."
sections:
  Summary: |-
    Apply native Writer ruler snapping to table borders

    Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.
  Scope: |-
    - In scope: Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.
    - Out of scope: unrelated refactors not required for "Apply native Writer ruler snapping to table borders".
  Plan: "Check Writer table ruler snapping and gesture modifiers against native SvxRuler, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer and Svx ruler handlers. Run targeted shared and Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T14:14:16.220Z — VERIFY — ok

    By: CODER

    Note: Verified 4b07de72f with 171 targeted unit and 37 Chrome tests, five isolated travel repeats, Vite build, typecheck, lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T14:14:15.415Z, excerpt_hash=sha256:891c861af39add4d1e37b99a5a62127ba68cdfae79c9896a0894fb8df32f53d7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211358-Z6YZ9R/blueprint/resolved-snapshot.json
    - old_digest: 99ad42876e843de774d2b19e6189b2baf65dbbb3fdd4c2e403161224ca7bb4ba
    - current_digest: 99ad42876e843de774d2b19e6189b2baf65dbbb3fdd4c2e403161224ca7bb4ba
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211358-Z6YZ9R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211358-Z6YZ9R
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
  Findings: "Compared SvxRuler::MakePositionSticky, DragBorders, DragMargin1/2, GetCurMouseTabColNum and SwCursor::UpDown. Physical ruler units use the measured page scale separately from fitted table geometry. Logical frames without page metrics retain raw device movement. Chrome confirms a 120 px target resolves to 121 px normally, 120 with Alt, 132 with Alt+Shift at 96 dpi. Narrow-screen resizing and history previously pulled the offscreen caret into view. Reveal now follows content or point changes. A repeated ArrowUp test also exposed a pending native selectionchange at the document boundary. Projecting accepted moves immediately passed five repeats and the final batch. Verification used test:shared native-table-ruler (36), targeted test:writer drag, item boundary, selection and frame tests (135), Chrome writer-native-table-column-drag, row-drag, linear-drag, proportional-drag, frame-reuse, writer-viewport and writer-table-travel (37 passed). Vite build, typecheck, scoped ESLint and diff checks passed. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Apply native Writer ruler snapping to table borders

Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.

## Scope

- In scope: Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.
- Out of scope: unrelated refactors not required for "Apply native Writer ruler snapping to table borders".

## Plan

Check Writer table ruler snapping and gesture modifiers against native SvxRuler, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer and Svx ruler handlers. Run targeted shared and Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T14:14:16.220Z — VERIFY — ok

By: CODER

Note: Verified 4b07de72f with 171 targeted unit and 37 Chrome tests, five isolated travel repeats, Vite build, typecheck, lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T14:14:15.415Z, excerpt_hash=sha256:891c861af39add4d1e37b99a5a62127ba68cdfae79c9896a0894fb8df32f53d7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211358-Z6YZ9R/blueprint/resolved-snapshot.json
- old_digest: 99ad42876e843de774d2b19e6189b2baf65dbbb3fdd4c2e403161224ca7bb4ba
- current_digest: 99ad42876e843de774d2b19e6189b2baf65dbbb3fdd4c2e403161224ca7bb4ba
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211358-Z6YZ9R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211358-Z6YZ9R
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

Compared SvxRuler::MakePositionSticky, DragBorders, DragMargin1/2, GetCurMouseTabColNum and SwCursor::UpDown. Physical ruler units use the measured page scale separately from fitted table geometry. Logical frames without page metrics retain raw device movement. Chrome confirms a 120 px target resolves to 121 px normally, 120 with Alt, 132 with Alt+Shift at 96 dpi. Narrow-screen resizing and history previously pulled the offscreen caret into view. Reveal now follows content or point changes. A repeated ArrowUp test also exposed a pending native selectionchange at the document boundary. Projecting accepted moves immediately passed five repeats and the final batch. Verification used test:shared native-table-ruler (36), targeted test:writer drag, item boundary, selection and frame tests (135), Chrome writer-native-table-column-drag, row-drag, linear-drag, proportional-drag, frame-reuse, writer-viewport and writer-table-travel (37 passed). Vite build, typecheck, scoped ESLint and diff checks passed. Temporary Chrome config removed.

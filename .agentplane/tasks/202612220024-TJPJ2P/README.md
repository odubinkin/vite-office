---
id: "202612220024-TJPJ2P"
title: "Align Writer row press and in-window reveal at vertical boundaries"
result_summary: "Aligned Writer row reveal on press and drag while preserving the viewport on reentry."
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
  updated_at: "2026-12-22T00:24:52.537Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:31:04.450Z"
  updated_by: "CODER"
  note: "Verified aff1794fc with 110 focused tests, 14 Chrome checks, typecheck and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:31:04.944Z"
  updated_by: "EVALUATOR"
  note: "Writer reveals partially clipped row frames when the table cursor changes."
  evaluated_sha: "aff1794fcfaf1c8e165dbcc40fea34414c75eef9"
  blueprint_digest: "3f6c7a72199de632a2c6677f92d09d5973e5c43553ff7d3d03a4e4c7e951ddb2"
  evidence_refs:
    - ".agentplane/tasks/202612220024-TJPJ2P/README.md"
    - ".agentplane/tasks/202612220024-TJPJ2P/quality/20261222-003104944-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220024-TJPJ2P/quality/20261222-003104944-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220024-TJPJ2P/quality/20261222-003104944-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220024-TJPJ2P/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-table-selection-drag.ts"
  findings:
    - "Top, bottom, oversized and drag selection checks pass. Reentry retains the scrolled origin."
commit:
  hash: "aff1794fcfaf1c8e165dbcc40fea34414c75eef9"
  message: "🐛 TJPJ2P code: reveal clipped Writer rows on press and selection changes"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer row selection and vertical clipping on press and in-window travel."
  -
    author: "CODER"
    body: "Verified: Checked clipped rows and reentry with 110 focused tests and 14 Chrome cases, typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-22T00:24:52.897Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer row selection and vertical clipping on press and in-window travel."
  -
    type: "verify"
    at: "2026-12-22T00:31:04.450Z"
    author: "CODER"
    state: "ok"
    note: "Verified aff1794fc with 110 focused tests, 14 Chrome checks, typecheck and lint."
  -
    type: "status"
    at: "2026-12-22T00:32:14.461Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Checked clipped rows and reentry with 110 focused tests and 14 Chrome cases, typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-22T00:32:14.462Z"
doc_updated_by: "CODER"
description: "Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames."
sections:
  Summary: |-
    Align Writer row press and in-window reveal at vertical boundaries

    Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.
  Scope: |-
    - In scope: Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.
    - Out of scope: unrelated refactors not required for "Align Writer row press and in-window reveal at vertical boundaries".
  Plan: "Check Writer row selection and vertical clipping on press and in-window travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursorShell::SelTableRowOrCol, UpdateCursor and SwView::CalcPt. Run targeted Writer row selection and scrolling unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:31:04.450Z — VERIFY — ok

    By: CODER

    Note: Verified aff1794fc with 110 focused tests, 14 Chrome checks, typecheck and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:31:03.809Z, excerpt_hash=sha256:27906aa9adf725f07f001e6f9f504a145bddb3b5ab04a5378b6b5aa917c4a174

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220024-TJPJ2P/blueprint/resolved-snapshot.json
    - old_digest: 3f6c7a72199de632a2c6677f92d09d5973e5c43553ff7d3d03a4e4c7e951ddb2
    - current_digest: 3f6c7a72199de632a2c6677f92d09d5973e5c43553ff7d3d03a4e4c7e951ddb2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220024-TJPJ2P

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220024-TJPJ2P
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
  Findings: "In sw/source/core/crsr/trvltbl.cxx SelTableRowOrCol assigns the point to the first selected box and calls UpdateCursor. crsrsh.cxx uses MakeVisible on that frame. Applied SwView CalcPt vertical margins for the press and changed table cursor box. Reentry after timed scrolling leaves the viewport in place when the first box is unchanged. Before correction the top and bottom press and upward drag missed by 113 px and direct oversized row press by 301 px. After correction all within 3 px measured against the clip at each gesture, accounting for the table toolbar reducing height by 37 px. npm run test:writer -- writer-cursor-reveal.test writer-selection-drag.test native-table-column-drag.test native-table-row-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 110 checks. Vite build and Playwright writer-table-travel.spec filtered to clipped row, clipped column, oversized row, captured row, stationary row, table edges and drag back passed 14 cases. Temporary Chrome configuration removed. Scoped Prettier, ESLint, npm run typecheck and whitespace checks passed."
id_source: "generated"
---
## Summary

Align Writer row press and in-window reveal at vertical boundaries

Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.

## Scope

- In scope: Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.
- Out of scope: unrelated refactors not required for "Align Writer row press and in-window reveal at vertical boundaries".

## Plan

Check Writer row selection and vertical clipping on press and in-window travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursorShell::SelTableRowOrCol, UpdateCursor and SwView::CalcPt. Run targeted Writer row selection and scrolling unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:31:04.450Z — VERIFY — ok

By: CODER

Note: Verified aff1794fc with 110 focused tests, 14 Chrome checks, typecheck and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:31:03.809Z, excerpt_hash=sha256:27906aa9adf725f07f001e6f9f504a145bddb3b5ab04a5378b6b5aa917c4a174

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220024-TJPJ2P/blueprint/resolved-snapshot.json
- old_digest: 3f6c7a72199de632a2c6677f92d09d5973e5c43553ff7d3d03a4e4c7e951ddb2
- current_digest: 3f6c7a72199de632a2c6677f92d09d5973e5c43553ff7d3d03a4e4c7e951ddb2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220024-TJPJ2P

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220024-TJPJ2P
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

In sw/source/core/crsr/trvltbl.cxx SelTableRowOrCol assigns the point to the first selected box and calls UpdateCursor. crsrsh.cxx uses MakeVisible on that frame. Applied SwView CalcPt vertical margins for the press and changed table cursor box. Reentry after timed scrolling leaves the viewport in place when the first box is unchanged. Before correction the top and bottom press and upward drag missed by 113 px and direct oversized row press by 301 px. After correction all within 3 px measured against the clip at each gesture, accounting for the table toolbar reducing height by 37 px. npm run test:writer -- writer-cursor-reveal.test writer-selection-drag.test native-table-column-drag.test native-table-row-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 110 checks. Vite build and Playwright writer-table-travel.spec filtered to clipped row, clipped column, oversized row, captured row, stationary row, table edges and drag back passed 14 cases. Temporary Chrome configuration removed. Scoped Prettier, ESLint, npm run typecheck and whitespace checks passed.

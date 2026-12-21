---
id: "202612212016-TNY41J"
title: "Audit Writer nested cell formatting through connected toolbar commands"
result_summary: "Aligned Writer formatting with selected nested and enclosing table ownership."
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
  updated_at: "2026-12-21T20:16:39.743Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T20:21:18.182Z"
  updated_by: "CODER"
  note: "Verified 2d2653faf with 63 targeted Writer tests, 8 Chrome cases, typecheck, Vite build, lint and diff validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T20:21:18.680Z"
  updated_by: "EVALUATOR"
  note: "Selected table owns the formatting and its undo history."
  evaluated_sha: "2d2653fafbc34df4abf95af41f6a69b07b24d2e2"
  blueprint_digest: "e069fdbb884380c1493d9604a7189b69347aa3d2e0f0998916b19f8c0a7397f7"
  evidence_refs:
    - ".agentplane/tasks/202612212016-TNY41J/README.md"
    - ".agentplane/tasks/202612212016-TNY41J/quality/20261221-202118680-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212016-TNY41J/quality/20261221-202118680-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212016-TNY41J/quality/20261221-202118680-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212016-TNY41J/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/native-select-all.test.tsx"
  findings:
    - "Nested table borders and the enclosing table remain independently editable. The toolbar fills the selected outer cells even with a nested endpoint."
commit:
  hash: "2d2653fafbc34df4abf95af41f6a69b07b24d2e2"
  message: "🐛 TNY41J code: format the selected Writer table across nested cell endpoints"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer nested table cell formatting, command state and undo."
  -
    author: "CODER"
    body: "Verified: Verified selected outer cell fill, nested and enclosing borders and undo with 63 Writer tests and 8 Chrome cases."
events:
  -
    type: "status"
    at: "2026-12-21T20:16:40.107Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer nested table cell formatting, command state and undo."
  -
    type: "verify"
    at: "2026-12-21T20:21:18.182Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2d2653faf with 63 targeted Writer tests, 8 Chrome cases, typecheck, Vite build, lint and diff validation."
  -
    type: "status"
    at: "2026-12-21T20:22:26.139Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified selected outer cell fill, nested and enclosing borders and undo with 63 Writer tests and 8 Chrome cases."
doc_version: 3
doc_updated_at: "2026-12-21T20:22:26.140Z"
doc_updated_by: "CODER"
description: "Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation."
sections:
  Summary: |-
    Audit Writer nested cell formatting through connected toolbar commands

    Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.
  Scope: |-
    - In scope: Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.
    - Out of scope: unrelated refactors not required for "Audit Writer nested cell formatting through connected toolbar commands".
  Plan: "Check Writer nested table cell formatting, command state and undo against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer cell background and border handling in SwDoc and SwFEShell. Run targeted Writer table format unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T20:21:18.182Z — VERIFY — ok

    By: CODER

    Note: Verified 2d2653faf with 63 targeted Writer tests, 8 Chrome cases, typecheck, Vite build, lint and diff validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:21:17.535Z, excerpt_hash=sha256:55330d0273707e62a4daa88fd753294be1e604bd017d7ddafe54c3aa01f0c0f4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212016-TNY41J/blueprint/resolved-snapshot.json
    - old_digest: e069fdbb884380c1493d9604a7189b69347aa3d2e0f0998916b19f8c0a7397f7
    - current_digest: e069fdbb884380c1493d9604a7189b69347aa3d2e0f0998916b19f8c0a7397f7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212016-TNY41J

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212016-TNY41J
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
  Findings: "Native fetab.cxx SetBoxBackground and GetBoxBackground use getShellCursor(false), preserving table selection for lcl_GetBoxSel in ndtbl1.cxx. The former browser command left the first outer cell unpainted when it contained only a nested table. Chrome also kept solid borders on the child after No Borders. Mapped the endpoints to their selected owner for history, row and border formatting, retained ordinary point/mark unions, admitted connected child tables and used the displayed cursor in brush operations. No dialog design or file workflow changes. npm run test:writer with native-select-all, WriterTableBackground, native-cell-alignment-owner, native-table-border-owner, native-box-border-items, native-row-height-owner and native-table-selection-ownership passed 63 tests. Chrome passed 8 focused border and nested cases in writer-table-travel, writer-table-border-changed-items and writer-table-border-common-state, including undo and reverse isolation. Vite build, typecheck, scoped ESLint and diff checks passed. Temporary config removed."
id_source: "generated"
---
## Summary

Audit Writer nested cell formatting through connected toolbar commands

Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.

## Scope

- In scope: Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.
- Out of scope: unrelated refactors not required for "Audit Writer nested cell formatting through connected toolbar commands".

## Plan

Check Writer nested table cell formatting, command state and undo against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer cell background and border handling in SwDoc and SwFEShell. Run targeted Writer table format unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T20:21:18.182Z — VERIFY — ok

By: CODER

Note: Verified 2d2653faf with 63 targeted Writer tests, 8 Chrome cases, typecheck, Vite build, lint and diff validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:21:17.535Z, excerpt_hash=sha256:55330d0273707e62a4daa88fd753294be1e604bd017d7ddafe54c3aa01f0c0f4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212016-TNY41J/blueprint/resolved-snapshot.json
- old_digest: e069fdbb884380c1493d9604a7189b69347aa3d2e0f0998916b19f8c0a7397f7
- current_digest: e069fdbb884380c1493d9604a7189b69347aa3d2e0f0998916b19f8c0a7397f7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212016-TNY41J

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212016-TNY41J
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

Native fetab.cxx SetBoxBackground and GetBoxBackground use getShellCursor(false), preserving table selection for lcl_GetBoxSel in ndtbl1.cxx. The former browser command left the first outer cell unpainted when it contained only a nested table. Chrome also kept solid borders on the child after No Borders. Mapped the endpoints to their selected owner for history, row and border formatting, retained ordinary point/mark unions, admitted connected child tables and used the displayed cursor in brush operations. No dialog design or file workflow changes. npm run test:writer with native-select-all, WriterTableBackground, native-cell-alignment-owner, native-table-border-owner, native-box-border-items, native-row-height-owner and native-table-selection-ownership passed 63 tests. Chrome passed 8 focused border and nested cases in writer-table-travel, writer-table-border-changed-items and writer-table-border-common-state, including undo and reverse isolation. Vite build, typecheck, scoped ESLint and diff checks passed. Temporary config removed.

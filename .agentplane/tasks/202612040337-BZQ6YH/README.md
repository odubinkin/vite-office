---
id: "202612040337-BZQ6YH"
title: "Connect Calc Fill Sheets to native selected-sheet copy and dialog"
result_summary: "connected native Calc Fill Sheets, selected-tab copies, linked formulas and history"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 11
origin:
  system: "manual"
depends_on:
  - "202612040320-Z0ZGPM"
tags:
  - "calc"
  - "clipboard"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:37:30.957Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T03:54:30.726Z"
  updated_by: "CODER"
  note: "134 targeted tests across 18 suites pass. Typecheck, resources, lint, format, JSDoc, dependency boundaries, file size and source provenance pass. Six pinned behaviors are documented in CALC-1022 through CALC-1027."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T03:54:43.560Z"
  updated_by: "EVALUATOR"
  note: "Fill Sheets is connected to the original slot, selected-sheet document operations, modal and history."
  evaluated_sha: "532b17d760326efb57d7f12eee8ce91474cee858"
  blueprint_digest: "e3e66d69f7b51983ee57e18106b56c4d4ec700673a91ddbc613ca05e47f7d161"
  evidence_refs:
    - ".agentplane/tasks/202612040337-BZQ6YH/README.md"
    - ".agentplane/tasks/202612040337-BZQ6YH/quality/20261204-035443560-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040337-BZQ6YH/quality/20261204-035443560-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040337-BZQ6YH/quality/20261204-035443560-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040337-BZQ6YH/blueprint/resolved-snapshot.json"
    - "output/calc-next/fillsheets-final-tests.log"
    - "output/calc-next/fillsheets-provenance.log"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "The same Insert Contents options and restrictions are used for Fill Mode, and formula, note, link, arithmetic and history cases are verified. Pinned quirks are exercised and recorded."
commit:
  hash: "532b17d760326efb57d7f12eee8ce91474cee858"
  message: "✨ BZQ6YH calc: connect native Fill Sheets"
comments:
  -
    author: "CODER"
    body: "Start: connect the original Fill Sheets command, shared fill-mode dialog, actual tab copy and native history."
  -
    author: "CODER"
    body: "Verified: 134 targeted Calc tests pass in 18 suites, including six Fill Sheets acceptance regressions. Static checks and evaluator review pass."
events:
  -
    type: "status"
    at: "2026-12-04T03:38:21.624Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Fill Sheets command, shared fill-mode dialog, actual tab copy and native history."
  -
    type: "verify"
    at: "2026-12-04T03:54:30.726Z"
    author: "CODER"
    state: "ok"
    note: "134 targeted tests across 18 suites pass. Typecheck, resources, lint, format, JSDoc, dependency boundaries, file size and source provenance pass. Six pinned behaviors are documented in CALC-1022 through CALC-1027."
  -
    type: "status"
    at: "2026-12-04T03:55:59.893Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 134 targeted Calc tests pass in 18 suites, including six Fill Sheets acceptance regressions. Static checks and evaluator review pass."
doc_version: 3
doc_updated_at: "2026-12-04T03:55:59.894Z"
doc_updated_by: "CODER"
description: "Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history."
sections:
  Summary: |-
    Connect Calc Fill Sheets to native selected-sheet copy and dialog

    Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history.
  Scope: "Connect native FillTable to the original Fill Sheets mode of ScInsertContentsDlg and its Flags argument. Fill marked tabs from the current sheet using original rectangular and disjoint copy, notes, optional reference links and arithmetic/skip-empty behavior. Add native undo, redo and repeat and preserve selection admission and existing document I/O settings."
  Plan: "Trace pinned FillTable dispatch, ScInsertContentsDlg Fill mode, marked table copy and native undo. Reuse existing mark, note, link and arithmetic owners. Wire clipboard-compatible fill options and the original Sheet menu slot. Add source-backed targeted regressions and document confirmed original edge behavior."
  Verify Steps: "1. Run targeted Fill Sheets UI and model regressions for group selection, dialog restrictions, flags, note and formula copy, links, skip-empty, arithmetic, protected cells and history. 2. Rerun affected clipboard, paste dialog, sheet tab/group and regression suites. 3. Verify resources, typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T03:54:30.726Z — VERIFY — ok

    By: CODER

    Note: 134 targeted tests across 18 suites pass. Typecheck, resources, lint, format, JSDoc, dependency boundaries, file size and source provenance pass. Six pinned behaviors are documented in CALC-1022 through CALC-1027.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:54:15.009Z, excerpt_hash=sha256:e67b61a8e2fc04b45547fcdad45d731548bf6ffd712313c360a4fb94142977aa

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040337-BZQ6YH/blueprint/resolved-snapshot.json
    - old_digest: e3e66d69f7b51983ee57e18106b56c4d4ec700673a91ddbc613ca05e47f7d161
    - current_digest: e3e66d69f7b51983ee57e18106b56c4d4ec700673a91ddbc613ca05e47f7d161
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040337-BZQ6YH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040337-BZQ6YH
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to remove the Fill Sheets command route and its new document/history path. Existing paste and single-sheet fill remain independently testable without migration."
  Findings: |-
    The original Fill Table slot is available when at least two sheet tabs are selected. Sheet > Fill Cells opens Insert Contents in Fill Mode, with the original title, forced No shift, disabled shifts and transpose, and shared retained content and operation choices. Typed Flags use the source slot identifier and codec. Fill uses the active sheet coordinates on every selected destination tab and supports simple rectangles, disjoint marks, scalar values, formulas, formats and notes.

    The workbook owns the original FillTab and FillTabMarked entry points. Their table copies reuse native note and formula owners, store absolute-link formulas and mix against a temporary destination snapshot. History captures destinations and replays the original marked route. Repeat takes the current marks. Attribute and content ownership use native table operations, including batched marked deletion. Splitting the native scalar access and marked deletion definitions also keeps both owner files below the authored size ceiling.

    CALC-1022 documents the missing disjoint snapshot marks. CALC-1023 documents cursor-only Redo. CALC-1024 documents content deletion with Comments. CALC-1025 documents the Skip empty cells mix direction and operation None result. CALC-1026 documents the numerical link branch's listener registration. CALC-1027 documents cursor-only protection admission. All six behaviors have preserving regressions.

    Live recording of change-track actions and desktop drawing, sparkline and caption owners are outside this workbook slice. The affected native note-copy and arithmetic fixtures already have local equivalents. There is no dedicated Fill Table QA fixture in the pinned branch; six source-backed mounted regressions cover the new route. Only affected suites ran.

    - Focused Calc verification: 134 tests in 18 files passed using the pinned Calc Vitest profile and a single worker. The six new Fill Sheets scenarios and related clipboard, worksheet selection, directional fill, resources, scalar access and listener suites are recorded in `output/calc-next/fillsheets-final-tests.log`.
    - Static verification: typecheck, Calc UI resources, ESLint, Prettier, JSDoc, dependency boundaries, authored file size and whitespace checks passed. The scoped runtime, capability and source provenance checks resolved 50 markers in 16 runtime records with zero semantic violations.
    - The pinned graph nodes are recorded in `output/calc-next/fillsheets-upstream-graph.log`.
id_source: "generated"
---
## Summary

Connect Calc Fill Sheets to native selected-sheet copy and dialog

Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history.

## Scope

Connect native FillTable to the original Fill Sheets mode of ScInsertContentsDlg and its Flags argument. Fill marked tabs from the current sheet using original rectangular and disjoint copy, notes, optional reference links and arithmetic/skip-empty behavior. Add native undo, redo and repeat and preserve selection admission and existing document I/O settings.

## Plan

Trace pinned FillTable dispatch, ScInsertContentsDlg Fill mode, marked table copy and native undo. Reuse existing mark, note, link and arithmetic owners. Wire clipboard-compatible fill options and the original Sheet menu slot. Add source-backed targeted regressions and document confirmed original edge behavior.

## Verify Steps

1. Run targeted Fill Sheets UI and model regressions for group selection, dialog restrictions, flags, note and formula copy, links, skip-empty, arithmetic, protected cells and history. 2. Rerun affected clipboard, paste dialog, sheet tab/group and regression suites. 3. Verify resources, typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T03:54:30.726Z — VERIFY — ok

By: CODER

Note: 134 targeted tests across 18 suites pass. Typecheck, resources, lint, format, JSDoc, dependency boundaries, file size and source provenance pass. Six pinned behaviors are documented in CALC-1022 through CALC-1027.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:54:15.009Z, excerpt_hash=sha256:e67b61a8e2fc04b45547fcdad45d731548bf6ffd712313c360a4fb94142977aa

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040337-BZQ6YH/blueprint/resolved-snapshot.json
- old_digest: e3e66d69f7b51983ee57e18106b56c4d4ec700673a91ddbc613ca05e47f7d161
- current_digest: e3e66d69f7b51983ee57e18106b56c4d4ec700673a91ddbc613ca05e47f7d161
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040337-BZQ6YH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040337-BZQ6YH
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to remove the Fill Sheets command route and its new document/history path. Existing paste and single-sheet fill remain independently testable without migration.

## Findings

The original Fill Table slot is available when at least two sheet tabs are selected. Sheet > Fill Cells opens Insert Contents in Fill Mode, with the original title, forced No shift, disabled shifts and transpose, and shared retained content and operation choices. Typed Flags use the source slot identifier and codec. Fill uses the active sheet coordinates on every selected destination tab and supports simple rectangles, disjoint marks, scalar values, formulas, formats and notes.

The workbook owns the original FillTab and FillTabMarked entry points. Their table copies reuse native note and formula owners, store absolute-link formulas and mix against a temporary destination snapshot. History captures destinations and replays the original marked route. Repeat takes the current marks. Attribute and content ownership use native table operations, including batched marked deletion. Splitting the native scalar access and marked deletion definitions also keeps both owner files below the authored size ceiling.

CALC-1022 documents the missing disjoint snapshot marks. CALC-1023 documents cursor-only Redo. CALC-1024 documents content deletion with Comments. CALC-1025 documents the Skip empty cells mix direction and operation None result. CALC-1026 documents the numerical link branch's listener registration. CALC-1027 documents cursor-only protection admission. All six behaviors have preserving regressions.

Live recording of change-track actions and desktop drawing, sparkline and caption owners are outside this workbook slice. The affected native note-copy and arithmetic fixtures already have local equivalents. There is no dedicated Fill Table QA fixture in the pinned branch; six source-backed mounted regressions cover the new route. Only affected suites ran.

- Focused Calc verification: 134 tests in 18 files passed using the pinned Calc Vitest profile and a single worker. The six new Fill Sheets scenarios and related clipboard, worksheet selection, directional fill, resources, scalar access and listener suites are recorded in `output/calc-next/fillsheets-final-tests.log`.
- Static verification: typecheck, Calc UI resources, ESLint, Prettier, JSDoc, dependency boundaries, authored file size and whitespace checks passed. The scoped runtime, capability and source provenance checks resolved 50 markers in 16 runtime records with zero semantic violations.
- The pinned graph nodes are recorded in `output/calc-next/fillsheets-upstream-graph.log`.

---
id: "202611290443-Q75FV9"
title: "Connect Calc validation input help and selection lists"
result_summary: "Connected native validation help and list selection in the Calc grid, including the context command, accelerator and undo."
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
  updated_at: "2026-11-29T04:43:58.737Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T04:57:44.054Z"
  updated_by: "CODER"
  note: "26 one-worker tests passed in eight affected modules and five tests passed in the final two-module grid check. Office typecheck, scoped ESLint, Prettier and JSDoc, Calc inventory, provenance, boundaries, file size and routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T04:57:45.222Z"
  updated_by: "EVALUATOR"
  note: "Persisted validation rules drive the approved active-cell help and selection behavior."
  evaluated_sha: "40c2d578f7d4530a887d7362dddf1d3cefc6c141"
  blueprint_digest: "1bf196ad49df19a0c1022e496c8528e5f27b08e3ad03771fa14f52839e1dcab1"
  evidence_refs:
    - ".agentplane/tasks/202611290443-Q75FV9/README.md"
    - ".agentplane/tasks/202611290443-Q75FV9/quality/20261129-045745222-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290443-Q75FV9/quality/20261129-045745222-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290443-Q75FV9/quality/20261129-045745222-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290443-Q75FV9/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-validation.test.tsx"
    - "apps/office/src/sc/source/core/data/validation-selection.test.ts"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "The upstream validation list, matrix mode, grid help and input owners are mapped to tested implementation and evidence."
    - "The popup handles button, context command, and accelerator entry. Typed order, blank handling, and Undo pass targeted verification."
commit:
  hash: "40c2d578f7d4530a887d7362dddf1d3cefc6c141"
  message: "🧩 Q75FV9 code: expose Calc validation input help and lists"
comments:
  -
    author: "CODER"
    body: "Start: connect persisted Calc validation rules to the native active-cell help and selection list."
  -
    author: "CODER"
    body: "Verified: 26 affected tests, five final grid checks, source ownership and all declared static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T04:43:59.098Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect persisted Calc validation rules to the native active-cell help and selection list."
  -
    type: "verify"
    at: "2026-11-29T04:57:44.054Z"
    author: "CODER"
    state: "ok"
    note: "26 one-worker tests passed in eight affected modules and five tests passed in the final two-module grid check. Office typecheck, scoped ESLint, Prettier and JSDoc, Calc inventory, provenance, boundaries, file size and routing passed."
  -
    type: "status"
    at: "2026-11-29T04:58:47.863Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 26 affected tests, five final grid checks, source ownership and all declared static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T04:58:47.863Z"
doc_updated_by: "CODER"
description: "Present existing ODS and document validation rules at the active grid cell through the native input-help and list-selection workflow. Resolve list sources through the Calc formula and formatting owners and enter the selected value through Calc cell input."
sections:
  Summary: |-
    Connect Calc validation input help and selection lists

    Present existing ODS and document validation rules at the active grid cell through the native input-help and list-selection workflow. Resolve list sources through the Calc formula and formatting owners and enter the selected value through Calc cell input.
  Scope: |-
    - In scope: Present existing ODS and document validation rules at the active grid cell through the native input-help and list-selection workflow. Resolve list sources through the Calc formula and formatting owners and enter the selected value through Calc cell input.
    - Out of scope: unrelated refactors not required for "Connect Calc validation input help and selection lists".
  Plan: "Trace pinned ScTabView::TestHintWindow, ScValidationData::FillSelectionList and ScGridWindow::LaunchDataSelectMenu. Connect active-cell prompt and dropdown, list ownership and formula evaluation, native selection entry, affected tests and provenance. Full validity rule authoring and arbitrary input error prompts remain separate user workflows."
  Verify Steps: |-
    Trace the pinned help window, validation list and selection input paths.
    Run only affected Calc validation, ODS and grid tests with one worker. Cover literal and referenced list entries, blank and order behavior, help visibility and selected value history.
    Check Office types, scope lint, format and JSDoc, file size, module boundaries, ownership records and Calc inventory, and AgentPlane routing.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T04:57:44.054Z — VERIFY — ok

    By: CODER

    Note: 26 one-worker tests passed in eight affected modules and five tests passed in the final two-module grid check. Office typecheck, scoped ESLint, Prettier and JSDoc, Calc inventory, provenance, boundaries, file size and routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T04:57:30.386Z, excerpt_hash=sha256:898258c15c0aaaadabb617d960b7c59fe21437ba221d01c2b7aa546a21ae13a6

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290443-Q75FV9/blueprint/resolved-snapshot.json
    - old_digest: 1bf196ad49df19a0c1022e496c8528e5f27b08e3ad03771fa14f52839e1dcab1
    - current_digest: 1bf196ad49df19a0c1022e496c8528e5f27b08e3ad03771fa14f52839e1dcab1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290443-Q75FV9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290443-Q75FV9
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
    - **Command:** Office Vitest via the pinned-vendor configuration with `--maxWorkers=1`. Selected modules: Calc validation UI and list core, ODS data validation and matrix formulas, range matrices, Calc Options and presentation, shared key mapping, and the final pane regression check. **Result:** pass. **Evidence:** 26 tests in the eight-module pass followed by a focused browser grid rerun. **Scope:** literal and referenced values, numeric order, duplicate elimination, native omission of literal blanks, referenced blank selection, toolbar-independent opening, validation help, cursor exit, Undo, and existing pane geometry.
    - **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, `npm run check:dependencies`, `npm run check:file-size`, Calc inventory and scoped provenance, and `node .agentplane/policy/check-routing.mjs`. **Result:** pass. **Scope:** affected implementation and registered upstream references.
    - **Source finding:** CALC-899 records that a literal list always skips blank tokens, while a referenced list can offer one blank if the settings permit it.
    - **Boundary:** This task connects existing rules to the worksheet. Rule authoring, confirmation of arbitrary input, and column/autofilter or DataPilot selection remain separate source paths.
id_source: "generated"
---
## Summary

Connect Calc validation input help and selection lists

Present existing ODS and document validation rules at the active grid cell through the native input-help and list-selection workflow. Resolve list sources through the Calc formula and formatting owners and enter the selected value through Calc cell input.

## Scope

- In scope: Present existing ODS and document validation rules at the active grid cell through the native input-help and list-selection workflow. Resolve list sources through the Calc formula and formatting owners and enter the selected value through Calc cell input.
- Out of scope: unrelated refactors not required for "Connect Calc validation input help and selection lists".

## Plan

Trace pinned ScTabView::TestHintWindow, ScValidationData::FillSelectionList and ScGridWindow::LaunchDataSelectMenu. Connect active-cell prompt and dropdown, list ownership and formula evaluation, native selection entry, affected tests and provenance. Full validity rule authoring and arbitrary input error prompts remain separate user workflows.

## Verify Steps

Trace the pinned help window, validation list and selection input paths.
Run only affected Calc validation, ODS and grid tests with one worker. Cover literal and referenced list entries, blank and order behavior, help visibility and selected value history.
Check Office types, scope lint, format and JSDoc, file size, module boundaries, ownership records and Calc inventory, and AgentPlane routing.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T04:57:44.054Z — VERIFY — ok

By: CODER

Note: 26 one-worker tests passed in eight affected modules and five tests passed in the final two-module grid check. Office typecheck, scoped ESLint, Prettier and JSDoc, Calc inventory, provenance, boundaries, file size and routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T04:57:30.386Z, excerpt_hash=sha256:898258c15c0aaaadabb617d960b7c59fe21437ba221d01c2b7aa546a21ae13a6

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290443-Q75FV9/blueprint/resolved-snapshot.json
- old_digest: 1bf196ad49df19a0c1022e496c8528e5f27b08e3ad03771fa14f52839e1dcab1
- current_digest: 1bf196ad49df19a0c1022e496c8528e5f27b08e3ad03771fa14f52839e1dcab1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290443-Q75FV9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290443-Q75FV9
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

- **Command:** Office Vitest via the pinned-vendor configuration with `--maxWorkers=1`. Selected modules: Calc validation UI and list core, ODS data validation and matrix formulas, range matrices, Calc Options and presentation, shared key mapping, and the final pane regression check. **Result:** pass. **Evidence:** 26 tests in the eight-module pass followed by a focused browser grid rerun. **Scope:** literal and referenced values, numeric order, duplicate elimination, native omission of literal blanks, referenced blank selection, toolbar-independent opening, validation help, cursor exit, Undo, and existing pane geometry.
- **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, `npm run check:dependencies`, `npm run check:file-size`, Calc inventory and scoped provenance, and `node .agentplane/policy/check-routing.mjs`. **Result:** pass. **Scope:** affected implementation and registered upstream references.
- **Source finding:** CALC-899 records that a literal list always skips blank tokens, while a referenced list can offer one blank if the settings permit it.
- **Boundary:** This task connects existing rules to the worksheet. Rule authoring, confirmation of arbitrary input, and column/autofilter or DataPilot selection remain separate source paths.

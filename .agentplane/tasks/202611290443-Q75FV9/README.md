---
id: "202611290443-Q75FV9"
title: "Connect Calc validation input help and selection lists"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect persisted Calc validation rules to the native active-cell help and selection list."
events:
  -
    type: "status"
    at: "2026-11-29T04:43:59.098Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect persisted Calc validation rules to the native active-cell help and selection list."
doc_version: 3
doc_updated_at: "2026-11-29T04:57:30.386Z"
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- **Command:** Office Vitest via the pinned-vendor configuration with `--maxWorkers=1`. Selected modules: Calc validation UI and list core, ODS data validation and matrix formulas, range matrices, Calc Options and presentation, shared key mapping, and the final pane regression check. **Result:** pass. **Evidence:** 26 tests in the eight-module pass followed by a focused browser grid rerun. **Scope:** literal and referenced values, numeric order, duplicate elimination, native omission of literal blanks, referenced blank selection, toolbar-independent opening, validation help, cursor exit, Undo, and existing pane geometry.
- **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, `npm run check:dependencies`, `npm run check:file-size`, Calc inventory and scoped provenance, and `node .agentplane/policy/check-routing.mjs`. **Result:** pass. **Scope:** affected implementation and registered upstream references.
- **Source finding:** CALC-899 records that a literal list always skips blank tokens, while a referenced list can offer one blank if the settings permit it.
- **Boundary:** This task connects existing rules to the worksheet. Rule authoring, confirmation of arbitrary input, and column/autofilter or DataPilot selection remain separate source paths.

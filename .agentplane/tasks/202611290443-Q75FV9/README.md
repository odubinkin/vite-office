---
id: "202611290443-Q75FV9"
title: "Connect Calc validation input help and selection lists"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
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
doc_updated_at: "2026-11-29T04:43:59.098Z"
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
  Findings: ""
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

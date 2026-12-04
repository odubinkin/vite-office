---
id: "202612040617-QHBVCR"
title: "Connect Calc Subtotals dialog and native grouped worksheet results"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "subtotals"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T06:18:11.879Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T06:18:23.054Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T06:18:23.054Z"
doc_updated_by: "CODER"
description: "Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core."
sections:
  Summary: |-
    Connect Calc Subtotals dialog and native grouped worksheet results

    Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.
  Scope: |-
    - In scope: Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.
    - Out of scope: unrelated refactors not required for "Connect Calc Subtotals dialog and native grouped worksheet results".
  Plan: "Connect the original Data Subtotals slot and three grouping pages plus Options. Reuse the native ScSubTotalParam descriptor, column selection, row and outline owners and original DB sort rather than a separate worksheet data representation. Port subgroup changes, aggregate and grand total formula rows, summary direction, filtering, breaks, removal, replacement and reusable native history for represented normal sheets. Route sorting over an active subtotal range through the original regeneration path. Confirm the original destructive-row warning when a subtotal row contains outside-range data. Verify with the pinned LibreOffice workbook scenarios and focused Calc suites."
  Verify Steps: "Replay the pinned calculations, formats, grouping and removal cases from subtotals.py and tdf107267_subtotal_calculation.py, tdf118638_subtotal_options.py and represented fixtures. Verify dialog defaults, option changes, nested groups, summary below and above, locale/function labels, page breaks, filtering, original sort regeneration and Cancel. Check original formula values, labels, formats, range descriptors, reference shifts and Undo/Redo. Run only the affected Calc subtotal, sort, ODS descriptor and structural row suites, then TypeScript, scoped ESLint, format and JSDoc, resources, module boundaries, file size, provenance and whitespace."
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

Connect Calc Subtotals dialog and native grouped worksheet results

Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.

## Scope

- In scope: Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.
- Out of scope: unrelated refactors not required for "Connect Calc Subtotals dialog and native grouped worksheet results".

## Plan

Connect the original Data Subtotals slot and three grouping pages plus Options. Reuse the native ScSubTotalParam descriptor, column selection, row and outline owners and original DB sort rather than a separate worksheet data representation. Port subgroup changes, aggregate and grand total formula rows, summary direction, filtering, breaks, removal, replacement and reusable native history for represented normal sheets. Route sorting over an active subtotal range through the original regeneration path. Confirm the original destructive-row warning when a subtotal row contains outside-range data. Verify with the pinned LibreOffice workbook scenarios and focused Calc suites.

## Verify Steps

Replay the pinned calculations, formats, grouping and removal cases from subtotals.py and tdf107267_subtotal_calculation.py, tdf118638_subtotal_options.py and represented fixtures. Verify dialog defaults, option changes, nested groups, summary below and above, locale/function labels, page breaks, filtering, original sort regeneration and Cancel. Check original formula values, labels, formats, range descriptors, reference shifts and Undo/Redo. Run only the affected Calc subtotal, sort, ODS descriptor and structural row suites, then TypeScript, scoped ESLint, format and JSDoc, resources, module boundaries, file size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

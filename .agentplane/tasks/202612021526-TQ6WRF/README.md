---
id: "202612021526-TQ6WRF"
title: "Connect the native Calc Character and Font Effects dialogs to active cell editing"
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
  updated_at: "2026-12-02T15:26:49.650Z"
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
    body: "Start: implement the source character dialog and bind the Calc edit shell selection."
events:
  -
    type: "status"
    at: "2026-12-02T15:26:56.129Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: implement the source character dialog and bind the Calc edit shell selection."
doc_version: 3
doc_updated_at: "2026-12-02T15:26:56.129Z"
doc_updated_by: "CODER"
description: "Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint."
sections:
  Summary: |-
    Connect the native Calc Character and Font Effects dialogs to active cell editing

    Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.
  Scope: |-
    - In scope: Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.
    - Out of scope: unrelated refactors not required for "Connect the native Calc Character and Font Effects dialogs to active cell editing".
  Plan: "Wire the native Character and Font Effects slots to their edit and worksheet owners. Generate the existing native cell edit popup resource and use the shared menu. Share the Calc Font and Font Effects tab presenters with an EditEngine item-set dialog, implement Position over native pooled attributes, apply changed items only to the live selection and project supported changes in browser text. Preserve cancellation, existing Format Cells, and edit generation admission."
  Verify Steps: "Run focused Calc cell character dialog, context menu, Format Cells, rich editor and ODS cases and affected shared native character cases. Verify menu and popup placement, panel order, native font height/kerning metrics, mixed values, changed-items only and page reset, formatting and native ODS reopen, cancel and stale requests, worksheet Font Effects page routing, and browser selection focus. Run scoped lint, format, JSDoc and provenance, Office typecheck, Calc resources, module boundaries, inventory, file size and policy routing. No full suite."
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

Connect the native Calc Character and Font Effects dialogs to active cell editing

Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.

## Scope

- In scope: Expose the original menu and cell-edit context actions, native three-page Character dialog, scoped EditEngine item-set exchange with stale input protection and selected range preservation, plus the worksheet Font Effects entry into Format Cells. Reuse the existing Calc native font and effects pages and retain edited character positioning items in the underlying model and browser paint.
- Out of scope: unrelated refactors not required for "Connect the native Calc Character and Font Effects dialogs to active cell editing".

## Plan

Wire the native Character and Font Effects slots to their edit and worksheet owners. Generate the existing native cell edit popup resource and use the shared menu. Share the Calc Font and Font Effects tab presenters with an EditEngine item-set dialog, implement Position over native pooled attributes, apply changed items only to the live selection and project supported changes in browser text. Preserve cancellation, existing Format Cells, and edit generation admission.

## Verify Steps

Run focused Calc cell character dialog, context menu, Format Cells, rich editor and ODS cases and affected shared native character cases. Verify menu and popup placement, panel order, native font height/kerning metrics, mixed values, changed-items only and page reset, formatting and native ODS reopen, cancel and stale requests, worksheet Font Effects page routing, and browser selection focus. Run scoped lint, format, JSDoc and provenance, Office typecheck, Calc resources, module boundaries, inventory, file size and policy routing. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

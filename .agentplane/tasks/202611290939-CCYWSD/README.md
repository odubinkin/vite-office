---
id: "202611290939-CCYWSD"
title: "Connect Calc data bar and icon set commands and settings"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "conditional-format"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:39:26.226Z"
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
    at: "2026-11-29T09:39:33.729Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T09:39:33.729Z"
doc_updated_by: "CODER"
description: "Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests."
sections:
  Summary: |-
    Connect Calc data bar and icon set commands and settings

    Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests.
  Scope: "Calc native Data Bar and Icon Set conditional-format dialog slots, native threshold page behavior, and the data bar subsidiary Options dialog with length, axis, positive and negative colors, fill style and value display. Reuse existing model, persistence and history. Include affected UI/core tests, registry and pinned source observations if found."
  Plan: "Use pinned cell shell routing and conditional-format entries. Port data bar options using native thresholds and appearance values. Expose editor from original native slots and preserve existing document history and persistence. Port affected upstream scenarios."
  Verify Steps: "Port original tdf105351 data bar options and iconSet UI workflows through real UNO dispatch. Verify settings acceptance and cancel, live model, Undo/Redo and original ODS roundtrip. Run affected conditional-format and ODS tests with one worker plus Office typecheck, scoped ESLint, Prettier, JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance."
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

Connect Calc data bar and icon set commands and settings

Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests.

## Scope

Calc native Data Bar and Icon Set conditional-format dialog slots, native threshold page behavior, and the data bar subsidiary Options dialog with length, axis, positive and negative colors, fill style and value display. Reuse existing model, persistence and history. Include affected UI/core tests, registry and pinned source observations if found.

## Plan

Use pinned cell shell routing and conditional-format entries. Port data bar options using native thresholds and appearance values. Expose editor from original native slots and preserve existing document history and persistence. Port affected upstream scenarios.

## Verify Steps

Port original tdf105351 data bar options and iconSet UI workflows through real UNO dispatch. Verify settings acceptance and cancel, live model, Undo/Redo and original ODS roundtrip. Run affected conditional-format and ODS tests with one worker plus Office typecheck, scoped ESLint, Prettier, JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

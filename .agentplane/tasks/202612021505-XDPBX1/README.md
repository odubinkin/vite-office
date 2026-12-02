---
id: "202612021505-XDPBX1"
title: "Route Calc character shadow, contour and direct format reset through cell editing"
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
  updated_at: "2026-12-02T15:05:35.087Z"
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
    body: "Start: connect shadow, contour and reset to the native active cell edit selection."
events:
  -
    type: "status"
    at: "2026-12-02T15:05:42.237Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect shadow, contour and reset to the native active cell edit selection."
doc_version: 3
doc_updated_at: "2026-12-02T15:05:42.237Z"
doc_updated_by: "CODER"
description: "Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet."
sections:
  Summary: |-
    Route Calc character shadow, contour and direct format reset through cell editing

    Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.
  Scope: |-
    - In scope: Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.
    - Out of scope: unrelated refactors not required for "Route Calc character shadow, contour and direct format reset through cell editing".
  Plan: "Follow the native EditShell shadow and contour toggles and Reset Attributes route, port missing selection removal in the native EditDoc and engine, preserve cell defaults and content features, and paint original edit runs in the cell editor and worksheet through VCL browser effects. Validate the existing commands, key binding and affected native model."
  Verify Steps: "Run focused Calc clear-format, character-effects, grid/editor and rich text tests and shared native EditEngine and VCL tests. Confirm mixed and inherited state, active selection and caret, Ctrl+M, native fields, multiline selection, Cancel and commit, and previous worksheet behavior. Verify Office typecheck, scoped lint, format, JSDoc and source provenance, Calc resources, module boundaries, file size and policy routing. Do not run full suites."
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

Route Calc character shadow, contour and direct format reset through cell editing

Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.

## Scope

- In scope: Use the original edit-shell attribute state and selection behavior for the existing Shadow, Outline Font Effect and Reset Attributes actions. Preserve worksheet command behavior, cell defaults and features, and paint native character runs in the active editor and worksheet.
- Out of scope: unrelated refactors not required for "Route Calc character shadow, contour and direct format reset through cell editing".

## Plan

Follow the native EditShell shadow and contour toggles and Reset Attributes route, port missing selection removal in the native EditDoc and engine, preserve cell defaults and content features, and paint original edit runs in the cell editor and worksheet through VCL browser effects. Validate the existing commands, key binding and affected native model.

## Verify Steps

Run focused Calc clear-format, character-effects, grid/editor and rich text tests and shared native EditEngine and VCL tests. Confirm mixed and inherited state, active selection and caret, Ctrl+M, native fields, multiline selection, Cancel and commit, and previous worksheet behavior. Verify Office typecheck, scoped lint, format, JSDoc and source provenance, Calc resources, module boundaries, file size and policy routing. Do not run full suites.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

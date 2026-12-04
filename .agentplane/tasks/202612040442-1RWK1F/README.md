---
id: "202612040442-1RWK1F"
title: "Connect Calc consolidation dialog and native range operation"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "consolidation"
  - "data"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T04:43:06.385Z"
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
    body: "Start: connect the pinned Consolidate reference dialog and operation to existing document state."
events:
  -
    type: "status"
    at: "2026-12-04T04:43:07.115Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the pinned Consolidate reference dialog and operation to existing document state."
doc_version: 3
doc_updated_at: "2026-12-04T04:43:07.115Z"
doc_updated_by: "CODER"
description: "Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only."
sections:
  Summary: |-
    Connect Calc consolidation dialog and native range operation

    Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
  Scope: |-
    - In scope: Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
    - Out of scope: unrelated refactors not required for "Connect Calc consolidation dialog and native range operation".
  Plan: "Port the original ScConsolidateDlg reference workflow and typed consolidation item using the current Calc reference controller and ScConsolidateParam document state. Implement ScConsData and the ScDocShell consolidation transaction, using native subtotal, range, formula, outline, protection and undo owners. Cover positional and header matching, existing saved data, linked source formulas, history and source regression scenarios. Run only related Calc tests and scoped deterministic checks."
  Verify Steps: "Port pinned Calc consolidation UI tests for source and destination range selection, previewed options, execution, reopening and Undo. Verify positional and labeled summaries, dynamic linked values and row outlines, validation and existing ODS settings. Run targeted consolidation, ODS what-if, subtotal, reference dialog, document outline and undo suites. Check typecheck, scoped lint, format, JSDoc, Calc resources and registry provenance, dependencies, file size and whitespace."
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

Connect Calc consolidation dialog and native range operation

Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.

## Scope

- In scope: Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
- Out of scope: unrelated refactors not required for "Connect Calc consolidation dialog and native range operation".

## Plan

Port the original ScConsolidateDlg reference workflow and typed consolidation item using the current Calc reference controller and ScConsolidateParam document state. Implement ScConsData and the ScDocShell consolidation transaction, using native subtotal, range, formula, outline, protection and undo owners. Cover positional and header matching, existing saved data, linked source formulas, history and source regression scenarios. Run only related Calc tests and scoped deterministic checks.

## Verify Steps

Port pinned Calc consolidation UI tests for source and destination range selection, previewed options, execution, reopening and Undo. Verify positional and labeled summaries, dynamic linked values and row outlines, validation and existing ODS settings. Run targeted consolidation, ODS what-if, subtotal, reference dialog, document outline and undo suites. Check typecheck, scoped lint, format, JSDoc, Calc resources and registry provenance, dependencies, file size and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

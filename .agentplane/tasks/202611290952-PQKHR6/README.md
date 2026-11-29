---
id: "202611290952-PQKHR6"
title: "Connect Calc conditional-format overlap routing and typed presets"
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
  - "conditional-format"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:52:49.623Z"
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
    at: "2026-11-29T09:52:59.530Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T09:52:59.530Z"
doc_updated_by: "CODER"
description: "Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables."
sections:
  Summary: |-
    Connect Calc conditional-format overlap routing and typed presets

    Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables.
  Scope: "Conditional-format selection and overlap routing, original Yes/No question, parameterized Color Scale, Data Bar and Icon Set UNO dispatch with native themes, integration into current sheet dialogs and document history, focused tests and parity registry. Record any newly found source quirks."
  Plan: "Port ScCellShell selection and preset tables, use the live conditional-format descriptor and document replacement history, wire the native question and manager, and adapt upstream tests. Preserve the existing direct menu resource."
  Verify Steps: "Verify exact matching range, overlapping single and multiple existing formats, No accepting a new overlapping range, dismissal, tdf164722 after Undo, and signed native preset arguments and rule data. Run affected conditional-format, workbench, ODS and core tests with one worker, Office typecheck, scoped ESLint Prettier and JSDoc, dependency and file size checks, policy routing and Calc inventory and provenance."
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

Connect Calc conditional-format overlap routing and typed presets

Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables.

## Scope

Conditional-format selection and overlap routing, original Yes/No question, parameterized Color Scale, Data Bar and Icon Set UNO dispatch with native themes, integration into current sheet dialogs and document history, focused tests and parity registry. Record any newly found source quirks.

## Plan

Port ScCellShell selection and preset tables, use the live conditional-format descriptor and document replacement history, wire the native question and manager, and adapt upstream tests. Preserve the existing direct menu resource.

## Verify Steps

Verify exact matching range, overlapping single and multiple existing formats, No accepting a new overlapping range, dismissal, tdf164722 after Undo, and signed native preset arguments and rule data. Run affected conditional-format, workbench, ODS and core tests with one worker, Office typecheck, scoped ESLint Prettier and JSDoc, dependency and file size checks, policy routing and Calc inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

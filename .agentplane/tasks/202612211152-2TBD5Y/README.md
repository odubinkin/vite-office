---
id: "202612211152-2TBD5Y"
title: "Align Calc selection and aggregate status controls with upstream"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T11:53:04.239Z"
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
    body: "Start: inspect Calc selection and summary interactions."
events:
  -
    type: "status"
    at: "2026-12-21T11:53:04.626Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc selection and summary interactions."
doc_version: 3
doc_updated_at: "2026-12-21T11:53:04.626Z"
doc_updated_by: "CODER"
description: "Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows."
sections:
  Summary: |-
    Align Calc selection and aggregate status controls with upstream

    Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.
  Scope: |-
    - In scope: Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Calc selection and aggregate status controls with upstream".
  Plan: "Check selection mode and summary status controls against native Calc and SVX, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc and SVX status controls. Run targeted Calc status unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Calc selection and aggregate status controls with upstream

Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.

## Scope

- In scope: Audit and correct existing Calc status bar selection mode and aggregate interactions against vendored LibreOffice. Exclude dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Calc selection and aggregate status controls with upstream".

## Plan

Check selection mode and summary status controls against native Calc and SVX, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc and SVX status controls. Run targeted Calc status unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

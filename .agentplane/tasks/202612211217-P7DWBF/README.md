---
id: "202612211217-P7DWBF"
title: "Align remaining Writer and Calc standard toolbar imagery and dropdown affordances"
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
  updated_at: "2026-12-21T12:17:15.454Z"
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
    body: "Start: inspect standard toolbar command images and dropdown interaction."
events:
  -
    type: "status"
    at: "2026-12-21T12:17:15.848Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect standard toolbar command images and dropdown interaction."
doc_version: 3
doc_updated_at: "2026-12-21T12:17:15.848Z"
doc_updated_by: "CODER"
description: "Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows."
sections:
  Summary: |-
    Align remaining Writer and Calc standard toolbar imagery and dropdown affordances

    Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.
  Scope: |-
    - In scope: Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Align remaining Writer and Calc standard toolbar imagery and dropdown affordances".
  Plan: "Check existing standard toolbar command images and popup gestures against native resources in Writer and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Colibre command and dropdown resources. Run targeted toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align remaining Writer and Calc standard toolbar imagery and dropdown affordances

Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.

## Scope

- In scope: Audit connected standard toolbars against vendored LibreOffice command resources and interactions. Fix existing controls without expanding command scope or changing dialog and file workflows.
- Out of scope: unrelated refactors not required for "Align remaining Writer and Calc standard toolbar imagery and dropdown affordances".

## Plan

Check existing standard toolbar command images and popup gestures against native resources in Writer and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Colibre command and dropdown resources. Run targeted toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

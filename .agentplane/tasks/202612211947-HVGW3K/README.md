---
id: "202612211947-HVGW3K"
title: "Audit Calc clipboard selection and cursor feedback"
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
  updated_at: "2026-12-21T19:47:05.541Z"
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
    body: "Start: inspect Calc clipboard selection and feedback during copy, paste and Escape."
events:
  -
    type: "status"
    at: "2026-12-21T19:47:05.901Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc clipboard selection and feedback during copy, paste and Escape."
doc_version: 3
doc_updated_at: "2026-12-21T19:47:05.901Z"
doc_updated_by: "CODER"
description: "Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks."
sections:
  Summary: |-
    Audit Calc clipboard selection and cursor feedback

    Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.
  Scope: |-
    - In scope: Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.
    - Out of scope: unrelated refactors not required for "Audit Calc clipboard selection and cursor feedback".
  Plan: "Check Calc clipboard selection and feedback during copy, paste and Escape against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc clipboard overlays, selection and keyboard handling. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc clipboard selection and cursor feedback

Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.

## Scope

- In scope: Compare connected Calc copy, cut and paste selection, focus, Escape and clipboard overlays against upstream and fix discrepancies with targeted checks.
- Out of scope: unrelated refactors not required for "Audit Calc clipboard selection and cursor feedback".

## Plan

Check Calc clipboard selection and feedback during copy, paste and Escape against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc clipboard overlays, selection and keyboard handling. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

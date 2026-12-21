---
id: "202612212301-GF3EYW"
title: "Audit connected font toolbar selection and keyboard handling"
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
  updated_at: "2026-12-21T23:01:09.905Z"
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
    body: "Start: inspect Writer and Calc font toolbar selection, input and focus."
events:
  -
    type: "status"
    at: "2026-12-21T23:01:10.262Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc font toolbar selection, input and focus."
doc_version: 3
doc_updated_at: "2026-12-21T23:01:10.262Z"
doc_updated_by: "CODER"
description: "Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage."
sections:
  Summary: |-
    Audit connected font toolbar selection and keyboard handling

    Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.
  Scope: |-
    - In scope: Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.
    - Out of scope: unrelated refactors not required for "Audit connected font toolbar selection and keyboard handling".
  Plan: "Check Writer and Calc font toolbar selection, input and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native font toolbar handlers and connected controls. Run targeted font toolbar and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit connected font toolbar selection and keyboard handling

Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.

## Scope

- In scope: Compare Writer and Calc font family and size controls against native toolbar handlers. Repair confirmed input, selection and focus mismatches without expanding command coverage.
- Out of scope: unrelated refactors not required for "Audit connected font toolbar selection and keyboard handling".

## Plan

Check Writer and Calc font toolbar selection, input and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native font toolbar handlers and connected controls. Run targeted font toolbar and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

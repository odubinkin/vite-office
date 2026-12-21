---
id: "202612211909-KY3VGA"
title: "Audit Writer and Calc toolbox popup focus return"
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
  updated_at: "2026-12-21T19:09:20.992Z"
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
    body: "Start: inspect Writer and Calc popup control activation and editor focus restoration."
events:
  -
    type: "status"
    at: "2026-12-21T19:09:21.355Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc popup control activation and editor focus restoration."
doc_version: 3
doc_updated_at: "2026-12-21T19:09:21.355Z"
doc_updated_by: "CODER"
description: "Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel."
sections:
  Summary: |-
    Audit Writer and Calc toolbox popup focus return

    Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.
  Scope: |-
    - In scope: Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbox popup focus return".
  Plan: "Check Writer and Calc popup control activation and editor focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL floating window focus, ToolBox and SVX palette dispatch. Run targeted SVX popup and Writer and Calc keyboard and pointer checks in Chrome. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer and Calc toolbox popup focus return

Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.

## Scope

- In scope: Compare focus restoration for existing color, currency and border popup controls after pointer or keyboard activation, selection and dismissal. Preserve editor selections and toolbar keyboard travel.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbox popup focus return".

## Plan

Check Writer and Calc popup control activation and editor focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL floating window focus, ToolBox and SVX palette dispatch. Run targeted SVX popup and Writer and Calc keyboard and pointer checks in Chrome. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

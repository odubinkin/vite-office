---
id: "202612220032-TW89T3"
title: "Audit Calc keyboard travel inside marked ranges"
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
  updated_at: "2026-12-22T00:32:36.992Z"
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
    body: "Start: inspect Calc Tab Enter and arrow movement inside selected merged and hidden ranges."
events:
  -
    type: "status"
    at: "2026-12-22T00:32:37.353Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Tab Enter and arrow movement inside selected merged and hidden ranges."
doc_version: 3
doc_updated_at: "2026-12-22T00:32:37.353Z"
doc_updated_by: "CODER"
description: "Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies."
sections:
  Summary: |-
    Audit Calc keyboard travel inside marked ranges

    Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.
  Scope: |-
    - In scope: Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Calc keyboard travel inside marked ranges".
  Plan: "Check Calc Tab Enter and arrow movement inside selected merged and hidden ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView and ScTable next position and block movement. Run targeted Calc navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc keyboard travel inside marked ranges

Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.

## Scope

- In scope: Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.
- Out of scope: unrelated refactors not required for "Audit Calc keyboard travel inside marked ranges".

## Plan

Check Calc Tab Enter and arrow movement inside selected merged and hidden ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView and ScTable next position and block movement. Run targeted Calc navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

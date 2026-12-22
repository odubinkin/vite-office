---
id: "202612220445-HVDCRD"
title: "Audit Calc marked travel through merged and hidden cells"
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
  updated_at: "2026-12-22T04:45:23.699Z"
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
    body: "Start: inspect Calc Enter and Tab travel across marked merged and hidden cells."
events:
  -
    type: "status"
    at: "2026-12-22T04:45:24.057Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Enter and Tab travel across marked merged and hidden cells."
doc_version: 3
doc_updated_at: "2026-12-22T04:45:24.057Z"
doc_updated_by: "CODER"
description: "Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands."
sections:
  Summary: |-
    Audit Calc marked travel through merged and hidden cells

    Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.
  Scope: |-
    - In scope: Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.
    - Out of scope: unrelated refactors not required for "Audit Calc marked travel through merged and hidden cells".
  Plan: "Check Calc Enter and Tab travel across marked merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc selection cursor travel, wrapping and hidden span handling. Run targeted Calc selection navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc marked travel through merged and hidden cells

Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.

## Scope

- In scope: Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.
- Out of scope: unrelated refactors not required for "Audit Calc marked travel through merged and hidden cells".

## Plan

Check Calc Enter and Tab travel across marked merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc selection cursor travel, wrapping and hidden span handling. Run targeted Calc selection navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612211635-JJ77PM"
title: "Audit Calc outline controls and group traversal"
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
  updated_at: "2026-12-21T16:35:55.059Z"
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
    body: "Start: inspect connected Calc outline controls."
events:
  -
    type: "status"
    at: "2026-12-21T16:35:55.415Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect connected Calc outline controls."
doc_version: 3
doc_updated_at: "2026-12-21T16:35:55.415Z"
doc_updated_by: "CODER"
description: "Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows."
sections:
  Summary: |-
    Audit Calc outline controls and group traversal

    Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.
  Scope: |-
    - In scope: Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.
    - Out of scope: unrelated refactors not required for "Audit Calc outline controls and group traversal".
  Plan: "Check Calc outline navigation, pointer and focus behavior against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc outline controls. Run targeted Calc outline unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc outline controls and group traversal

Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.

## Scope

- In scope: Compare existing row and column grouping controls, pointer and keyboard navigation and focus with native Calc. Correct connected behavior without adding commands or changing file or dialog flows.
- Out of scope: unrelated refactors not required for "Audit Calc outline controls and group traversal".

## Plan

Check Calc outline navigation, pointer and focus behavior against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc outline controls. Run targeted Calc outline unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

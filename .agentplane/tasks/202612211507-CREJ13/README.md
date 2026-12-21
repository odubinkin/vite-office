---
id: "202612211507-CREJ13"
title: "Audit Calc cursor travel during cell entry"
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
  updated_at: "2026-12-21T15:08:00.000Z"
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
    body: "Start: inspect Calc edit and travel state in keyboard handlers."
events:
  -
    type: "status"
    at: "2026-12-21T15:08:00.362Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc edit and travel state in keyboard handlers."
doc_version: 3
doc_updated_at: "2026-12-21T15:08:00.362Z"
doc_updated_by: "CODER"
description: "Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes."
sections:
  Summary: |-
    Audit Calc cursor travel during cell entry

    Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.
  Scope: |-
    - In scope: Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel during cell entry".
  Plan: "Check Calc cell entry and traversal after editing against native ScInputHandler and ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc input and cursor handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc cursor travel during cell entry

Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.

## Scope

- In scope: Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel during cell entry".

## Plan

Check Calc cell entry and traversal after editing against native ScInputHandler and ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc input and cursor handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

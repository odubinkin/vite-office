---
id: "202612220217-TABXZ9"
title: "Audit Writer screen navigation in uneven table rows"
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
  updated_at: "2026-12-22T02:17:24.781Z"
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
    body: "Start: inspect Writer screen navigation in uneven rows and merged cell hit testing."
events:
  -
    type: "status"
    at: "2026-12-22T02:17:25.141Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer screen navigation in uneven rows and merged cell hit testing."
doc_version: 3
doc_updated_at: "2026-12-22T02:17:25.141Z"
doc_updated_by: "CODER"
description: "Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior."
sections:
  Summary: |-
    Audit Writer screen navigation in uneven table rows

    Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.
  Scope: |-
    - In scope: Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer screen navigation in uneven table rows".
  Plan: "Check Writer screen navigation in uneven rows and merged cell hit testing against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwWrtShell PushCursor and Writer layout hit testing. Run targeted Writer screen travel and geometry tests plus Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer screen navigation in uneven table rows

Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.

## Scope

- In scope: Compare Writer page travel hit testing in uneven table cells and merged rows with upstream. Preserve dialogs and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer screen navigation in uneven table rows".

## Plan

Check Writer screen navigation in uneven rows and merged cell hit testing against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwWrtShell PushCursor and Writer layout hit testing. Run targeted Writer screen travel and geometry tests plus Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

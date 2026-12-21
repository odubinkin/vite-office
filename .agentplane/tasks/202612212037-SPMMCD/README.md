---
id: "202612212037-SPMMCD"
title: "Audit Writer row deletion across vertical merges"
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
  updated_at: "2026-12-21T20:37:12.491Z"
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
    body: "Start: inspect Writer Delete Rows through vertical merges, cursor and history."
events:
  -
    type: "status"
    at: "2026-12-21T20:37:12.850Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Delete Rows through vertical merges, cursor and history."
doc_version: 3
doc_updated_at: "2026-12-21T20:37:12.850Z"
doc_updated_by: "CODER"
description: "Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests."
sections:
  Summary: |-
    Audit Writer row deletion across vertical merges

    Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.
  Scope: |-
    - In scope: Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.
    - Out of scope: unrelated refactors not required for "Audit Writer row deletion across vertical merges".
  Plan: "Check Writer Delete Rows through vertical merges, cursor and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwTable::DeleteRow and merged cell deletion paths. Run targeted Writer row deletion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer row deletion across vertical merges

Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.

## Scope

- In scope: Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.
- Out of scope: unrelated refactors not required for "Audit Writer row deletion across vertical merges".

## Plan

Check Writer Delete Rows through vertical merges, cursor and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwTable::DeleteRow and merged cell deletion paths. Run targeted Writer row deletion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

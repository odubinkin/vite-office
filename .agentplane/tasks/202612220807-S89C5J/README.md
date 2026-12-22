---
id: "202612220807-S89C5J"
title: "Align Writer paragraph commands across text and table selections"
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
  updated_at: "2026-12-22T08:07:50.026Z"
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
    body: "Start: compare Writer alignment state and history with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T08:07:50.385Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer alignment state and history with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T08:07:50.385Z"
doc_updated_by: "CODER"
description: "Check alignment state, dispatch and grouped history against upstream on existing selections."
sections:
  Summary: |-
    Align Writer paragraph commands across text and table selections

    Check alignment state, dispatch and grouped history against upstream on existing selections.
  Scope: |-
    - In scope: Check alignment state, dispatch and grouped history against upstream on existing selections.
    - Out of scope: unrelated refactors not required for "Align Writer paragraph commands across text and table selections".
  Plan: "Compare existing Writer paragraph alignment and state with upstream across text and table selections, reproduce mismatches, correct connected paths and exercise grouped history. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace paragraph alignment and state. Run targeted Writer command and undo tests and browser checks, lint, types and whitespace."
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

Align Writer paragraph commands across text and table selections

Check alignment state, dispatch and grouped history against upstream on existing selections.

## Scope

- In scope: Check alignment state, dispatch and grouped history against upstream on existing selections.
- Out of scope: unrelated refactors not required for "Align Writer paragraph commands across text and table selections".

## Plan

Compare existing Writer paragraph alignment and state with upstream across text and table selections, reproduce mismatches, correct connected paths and exercise grouped history. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace paragraph alignment and state. Run targeted Writer command and undo tests and browser checks, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

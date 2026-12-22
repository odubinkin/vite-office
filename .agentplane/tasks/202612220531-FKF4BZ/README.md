---
id: "202612220531-FKF4BZ"
title: "Audit Writer nested table cell boundary travel"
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
  updated_at: "2026-12-22T05:31:17.260Z"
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
    body: "Start: audit existing nested Writer table cursor commands against the native implementation."
events:
  -
    type: "status"
    at: "2026-12-22T05:31:17.637Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit existing nested Writer table cursor commands against the native implementation."
doc_version: 3
doc_updated_at: "2026-12-22T05:31:17.637Z"
doc_updated_by: "CODER"
description: "Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell."
sections:
  Summary: |-
    Audit Writer nested table cell boundary travel

    Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.
  Scope: |-
    - In scope: Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.
    - Out of scope: unrelated refactors not required for "Audit Writer nested table cell boundary travel".
  Plan: "Compare existing Writer nested cell travel with SwCursor and SwWrtShell, reproduce and fix mismatches, verify movement and selection at structural boundaries. Preserve existing commands, dialogs and file behavior."
  Verify Steps: "Trace native cursor movement, reproduce nested boundaries in targeted Writer tests, check browser selection where applicable, run scoped lint, types and whitespace."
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

Audit Writer nested table cell boundary travel

Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.

## Scope

- In scope: Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.
- Out of scope: unrelated refactors not required for "Audit Writer nested table cell boundary travel".

## Plan

Compare existing Writer nested cell travel with SwCursor and SwWrtShell, reproduce and fix mismatches, verify movement and selection at structural boundaries. Preserve existing commands, dialogs and file behavior.

## Verify Steps

Trace native cursor movement, reproduce nested boundaries in targeted Writer tests, check browser selection where applicable, run scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

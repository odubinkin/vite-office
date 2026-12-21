---
id: "202612212316-W2XMYV"
title: "Audit Writer vertical table travel across uneven cells"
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
  updated_at: "2026-12-21T23:16:28.338Z"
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
    body: "Start: inspect Writer vertical table travel through uneven and merged rows."
events:
  -
    type: "status"
    at: "2026-12-21T23:16:28.697Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical table travel through uneven and merged rows."
doc_version: 3
doc_updated_at: "2026-12-21T23:16:28.697Z"
doc_updated_by: "CODER"
description: "Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks."
sections:
  Summary: |-
    Audit Writer vertical table travel across uneven cells

    Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.
  Scope: |-
    - In scope: Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical table travel across uneven cells".
  Plan: "Check Writer vertical table travel through uneven and merged rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor UpDown and physical cell navigation. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer vertical table travel across uneven cells

Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.

## Scope

- In scope: Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.
- Out of scope: unrelated refactors not required for "Audit Writer vertical table travel across uneven cells".

## Plan

Check Writer vertical table travel through uneven and merged rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor UpDown and physical cell navigation. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

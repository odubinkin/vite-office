---
id: "202612300811-8EXF3D"
title: "Retain Writer table and page travel across modifier keys"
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
  updated_at: "2026-12-30T08:12:08.914Z"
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
    body: "Start: Compare VCL modifier handling and reproduce inline position loss using the existing Writer table and page scenarios."
events:
  -
    type: "status"
    at: "2026-12-30T08:12:09.284Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare VCL modifier handling and reproduce inline position loss using the existing Writer table and page scenarios."
doc_version: 3
doc_updated_at: "2026-12-30T08:12:09.284Z"
doc_updated_by: "CODER"
description: "Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts."
sections:
  Summary: |-
    Retain Writer table and page travel across modifier keys

    Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.
  Scope: |-
    - In scope: Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.
    - Out of scope: unrelated refactors not required for "Retain Writer table and page travel across modifier keys".
  Plan: "Reproduce lost inline position through short text and navigation stack invalidation. Keep standalone modifier changes outside Writer editing key dispatch per VCL and verify real combinations still work."
  Verify Steps: "Compare VCL KeyModChange and Writer command handling. Verify table crossing, retained position, page reversal and actual command dispatch in Chrome and targeted Writer edit window tests. Run build, scoped TS, lint, formatting and diff checks."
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

Retain Writer table and page travel across modifier keys

Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.

## Scope

- In scope: Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.
- Out of scope: unrelated refactors not required for "Retain Writer table and page travel across modifier keys".

## Plan

Reproduce lost inline position through short text and navigation stack invalidation. Keep standalone modifier changes outside Writer editing key dispatch per VCL and verify real combinations still work.

## Verify Steps

Compare VCL KeyModChange and Writer command handling. Verify table crossing, retained position, page reversal and actual command dispatch in Chrome and targeted Writer edit window tests. Run build, scoped TS, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

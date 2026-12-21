---
id: "202612212125-P4SSG2"
title: "Audit Writer merged cell keyboard travel"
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
  updated_at: "2026-12-21T21:25:48.774Z"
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
    body: "Start: inspect Writer keyboard traversal and selection through merged cells."
events:
  -
    type: "status"
    at: "2026-12-21T21:25:49.132Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer keyboard traversal and selection through merged cells."
doc_version: 3
doc_updated_at: "2026-12-21T21:25:49.132Z"
doc_updated_by: "CODER"
description: "Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions."
sections:
  Summary: |-
    Audit Writer merged cell keyboard travel

    Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.
  Scope: |-
    - In scope: Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer merged cell keyboard travel".
  Plan: "Check Writer keyboard traversal and selection through merged cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor LeftRight UpDown and table navigation. Run targeted Writer merged table cursor tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer merged cell keyboard travel

Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.

## Scope

- In scope: Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.
- Out of scope: unrelated refactors not required for "Audit Writer merged cell keyboard travel".

## Plan

Check Writer keyboard traversal and selection through merged cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor LeftRight UpDown and table navigation. Run targeted Writer merged table cursor tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

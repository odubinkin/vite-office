---
id: "202612212340-6E417P"
title: "Align Calc AutoFilter search timing and date tree traversal"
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
  updated_at: "2026-12-21T23:40:24.452Z"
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
    body: "Start: inspect Calc incremental AutoFilter search timing and keyboard travel inside date branches."
events:
  -
    type: "status"
    at: "2026-12-21T23:40:24.810Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc incremental AutoFilter search timing and keyboard travel inside date branches."
doc_version: 3
doc_updated_at: "2026-12-21T23:40:24.810Z"
doc_updated_by: "CODER"
description: "Audit connected incremental filtering, immediate acceptance, cancellation and date branch keyboard movement against upstream checklist behavior without new commands."
sections:
  Summary: |-
    Align Calc AutoFilter search timing and date tree traversal

    Audit connected incremental filtering, immediate acceptance, cancellation and date branch keyboard movement against upstream checklist behavior without new commands.
  Scope: |-
    - In scope: Audit connected incremental filtering, immediate acceptance, cancellation and date branch keyboard movement against upstream checklist behavior without new commands.
    - Out of scope: unrelated refactors not required for "Align Calc AutoFilter search timing and date tree traversal".
  Plan: "Check Calc incremental AutoFilter search timing and keyboard travel inside date branches against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc checklist search timers, activation and tree navigation. Run targeted Calc filter unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Calc AutoFilter search timing and date tree traversal

Audit connected incremental filtering, immediate acceptance, cancellation and date branch keyboard movement against upstream checklist behavior without new commands.

## Scope

- In scope: Audit connected incremental filtering, immediate acceptance, cancellation and date branch keyboard movement against upstream checklist behavior without new commands.
- Out of scope: unrelated refactors not required for "Align Calc AutoFilter search timing and date tree traversal".

## Plan

Check Calc incremental AutoFilter search timing and keyboard travel inside date branches against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc checklist search timers, activation and tree navigation. Run targeted Calc filter unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

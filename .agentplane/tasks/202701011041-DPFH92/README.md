---
id: "202701011041-DPFH92"
title: "Align Calc Name Box range jumps with native address conversion"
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
  updated_at: "2027-01-01T10:41:16.825Z"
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
    body: "Start: Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit."
events:
  -
    type: "status"
    at: "2027-01-01T10:41:17.188Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit."
doc_version: 3
doc_updated_at: "2027-01-01T10:41:17.188Z"
doc_updated_by: "CODER"
description: "Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics."
sections:
  Summary: |-
    Align Calc Name Box range jumps with native address conversion

    Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.
  Scope: |-
    - In scope: Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.
    - Out of scope: unrelated refactors not required for "Align Calc Name Box range jumps with native address conversion".
  Plan: "Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit."
  Verify Steps: "Run focused Calc Name Box browser and controller tests, Vite build, scoped TypeScript, lint, format and diff checks."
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

Align Calc Name Box range jumps with native address conversion

Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.

## Scope

- In scope: Check reversed and single-cell typed ranges in installed Calc and Excel conventions and match SID_CURRENTCELL cursor, mark and subsequent navigation semantics.
- Out of scope: unrelated refactors not required for "Align Calc Name Box range jumps with native address conversion".

## Plan

Reproduce Excel reversed jumps and singleton selection behavior, compare native conversion and dispatch, correct only Name Box navigation, test and commit.

## Verify Steps

Run focused Calc Name Box browser and controller tests, Vite build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

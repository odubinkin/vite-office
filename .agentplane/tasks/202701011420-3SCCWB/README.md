---
id: "202701011420-3SCCWB"
title: "Audit Calc header selection travel on scrolled sheets"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T14:20:41.363Z"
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
    body: "Start: Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios."
events:
  -
    type: "status"
    at: "2027-01-01T14:20:41.726Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios."
doc_version: 3
doc_updated_at: "2027-01-01T14:20:41.726Z"
doc_updated_by: "CODER"
description: "Compare existing mouse and keyboard header selection and cursor visibility with pinned Calc and correct confirmed discrepancies without adding commands."
sections:
  Summary: |-
    Audit Calc header selection travel on scrolled sheets

    Compare existing mouse and keyboard header selection and cursor visibility with pinned Calc and correct confirmed discrepancies without adding commands.
  Scope: "Existing Calc row and column header selection on scrolled sheets and subsequent keyboard travel. Exclude new commands and dialogs."
  Plan: "Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios."
  Verify Steps: "Compare pinned header selection code with Calc. Run targeted Chrome and Calc tests, scoped TS, lint, format, build and diff checks."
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

Audit Calc header selection travel on scrolled sheets

Compare existing mouse and keyboard header selection and cursor visibility with pinned Calc and correct confirmed discrepancies without adding commands.

## Scope

Existing Calc row and column header selection on scrolled sheets and subsequent keyboard travel. Exclude new commands and dialogs.

## Plan

Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios.

## Verify Steps

Compare pinned header selection code with Calc. Run targeted Chrome and Calc tests, scoped TS, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

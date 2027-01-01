---
id: "202701011243-YQTN8J"
title: "Audit Calc Escape during grid and header gestures"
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
  updated_at: "2027-01-01T12:44:19.904Z"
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
    body: "Start: compare header context cancellation and Escape against native tracking and verify in Chromium."
events:
  -
    type: "status"
    at: "2027-01-01T12:44:20.259Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare header context cancellation and Escape against native tracking and verify in Chromium."
doc_version: 3
doc_updated_at: "2027-01-01T12:44:20.259Z"
doc_updated_by: "CODER"
description: "Compare existing Calc pointer interactions against pinned upstream cancellation behavior and fix confirmed discrepancies with targeted tests."
sections:
  Summary: |-
    Audit Calc Escape during grid and header gestures

    Compare existing Calc pointer interactions against pinned upstream cancellation behavior and fix confirmed discrepancies with targeted tests.
  Scope: "Audit existing Calc grid and header gesture interruption including Escape and header context requests. Limit fixes to confirmed mismatches with native StopMarking and tracking. Exclude dialogs, file operations and new commands."
  Plan: "Trace native tracking cancellation and browser header menu ordering. Add regression coverage for overlapping header interaction, fix termination at the existing owner, check Escape and subsequent input with targeted tests only."
  Verify Steps: "Compare pinned gridwin.cxx and hdrcont.cxx. Reproduce header menu interruption in Chromium, verify Escape, release, selection and resizing with focused browser and unit cases. Check changed files with TypeScript, ESLint, Prettier and git diff, build office."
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

Audit Calc Escape during grid and header gestures

Compare existing Calc pointer interactions against pinned upstream cancellation behavior and fix confirmed discrepancies with targeted tests.

## Scope

Audit existing Calc grid and header gesture interruption including Escape and header context requests. Limit fixes to confirmed mismatches with native StopMarking and tracking. Exclude dialogs, file operations and new commands.

## Plan

Trace native tracking cancellation and browser header menu ordering. Add regression coverage for overlapping header interaction, fix termination at the existing owner, check Escape and subsequent input with targeted tests only.

## Verify Steps

Compare pinned gridwin.cxx and hdrcont.cxx. Reproduce header menu interruption in Chromium, verify Escape, release, selection and resizing with focused browser and unit cases. Check changed files with TypeScript, ESLint, Prettier and git diff, build office.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

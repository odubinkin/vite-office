---
id: "202701011249-AYFD1J"
title: "Check Calc hyperlink press and release parity"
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
  updated_at: "2027-01-01T12:50:06.876Z"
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
    body: "Start: Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation."
events:
  -
    type: "status"
    at: "2027-01-01T12:50:07.237Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation."
doc_version: 3
doc_updated_at: "2027-01-01T12:50:07.237Z"
doc_updated_by: "CODER"
description: "Compare hyperlink gestures already supported in Calc to native grid behavior. Fix confirmed mismatches and test cancellation, modifiers and release."
sections:
  Summary: |-
    Check Calc hyperlink press and release parity

    Compare hyperlink gestures already supported in Calc to native grid behavior. Fix confirmed mismatches and test cancellation, modifiers and release.
  Scope: "Existing Calc grid hyperlink pointer handling only. Exclude dialog changes, file operations and new commands."
  Plan: "Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation."
  Verify Steps: "Compare pinned gridwin.cxx and global.cxx. Run focused hyperlink and cell selection tests in Vitest and Chrome, check changed code with ESLint, Prettier, TypeScript and git diff, and build Office."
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

Check Calc hyperlink press and release parity

Compare hyperlink gestures already supported in Calc to native grid behavior. Fix confirmed mismatches and test cancellation, modifiers and release.

## Scope

Existing Calc grid hyperlink pointer handling only. Exclude dialog changes, file operations and new commands.

## Plan

Verify hyperlink admission and release targeting with changes of modifiers and cancellation. Correct the Calc gesture owner and test normal selection and activation.

## Verify Steps

Compare pinned gridwin.cxx and global.cxx. Run focused hyperlink and cell selection tests in Vitest and Chrome, check changed code with ESLint, Prettier, TypeScript and git diff, and build Office.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

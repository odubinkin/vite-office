---
id: "202701010936-EG3SMS"
title: "Match Calc list prefixes across character widths and case"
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
  updated_at: "2027-01-01T09:37:03.985Z"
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
    body: "Start: Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests."
events:
  -
    type: "status"
    at: "2027-01-01T09:37:04.343Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests."
doc_version: 3
doc_updated_at: "2027-01-01T09:37:04.343Z"
doc_updated_by: "CODER"
description: "Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling."
sections:
  Summary: |-
    Match Calc list prefixes across character widths and case

    Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.
  Scope: |-
    - In scope: Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.
    - Out of scope: unrelated refactors not required for "Match Calc list prefixes across character widths and case".
  Plan: "Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests."
  Verify Steps: "Reproduce the width mismatch with focused list unit tests and Chrome, check typed prefix extension, duplicate cycling and original label commit, build, scoped types, lint and diff."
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

Match Calc list prefixes across character widths and case

Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.

## Scope

- In scope: Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.
- Out of scope: unrelated refactors not required for "Match Calc list prefixes across character widths and case".

## Plan

Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests.

## Verify Steps

Reproduce the width mismatch with focused list unit tests and Chrome, check typed prefix extension, duplicate cycling and original label commit, build, scoped types, lint and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

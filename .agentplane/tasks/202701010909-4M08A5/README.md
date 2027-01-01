---
id: "202701010909-4M08A5"
title: "Match Writer keyboard row shrink tolerance"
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
  updated_at: "2027-01-01T09:09:27.558Z"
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
    body: "Start: Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests."
events:
  -
    type: "status"
    at: "2027-01-01T09:09:27.920Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests."
doc_version: 3
doc_updated_at: "2027-01-01T09:09:27.920Z"
doc_updated_by: "CODER"
description: "Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance."
sections:
  Summary: |-
    Match Writer keyboard row shrink tolerance

    Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.
  Scope: |-
    - In scope: Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.
    - Out of scope: unrelated refactors not required for "Match Writer keyboard row shrink tolerance".
  Plan: "Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests."
  Verify Steps: "Check keyboard resize at 10 and 11 twips below content, undo history, focused Chrome sizing tests, build and changed file checks."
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

Match Writer keyboard row shrink tolerance

Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.

## Scope

- In scope: Use the native keyboard row height threshold and check history at the limit without changing pointer tolerance.
- Out of scope: unrelated refactors not required for "Match Writer keyboard row shrink tolerance".

## Plan

Align keyboard row shrink tolerance with tblrwcl.cxx, preserve pointer behavior and verify the threshold with focused tests.

## Verify Steps

Check keyboard resize at 10 and 11 twips below content, undo history, focused Chrome sizing tests, build and changed file checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

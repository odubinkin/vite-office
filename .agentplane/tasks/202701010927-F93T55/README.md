---
id: "202701010927-F93T55"
title: "Include fixed nested heading cells in Writer content measurement"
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
  updated_at: "2027-01-01T09:27:30.817Z"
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
    body: "Start: Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement."
events:
  -
    type: "status"
    at: "2027-01-01T09:27:31.179Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement."
doc_version: 3
doc_updated_at: "2027-01-01T09:27:31.179Z"
doc_updated_by: "CODER"
description: "Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked."
sections:
  Summary: |-
    Include fixed nested heading cells in Writer content measurement

    Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.
  Scope: |-
    - In scope: Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.
    - Out of scope: unrelated refactors not required for "Include fixed nested heading cells in Writer content measurement".
  Plan: "Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement."
  Verify Steps: "Check Alt+Up rejection for a fixed nested heading and undo in Chrome, focused row measurement and keyboard tests, build, scoped TypeScript, lint and diff checks."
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

Include fixed nested heading cells in Writer content measurement

Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.

## Scope

- In scope: Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.
- Out of scope: unrelated refactors not required for "Include fixed nested heading cells in Writer content measurement".

## Plan

Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement.

## Verify Steps

Check Alt+Up rejection for a fixed nested heading and undo in Chrome, focused row measurement and keyboard tests, build, scoped TypeScript, lint and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

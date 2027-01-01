---
id: "202701011254-6K1C94"
title: "Audit Writer table arrow navigation and selection"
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
  updated_at: "2027-01-01T12:56:54.661Z"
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
    body: "Start: Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior."
events:
  -
    type: "status"
    at: "2027-01-01T12:56:55.020Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior."
doc_version: 3
doc_updated_at: "2027-01-01T12:56:55.020Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table cursor movement and selection against pinned native code, correct verified mismatches and add targeted tests."
sections:
  Summary: |-
    Audit Writer table arrow navigation and selection

    Compare connected Writer table cursor movement and selection against pinned native code, correct verified mismatches and add targeted tests.
  Scope: "Writer existing horizontal and vertical arrow handling at table and paragraph boundaries including text and box selection. No new commands or dialogs."
  Plan: "Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior."
  Verify Steps: "Compare pinned SwEditWin and SwCursor behavior. Exercise real Writer documents with focused Chrome tests and geometry Vitest tests. Check TypeScript, lint, formatting, diff and Office build for fixes."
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

Audit Writer table arrow navigation and selection

Compare connected Writer table cursor movement and selection against pinned native code, correct verified mismatches and add targeted tests.

## Scope

Writer existing horizontal and vertical arrow handling at table and paragraph boundaries including text and box selection. No new commands or dialogs.

## Plan

Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior.

## Verify Steps

Compare pinned SwEditWin and SwCursor behavior. Exercise real Writer documents with focused Chrome tests and geometry Vitest tests. Check TypeScript, lint, formatting, diff and Office build for fixes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

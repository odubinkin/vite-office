---
id: "202701011008-9ZPG2Y"
title: "Check Writer character arrows after document boundary travel"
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
  updated_at: "2027-01-01T10:08:20.599Z"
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
    body: "Start: Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios."
events:
  -
    type: "status"
    at: "2027-01-01T10:08:20.959Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios."
doc_version: 3
doc_updated_at: "2027-01-01T10:08:20.959Z"
doc_updated_by: "CODER"
description: "Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell."
sections:
  Summary: |-
    Check Writer character arrows after document boundary travel

    Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.
  Scope: |-
    - In scope: Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.
    - Out of scope: unrelated refactors not required for "Check Writer character arrows after document boundary travel".
  Plan: "Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios."
  Verify Steps: "Check real keyboard travel and insertion in short and split paragraphs, related Writer arrow and geometry tests, scoped types, lint, formatting, build and diff checks."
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

Check Writer character arrows after document boundary travel

Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.

## Scope

- In scope: Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.
- Out of scope: unrelated refactors not required for "Check Writer character arrows after document boundary travel".

## Plan

Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios.

## Verify Steps

Check real keyboard travel and insertion in short and split paragraphs, related Writer arrow and geometry tests, scoped types, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

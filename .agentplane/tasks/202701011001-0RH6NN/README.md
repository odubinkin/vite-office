---
id: "202701011001-0RH6NN"
title: "Synchronize Writer screen travel across rapid page keys"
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
  updated_at: "2027-01-01T10:01:41.955Z"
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
    body: "Start: Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets."
events:
  -
    type: "status"
    at: "2027-01-01T10:01:42.318Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets."
doc_version: 3
doc_updated_at: "2027-01-01T10:01:42.318Z"
doc_updated_by: "CODER"
description: "Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations."
sections:
  Summary: |-
    Synchronize Writer screen travel across rapid page keys

    Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.
  Scope: |-
    - In scope: Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.
    - Out of scope: unrelated refactors not required for "Synchronize Writer screen travel across rapid page keys".
  Plan: "Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets."
  Verify Steps: "Exercise same-frame page reversal and subsequent typing with targeted Chrome Writer tests in text and tables. Run scoped types, lint, formatting, build, diff and Writer geometry tests."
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

Synchronize Writer screen travel across rapid page keys

Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.

## Scope

- In scope: Investigate reversal before a paint in ordinary text and vertical cells, align cursor movement and scrolling with SwWrtShell and verify real insertion locations.
- Out of scope: unrelated refactors not required for "Synchronize Writer screen travel across rapid page keys".

## Plan

Check rapid page keys against native cursor updates, reproduce with deterministic browser events, fix stale viewport reads and verify insertion targets.

## Verify Steps

Exercise same-frame page reversal and subsequent typing with targeted Chrome Writer tests in text and tables. Run scoped types, lint, formatting, build, diff and Writer geometry tests.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

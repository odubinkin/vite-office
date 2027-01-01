---
id: "202701010949-73QJRT"
title: "Invalidate Writer page cursor history on viewport resize"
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
  updated_at: "2027-01-01T09:49:10.738Z"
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
    body: "Start: Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks."
events:
  -
    type: "status"
    at: "2027-01-01T09:49:11.095Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks."
doc_version: 3
doc_updated_at: "2027-01-01T09:49:11.095Z"
doc_updated_by: "CODER"
description: "Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes."
sections:
  Summary: |-
    Invalidate Writer page cursor history on viewport resize

    Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.
  Scope: |-
    - In scope: Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.
    - Out of scope: unrelated refactors not required for "Invalidate Writer page cursor history on viewport resize".
  Plan: "Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks."
  Verify Steps: "Run focused Writer screen travel browser tests before and after correction, related Writer unit tests, build, scoped types, lint, formatting and diff checks."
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

Invalidate Writer page cursor history on viewport resize

Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.

## Scope

- In scope: Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.
- Out of scope: unrelated refactors not required for "Invalidate Writer page cursor history on viewport resize".

## Plan

Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks.

## Verify Steps

Run focused Writer screen travel browser tests before and after correction, related Writer unit tests, build, scoped types, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

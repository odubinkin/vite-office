---
id: "202612291627-X4CQ4A"
title: "Audit Writer table arrow travel across cell boundaries"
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
  updated_at: "2026-12-29T16:27:29.233Z"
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
    body: "Start: Audit existing Writer table cursor travel across selections and cell boundaries."
events:
  -
    type: "status"
    at: "2026-12-29T16:27:29.594Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Writer table cursor travel across selections and cell boundaries."
doc_version: 3
doc_updated_at: "2026-12-29T16:27:29.594Z"
doc_updated_by: "CODER"
description: "Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests."
sections:
  Summary: |-
    Audit Writer table arrow travel across cell boundaries

    Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.
  Scope: |-
    - In scope: Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.
    - Out of scope: unrelated refactors not required for "Audit Writer table arrow travel across cell boundaries".
  Plan: "Inspect Writer table cursor travel rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Writer table cursor travel with pinned Writer cursor handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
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

Audit Writer table arrow travel across cell boundaries

Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.

## Scope

- In scope: Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.
- Out of scope: unrelated refactors not required for "Audit Writer table arrow travel across cell boundaries".

## Plan

Inspect Writer table cursor travel rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Writer table cursor travel with pinned Writer cursor handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612291340-VZ1YEK"
title: "Keep Writer search and field dialogs accessible over the document"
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
  updated_at: "2026-12-29T13:40:42.466Z"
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
    body: "Start: Reproduce and correct Writer search and field panel clipping or stacking."
events:
  -
    type: "status"
    at: "2026-12-29T13:40:42.846Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer search and field panel clipping or stacking."
doc_version: 3
doc_updated_at: "2026-12-29T13:40:42.846Z"
doc_updated_by: "CODER"
description: "Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests."
sections:
  Summary: |-
    Keep Writer search and field dialogs accessible over the document

    Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.
  Scope: |-
    - In scope: Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.
    - Out of scope: unrelated refactors not required for "Keep Writer search and field dialogs accessible over the document".
  Plan: "Compare Writer search and fields to shared dialog behavior, reproduce discrepancies in targeted tests, fix existing dialog control access and focus, run targeted checks and close."
  Verify Steps: |-
    1. Compare search and fields layout with shared Writer dialogs.
    2. Run targeted Writer component and browser tests for modeless dialog control access and focus.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Keep Writer search and field dialogs accessible over the document

Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.

## Scope

- In scope: Audit existing Writer Find and Replace and Fields panels, correct clipping and stacking, verify commands and focus with targeted tests.
- Out of scope: unrelated refactors not required for "Keep Writer search and field dialogs accessible over the document".

## Plan

Compare Writer search and fields to shared dialog behavior, reproduce discrepancies in targeted tests, fix existing dialog control access and focus, run targeted checks and close.

## Verify Steps

1. Compare search and fields layout with shared Writer dialogs.
2. Run targeted Writer component and browser tests for modeless dialog control access and focus.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

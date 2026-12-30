---
id: "202612301029-K5FTKQ"
title: "Preserve Scroll Lock through Calc keep-selection cursor dispatch"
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
  updated_at: "2026-12-30T10:29:21.029Z"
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
    body: "Start: compare native Scroll Lock handling for keep-selection commands and add targeted regression coverage."
events:
  -
    type: "status"
    at: "2026-12-30T10:29:21.400Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare native Scroll Lock handling for keep-selection commands and add targeted regression coverage."
doc_version: 3
doc_updated_at: "2026-12-30T10:29:21.400Z"
doc_updated_by: "CODER"
description: "Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only."
sections:
  Summary: |-
    Preserve Scroll Lock through Calc keep-selection cursor dispatch

    Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.
  Scope: |-
    - In scope: Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.
    - Out of scope: unrelated refactors not required for "Preserve Scroll Lock through Calc keep-selection cursor dispatch".
  Plan: "Reproduce missing Scroll Lock on existing keep-selection commands in Calc, reuse scoped dispatch for arrows and pages, test mark and modifier retention and normal release, verify with targeted tests and commit."
  Verify Steps: "Run targeted Calc page cursor and traversal tests, Chrome cell-selection Scroll Lock tests, scoped lint, formatting, types and build. Confirm cursor and marks survive scroll, modifiers restore and ordinary travel resumes."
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

Preserve Scroll Lock through Calc keep-selection cursor dispatch

Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.

## Scope

- In scope: Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.
- Out of scope: unrelated refactors not required for "Preserve Scroll Lock through Calc keep-selection cursor dispatch".

## Plan

Reproduce missing Scroll Lock on existing keep-selection commands in Calc, reuse scoped dispatch for arrows and pages, test mark and modifier retention and normal release, verify with targeted tests and commit.

## Verify Steps

Run targeted Calc page cursor and traversal tests, Chrome cell-selection Scroll Lock tests, scoped lint, formatting, types and build. Confirm cursor and marks survive scroll, modifiers restore and ordinary travel resumes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202701011120-4E4HG1"
title: "Protect Writer table contents during browser IME editing"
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
  updated_at: "2027-01-01T11:20:08.441Z"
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
    body: "Start: Exercise Chromium IME updates, cancellation and commit in editable and protected table cells, fix observed inconsistencies with Writer input and verify history and selection before commit."
events:
  -
    type: "status"
    at: "2027-01-01T11:20:08.806Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise Chromium IME updates, cancellation and commit in editable and protected table cells, fix observed inconsistencies with Writer input and verify history and selection before commit."
doc_version: 3
doc_updated_at: "2027-01-01T11:20:08.806Z"
doc_updated_by: "CODER"
description: "Verify Chromium composition events on editable and protected cells and selections. Prevent stale browser edits, damaged selection or duplicate commits while preserving Writer history and editing controls."
sections:
  Summary: |-
    Protect Writer table contents during browser IME editing

    Verify Chromium composition events on editable and protected cells and selections. Prevent stale browser edits, damaged selection or duplicate commits while preserving Writer history and editing controls.
  Scope: |-
    - In scope: Verify Chromium composition events on editable and protected cells and selections. Prevent stale browser edits, damaged selection or duplicate commits while preserving Writer history and editing controls.
    - Out of scope: unrelated refactors not required for "Protect Writer table contents during browser IME editing".
  Plan: "Exercise Chromium IME updates, cancellation and commit in editable and protected table cells, fix observed inconsistencies with Writer input and verify history and selection before commit."
  Verify Steps: "Run targeted Writer Chrome table composition and viewport scenarios, Writer editing and cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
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

Protect Writer table contents during browser IME editing

Verify Chromium composition events on editable and protected cells and selections. Prevent stale browser edits, damaged selection or duplicate commits while preserving Writer history and editing controls.

## Scope

- In scope: Verify Chromium composition events on editable and protected cells and selections. Prevent stale browser edits, damaged selection or duplicate commits while preserving Writer history and editing controls.
- Out of scope: unrelated refactors not required for "Protect Writer table contents during browser IME editing".

## Plan

Exercise Chromium IME updates, cancellation and commit in editable and protected table cells, fix observed inconsistencies with Writer input and verify history and selection before commit.

## Verify Steps

Run targeted Writer Chrome table composition and viewport scenarios, Writer editing and cursor tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

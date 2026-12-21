---
id: "202612210857-51JT8Q"
title: "Align Writer table pointer selection with native table interaction"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-21T09:08:08.754Z"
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
    body: "Start: Trace Writer pointer gestures and reproduce selection differences on the existing table surface before implementing fixes."
events:
  -
    type: "status"
    at: "2026-12-21T09:08:09.897Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace Writer pointer gestures and reproduce selection differences on the existing table surface before implementing fixes."
doc_version: 3
doc_updated_at: "2026-12-21T09:08:09.897Z"
doc_updated_by: "CODER"
description: "Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes."
sections:
  Summary: |-
    Align Writer table pointer selection with native table interaction

    Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.
  Scope: |-
    - In scope: Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.
    - Out of scope: unrelated refactors not required for "Align Writer table pointer selection with native table interaction".
  Plan: "Compare existing table pointer interactions with Writer, correct confirmed selection issues and verify direction, extent and command effects without changing dialogs or file handling."
  Verify Steps: "Trace Writer mouse selection in vendored sources. Reproduce and verify table pointer gestures with focused browser and related unit checks. Check office types, scoped ESLint and git diff --check."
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

Align Writer table pointer selection with native table interaction

Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.

## Scope

- In scope: Trace and correct mouse selection gestures for the existing Writer table grid and its selection commands, including drag behavior and row and column boundaries. No new commands, dialogs or file workflow changes.
- Out of scope: unrelated refactors not required for "Align Writer table pointer selection with native table interaction".

## Plan

Compare existing table pointer interactions with Writer, correct confirmed selection issues and verify direction, extent and command effects without changing dialogs or file handling.

## Verify Steps

Trace Writer mouse selection in vendored sources. Reproduce and verify table pointer gestures with focused browser and related unit checks. Check office types, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

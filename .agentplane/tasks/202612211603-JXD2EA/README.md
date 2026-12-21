---
id: "202612211603-JXD2EA"
title: "Align connected Writer Navigator tree and controls"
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
  updated_at: "2026-12-21T16:03:38.915Z"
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
    body: "Start: inspect Navigator tree and toolbar parity."
events:
  -
    type: "status"
    at: "2026-12-21T16:03:39.280Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Navigator tree and toolbar parity."
doc_version: 3
doc_updated_at: "2026-12-21T16:03:39.280Z"
doc_updated_by: "CODER"
description: "Compare Navigator selection, keyboard travel, actions and toolbar presentation with upstream. Correct discrepancies for existing headings, tables, bookmarks and other mounted categories without extending available commands, dialogs or file workflows."
sections:
  Summary: |-
    Align connected Writer Navigator tree and controls

    Compare Navigator selection, keyboard travel, actions and toolbar presentation with upstream. Correct discrepancies for existing headings, tables, bookmarks and other mounted categories without extending available commands, dialogs or file workflows.
  Scope: |-
    - In scope: Compare Navigator selection, keyboard travel, actions and toolbar presentation with upstream. Correct discrepancies for existing headings, tables, bookmarks and other mounted categories without extending available commands, dialogs or file workflows.
    - Out of scope: unrelated refactors not required for "Align connected Writer Navigator tree and controls".
  Plan: "Check Navigator tree selection, keyboard travel, controls and focus against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer Navigator keyboard and image handlers. Run targeted Writer Navigator unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align connected Writer Navigator tree and controls

Compare Navigator selection, keyboard travel, actions and toolbar presentation with upstream. Correct discrepancies for existing headings, tables, bookmarks and other mounted categories without extending available commands, dialogs or file workflows.

## Scope

- In scope: Compare Navigator selection, keyboard travel, actions and toolbar presentation with upstream. Correct discrepancies for existing headings, tables, bookmarks and other mounted categories without extending available commands, dialogs or file workflows.
- Out of scope: unrelated refactors not required for "Align connected Writer Navigator tree and controls".

## Plan

Check Navigator tree selection, keyboard travel, controls and focus against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer Navigator keyboard and image handlers. Run targeted Writer Navigator unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

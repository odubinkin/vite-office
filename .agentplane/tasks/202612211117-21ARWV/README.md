---
id: "202612211117-21ARWV"
title: "Audit Writer vertical caret travel across visual lines"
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
  updated_at: "2026-12-21T11:17:42.799Z"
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
    body: "Start: inspect Writer line navigation and preferred horizontal position."
events:
  -
    type: "status"
    at: "2026-12-21T11:17:43.160Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer line navigation and preferred horizontal position."
doc_version: 3
doc_updated_at: "2026-12-21T11:17:43.160Z"
doc_updated_by: "CODER"
description: "Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows."
sections:
  Summary: |-
    Audit Writer vertical caret travel across visual lines

    Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.
  Scope: |-
    - In scope: Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical caret travel across visual lines".
  Plan: "Check vertical caret movement across wrapped lines, paragraphs and tables in Writer against SwCursorShell, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native cursor movement. Run focused Writer keyboard tests and browser scenarios. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer vertical caret travel across visual lines

Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.

## Scope

- In scope: Compare connected Writer Up and Down keys and selection with native line and paragraph travel, including tables. Fix discrepancies without changing dialogs or file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer vertical caret travel across visual lines".

## Plan

Check vertical caret movement across wrapped lines, paragraphs and tables in Writer against SwCursorShell, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native cursor movement. Run focused Writer keyboard tests and browser scenarios. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

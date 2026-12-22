---
id: "202612220440-347CYW"
title: "Audit Calc clipboard selection with filtered rows"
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
  updated_at: "2026-12-22T04:40:42.965Z"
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
    body: "Start: inspect Calc clipboard selection with hidden and filtered rows."
events:
  -
    type: "status"
    at: "2026-12-22T04:40:43.336Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc clipboard selection with hidden and filtered rows."
doc_version: 3
doc_updated_at: "2026-12-22T04:40:43.336Z"
doc_updated_by: "CODER"
description: "Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling."
sections:
  Summary: |-
    Audit Calc clipboard selection with filtered rows

    Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.
  Scope: |-
    - In scope: Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.
    - Out of scope: unrelated refactors not required for "Audit Calc clipboard selection with filtered rows".
  Plan: "Check Calc clipboard selection with hidden and filtered rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc copy and paste handlers and filtered row mapping. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc clipboard selection with filtered rows

Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.

## Scope

- In scope: Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.
- Out of scope: unrelated refactors not required for "Audit Calc clipboard selection with filtered rows".

## Plan

Check Calc clipboard selection with hidden and filtered rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc copy and paste handlers and filtered row mapping. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

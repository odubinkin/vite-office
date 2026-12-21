---
id: "202612211754-RXKXAM"
title: "Review Writer comment focus and scrolling"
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
  updated_at: "2026-12-21T17:54:14.384Z"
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
    body: "Start: inspect Writer comment editing, anchor visibility and focus behavior."
events:
  -
    type: "status"
    at: "2026-12-21T17:54:14.742Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer comment editing, anchor visibility and focus behavior."
doc_version: 3
doc_updated_at: "2026-12-21T17:54:14.742Z"
doc_updated_by: "CODER"
description: "Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests."
sections:
  Summary: |-
    Review Writer comment focus and scrolling

    Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.
  Scope: |-
    - In scope: Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.
    - Out of scope: unrelated refactors not required for "Review Writer comment focus and scrolling".
  Plan: "Check Writer comment editing, anchor visibility and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwPostItMgr and annotation key and focus handling. Run targeted Writer comment unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Review Writer comment focus and scrolling

Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.

## Scope

- In scope: Trace connected Writer comment editing, anchor and focus behavior against upstream. Correct verified discrepancies and cover them with focused regression tests.
- Out of scope: unrelated refactors not required for "Review Writer comment focus and scrolling".

## Plan

Check Writer comment editing, anchor visibility and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwPostItMgr and annotation key and focus handling. Run targeted Writer comment unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

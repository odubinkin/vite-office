---
id: "202612220651-9KY225"
title: "Check IME composition and mixed-script Calc editing"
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
  updated_at: "2026-12-22T06:51:44.236Z"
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
    body: "Start: compare Calc IME composition and mixed script editing with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:51:44.594Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc IME composition and mixed script editing with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:51:44.594Z"
doc_updated_by: "CODER"
description: "Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation."
sections:
  Summary: |-
    Check IME composition and mixed-script Calc editing

    Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.
  Scope: |-
    - In scope: Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.
    - Out of scope: unrelated refactors not required for "Check IME composition and mixed-script Calc editing".
  Plan: "Audit connected Calc in-cell composition and mixed-script editing. Reproduce and fix discrepancies against upstream. Check horizontal and vertical input and preserve existing dialog and file behavior."
  Verify Steps: "Trace native composition and Calc browser handlers. Check mixed text and IME updates, confirmation and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace."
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

Check IME composition and mixed-script Calc editing

Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.

## Scope

- In scope: Compare Calc in-cell IME composition and mixed-script movement with upstream, including already connected vertical editing and input cancellation.
- Out of scope: unrelated refactors not required for "Check IME composition and mixed-script Calc editing".

## Plan

Audit connected Calc in-cell composition and mixed-script editing. Reproduce and fix discrepancies against upstream. Check horizontal and vertical input and preserve existing dialog and file behavior.

## Verify Steps

Trace native composition and Calc browser handlers. Check mixed text and IME updates, confirmation and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

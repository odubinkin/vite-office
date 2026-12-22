---
id: "202612220644-NC0XJD"
title: "Keep Asian vertical text in Calc in-cell editing"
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
  updated_at: "2026-12-22T06:44:29.702Z"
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
    body: "Start: compare Calc vertical editing with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:44:30.057Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc vertical editing with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:44:30.057Z"
doc_updated_by: "CODER"
description: "Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged."
sections:
  Summary: |-
    Keep Asian vertical text in Calc in-cell editing

    Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.
  Scope: |-
    - In scope: Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.
    - Out of scope: unrelated refactors not required for "Keep Asian vertical text in Calc in-cell editing".
  Plan: "Match the live Calc edit view for already connected Asian vertical text. Verify orientation, caret movement and bounds against upstream. Leave non-Asian stacking, dialog and file behavior intact."
  Verify Steps: "Trace vertical EditEngine and Calc edit view path. Verify existing vertical formatting during F2, input, arrows and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace."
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

Keep Asian vertical text in Calc in-cell editing

Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.

## Scope

- In scope: Check live editing, growth and arrow travel for existing Asian vertical cell formatting against upstream. Leave dialogs unchanged.
- Out of scope: unrelated refactors not required for "Keep Asian vertical text in Calc in-cell editing".

## Plan

Match the live Calc edit view for already connected Asian vertical text. Verify orientation, caret movement and bounds against upstream. Leave non-Asian stacking, dialog and file behavior intact.

## Verify Steps

Trace vertical EditEngine and Calc edit view path. Verify existing vertical formatting during F2, input, arrows and cancellation in Chrome, targeted Calc tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

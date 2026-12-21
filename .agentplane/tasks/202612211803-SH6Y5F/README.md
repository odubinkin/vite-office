---
id: "202612211803-SH6Y5F"
title: "Align Calc multiline formula bar interactions"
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
  updated_at: "2026-12-21T18:03:22.162Z"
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
    body: "Start: inspect Calc multiline formula bar sizing, focus and keyboard behavior."
events:
  -
    type: "status"
    at: "2026-12-21T18:03:22.521Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc multiline formula bar sizing, focus and keyboard behavior."
doc_version: 3
doc_updated_at: "2026-12-21T18:03:22.521Z"
doc_updated_by: "CODER"
description: "Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands."
sections:
  Summary: |-
    Align Calc multiline formula bar interactions

    Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.
  Scope: |-
    - In scope: Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.
    - Out of scope: unrelated refactors not required for "Align Calc multiline formula bar interactions".
  Plan: "Check Calc multiline formula bar sizing, focus and keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScInputWindow and ScTextWndGroup sizing and activation handlers. Run targeted Calc input line unit and browser tests. Run scoped lint, typecheck and whitespace validation."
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

Align Calc multiline formula bar interactions

Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.

## Scope

- In scope: Review connected Calc input line expansion, resize, keyboard, and focus behavior against upstream. Correct verified differences without adding commands.
- Out of scope: unrelated refactors not required for "Align Calc multiline formula bar interactions".

## Plan

Check Calc multiline formula bar sizing, focus and keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScInputWindow and ScTextWndGroup sizing and activation handlers. Run targeted Calc input line unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

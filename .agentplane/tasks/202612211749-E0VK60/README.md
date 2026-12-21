---
id: "202612211749-E0VK60"
title: "Review Calc name box keyboard and focus behavior"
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
  updated_at: "2026-12-21T17:49:12.089Z"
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
    body: "Start: inspect Calc name box keyboard, dropdown and focus behavior."
events:
  -
    type: "status"
    at: "2026-12-21T17:49:12.448Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc name box keyboard, dropdown and focus behavior."
doc_version: 3
doc_updated_at: "2026-12-21T17:49:12.448Z"
doc_updated_by: "CODER"
description: "Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands."
sections:
  Summary: |-
    Review Calc name box keyboard and focus behavior

    Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.
  Scope: |-
    - In scope: Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.
    - Out of scope: unrelated refactors not required for "Review Calc name box keyboard and focus behavior".
  Plan: "Check Calc name box keyboard, dropdown and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScPosWnd entry and combo handlers. Run targeted Calc name box unit and browser tests. Run scoped lint, typecheck and whitespace validation."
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

Review Calc name box keyboard and focus behavior

Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.

## Scope

- In scope: Compare connected Calc address and range selection interactions with upstream ScPosWnd. Correct verified focus, dropdown and keyboard differences without adding new commands.
- Out of scope: unrelated refactors not required for "Review Calc name box keyboard and focus behavior".

## Plan

Check Calc name box keyboard, dropdown and focus behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScPosWnd entry and combo handlers. Run targeted Calc name box unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

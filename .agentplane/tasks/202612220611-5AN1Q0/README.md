---
id: "202612220611-5AN1Q0"
title: "Match vertical Calc in-cell editor growth while typing"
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
  updated_at: "2026-12-22T06:11:25.754Z"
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
    body: "Start: compare Calc active edit height with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:11:26.113Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc active edit height with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:11:26.113Z"
doc_updated_by: "CODER"
description: "Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel."
sections:
  Summary: |-
    Match vertical Calc in-cell editor growth while typing

    Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.
  Scope: |-
    - In scope: Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.
    - Out of scope: unrelated refactors not required for "Match vertical Calc in-cell editor growth while typing".
  Plan: "Compare the connected vertical editor size with upstream EditGrowY, reproduce mismatches, correct draft growth and exercise focused tests. Preserve commands, dialogs and file behavior."
  Verify Steps: "Trace EditGrowY and actual editor size. Run targeted Calc edit tests and Chrome checks of draft growth, boundary, cancellation and history, lint, types and whitespace."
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

Match vertical Calc in-cell editor growth while typing

Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.

## Scope

- In scope: Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.
- Out of scope: unrelated refactors not required for "Match vertical Calc in-cell editor growth while typing".

## Plan

Compare the connected vertical editor size with upstream EditGrowY, reproduce mismatches, correct draft growth and exercise focused tests. Preserve commands, dialogs and file behavior.

## Verify Steps

Trace EditGrowY and actual editor size. Run targeted Calc edit tests and Chrome checks of draft growth, boundary, cancellation and history, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612220537-0A0H4G"
title: "Audit Calc multiline cell edit caret placement and travel"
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
  updated_at: "2026-12-22T05:37:13.896Z"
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
    body: "Start: audit existing Calc multiline cell caret placement against native input handling."
events:
  -
    type: "status"
    at: "2026-12-22T05:37:14.272Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit existing Calc multiline cell caret placement against native input handling."
doc_version: 3
doc_updated_at: "2026-12-22T05:37:14.272Z"
doc_updated_by: "CODER"
description: "Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine."
sections:
  Summary: |-
    Audit Calc multiline cell edit caret placement and travel

    Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.
  Scope: |-
    - In scope: Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.
    - Out of scope: unrelated refactors not required for "Audit Calc multiline cell edit caret placement and travel".
  Plan: "Audit pointer and keyboard caret placement in connected Calc editors with multiline text. Correct verified mismatches with upstream and exercise input, selection, commit and cancellation. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc grid input and EditEngine, reproduce multiline behavior with focused browser checks, run targeted Calc tests, lint, types and whitespace."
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

Audit Calc multiline cell edit caret placement and travel

Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.

## Scope

- In scope: Compare active in-cell edit pointer placement and arrow movement for multiline content with Calc and EditEngine.
- Out of scope: unrelated refactors not required for "Audit Calc multiline cell edit caret placement and travel".

## Plan

Audit pointer and keyboard caret placement in connected Calc editors with multiline text. Correct verified mismatches with upstream and exercise input, selection, commit and cancellation. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc grid input and EditEngine, reproduce multiline behavior with focused browser checks, run targeted Calc tests, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

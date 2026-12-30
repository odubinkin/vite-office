---
id: "202612300842-STJ5F2"
title: "Restore Calc hyperlink query state and keyboard travel"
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
  updated_at: "2026-12-30T08:42:40.120Z"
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
    body: "Start: Compare Calc hyperlink page behavior with shared CUI and VCL including cancellation and existing destinations."
events:
  -
    type: "status"
    at: "2026-12-30T08:42:40.498Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc hyperlink page behavior with shared CUI and VCL including cancellation and existing destinations."
doc_version: 3
doc_updated_at: "2026-12-30T08:42:40.498Z"
doc_updated_by: "CODER"
description: "Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands."
sections:
  Summary: |-
    Restore Calc hyperlink query state and keyboard travel

    Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.
  Scope: |-
    - In scope: Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.
    - Out of scope: unrelated refactors not required for "Restore Calc hyperlink query state and keyboard travel".
  Plan: "Reproduce inconsistent Internet state and focus on existing Mail and Document pages. Use the CUI preference and shared modal controls, keep drafts intact across page changes, verify insertion and return to the grid."
  Verify Steps: "Compare pinned CUI Hyperlink pages and VCL. Check session query state after cancellation, compact layout, focus cycling, field shortcuts and acceptance. Run targeted Calc tests, Chrome, build, scoped TypeScript, lint, formatting and diff checks."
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

Restore Calc hyperlink query state and keyboard travel

Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.

## Scope

- In scope: Align the connected Calc Internet, Mail and Document hyperlink pages with CUI session preferences, initial focus and VCL response travel. Preserve existing fields and link commands.
- Out of scope: unrelated refactors not required for "Restore Calc hyperlink query state and keyboard travel".

## Plan

Reproduce inconsistent Internet state and focus on existing Mail and Document pages. Use the CUI preference and shared modal controls, keep drafts intact across page changes, verify insertion and return to the grid.

## Verify Steps

Compare pinned CUI Hyperlink pages and VCL. Check session query state after cancellation, compact layout, focus cycling, field shortcuts and acceptance. Run targeted Calc tests, Chrome, build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

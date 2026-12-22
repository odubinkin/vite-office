---
id: "202612220622-FG709K"
title: "Match Calc soft-wrapped in-cell keyboard navigation"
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
  updated_at: "2026-12-22T06:22:39.655Z"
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
    body: "Start: compare Calc soft-wrap caret movement with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:22:40.015Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc soft-wrap caret movement with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:22:40.015Z"
doc_updated_by: "CODER"
description: "Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface."
sections:
  Summary: |-
    Match Calc soft-wrapped in-cell keyboard navigation

    Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.
  Scope: |-
    - In scope: Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.
    - Out of scope: unrelated refactors not required for "Match Calc soft-wrapped in-cell keyboard navigation".
  Plan: "Reproduce arrow and Home/End mismatches on soft wraps, match EditEngine line movement and selection, preserve hard breaks, file and dialog behavior."
  Verify Steps: "Trace EditEngine visual line movement. Run focused Chrome wrapped line checks, adjacent targeted Calc input tests, lint, types and whitespace."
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

Match Calc soft-wrapped in-cell keyboard navigation

Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.

## Scope

- In scope: Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.
- Out of scope: unrelated refactors not required for "Match Calc soft-wrapped in-cell keyboard navigation".

## Plan

Reproduce arrow and Home/End mismatches on soft wraps, match EditEngine line movement and selection, preserve hard breaks, file and dialog behavior.

## Verify Steps

Trace EditEngine visual line movement. Run focused Chrome wrapped line checks, adjacent targeted Calc input tests, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

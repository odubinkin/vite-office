---
id: "202701011401-QZ6FG2"
title: "Audit Calc merged cells crossing pane dividers"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T14:01:45.046Z"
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
    body: "Start: Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences."
events:
  -
    type: "status"
    at: "2027-01-01T14:01:45.404Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences."
doc_version: 3
doc_updated_at: "2027-01-01T14:01:45.404Z"
doc_updated_by: "CODER"
description: "Verify cells spanning freeze dividers before and after scroll. Compare visible segments and mouse targets with pinned pane geometry and correct demonstrated differences."
sections:
  Summary: |-
    Audit Calc merged cells crossing pane dividers

    Verify cells spanning freeze dividers before and after scroll. Compare visible segments and mouse targets with pinned pane geometry and correct demonstrated differences.
  Scope: "Existing Calc merged cell rendering and hit testing at the intersection of horizontal and vertical freeze dividers."
  Plan: "Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences."
  Verify Steps: "Compare native pane geometry, covered hits and cursor painting. Targeted Chrome, Vitest, Vite, scoped TypeScript, lint, format and diff checks."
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

Audit Calc merged cells crossing pane dividers

Verify cells spanning freeze dividers before and after scroll. Compare visible segments and mouse targets with pinned pane geometry and correct demonstrated differences.

## Scope

Existing Calc merged cell rendering and hit testing at the intersection of horizontal and vertical freeze dividers.

## Plan

Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences.

## Verify Steps

Compare native pane geometry, covered hits and cursor painting. Targeted Chrome, Vitest, Vite, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

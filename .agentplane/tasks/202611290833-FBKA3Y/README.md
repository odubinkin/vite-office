---
id: "202611290833-FBKA3Y"
title: "Connect Calc ranked and color filter criteria"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "filter"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T08:33:56.190Z"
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
    body: "Start: activate original Calc rank and filter color criteria in the grid popup and Standard Filter."
events:
  -
    type: "status"
    at: "2026-11-29T08:33:56.554Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: activate original Calc rank and filter color criteria in the grid popup and Standard Filter."
doc_version: 3
doc_updated_at: "2026-11-29T08:33:56.554Z"
doc_updated_by: "CODER"
description: "Apply original ranked and text/background color predicates through native query history. Enable Top/Bottom 10 and Filter by Color in the AutoFilter popup and ranked and color controls in the Standard Filter dialog. Preserve ODS descriptors and verify affected modules only."
sections:
  Summary: |-
    Connect Calc ranked and color filter criteria

    Apply original ranked and text/background color predicates through native query history. Enable Top/Bottom 10 and Filter by Color in the AutoFilter popup and ranked and color controls in the Standard Filter dialog. Preserve ODS descriptors and verify affected modules only.
  Scope: "Port native query rank threshold preparation and concrete cell font and background criteria. Connect existing ODS typed properties to the native AutoFilter submenu, including selected color toggle and top/bottom ten, and Standard Filter operators, including percentages and source colors. Preserve query history and criteria reloading. Scope is in-place Calc filtering, its existing core style and query owners, browser filter workflows, affected tests and Calc parity records or upstream findings."
  Plan: "Resolve actual worksheet filter colors and native ranked numeric thresholds; share that evaluation across worksheet query and checklist; bind both filter surfaces and verify the in-place commands, Undo and ODS persistence."
  Verify Steps: "Confirm pinned table3, table5, queryevaluator and gridwin source. Verify top/bottom rank thresholds and ties, percentages including pinned bottom boundary, direct and conditional colors, automatic/no fill, color toggle, Standard Filter reopen, history and ODS. Run only affected cases with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance."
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

Connect Calc ranked and color filter criteria

Apply original ranked and text/background color predicates through native query history. Enable Top/Bottom 10 and Filter by Color in the AutoFilter popup and ranked and color controls in the Standard Filter dialog. Preserve ODS descriptors and verify affected modules only.

## Scope

Port native query rank threshold preparation and concrete cell font and background criteria. Connect existing ODS typed properties to the native AutoFilter submenu, including selected color toggle and top/bottom ten, and Standard Filter operators, including percentages and source colors. Preserve query history and criteria reloading. Scope is in-place Calc filtering, its existing core style and query owners, browser filter workflows, affected tests and Calc parity records or upstream findings.

## Plan

Resolve actual worksheet filter colors and native ranked numeric thresholds; share that evaluation across worksheet query and checklist; bind both filter surfaces and verify the in-place commands, Undo and ODS persistence.

## Verify Steps

Confirm pinned table3, table5, queryevaluator and gridwin source. Verify top/bottom rank thresholds and ties, percentages including pinned bottom boundary, direct and conditional colors, automatic/no fill, color toggle, Standard Filter reopen, history and ODS. Run only affected cases with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

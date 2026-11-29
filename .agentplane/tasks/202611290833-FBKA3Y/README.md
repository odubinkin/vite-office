---
id: "202611290833-FBKA3Y"
title: "Connect Calc ranked and color filter criteria"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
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
doc_updated_at: "2026-11-29T08:42:32.272Z"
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
  Findings: |-
    AutoFilter now exposes the original Top 10 and Bottom 10 actions and the fill and font filter menu sections. Standard Filter accepts original ranked counts and percentages as well as typed font and background colors. Worksheet colors use the native pattern and conditional style, first conditional format's last applicable scale, numeric formatter color and automatic values. The ranked evaluation prepares inclusive thresholds without altering document order or the retained database descriptors. Both surfaces use the same row visibility, database query history and existing ODS transport.

    CALC-915 records the pinned Bottom Percent inclusive index and CALC-916 records the Standard Filter RGB conversion of automatic choices. Both are reproduced. Sorting by color, date grouping and copying filter output remain separate owners. Only affected Calc modules were tested.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-sheet-protection,calc-workbench,calc-color}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/fillinfo,tool/lookup-formula}.test.ts
      Result: pass. Evidence: 44 tests in 10 files. Scope: ranked and color queries and both user surfaces, protected sheet and existing document, style, lookup and descriptor owners.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 12 authored source files passed scoped JSDoc, 11 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.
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

AutoFilter now exposes the original Top 10 and Bottom 10 actions and the fill and font filter menu sections. Standard Filter accepts original ranked counts and percentages as well as typed font and background colors. Worksheet colors use the native pattern and conditional style, first conditional format's last applicable scale, numeric formatter color and automatic values. The ranked evaluation prepares inclusive thresholds without altering document order or the retained database descriptors. Both surfaces use the same row visibility, database query history and existing ODS transport.

CALC-915 records the pinned Bottom Percent inclusive index and CALC-916 records the Standard Filter RGB conversion of automatic choices. Both are reproduced. Sorting by color, date grouping and copying filter output remain separate owners. Only affected Calc modules were tested.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-sheet-protection,calc-workbench,calc-color}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/fillinfo,tool/lookup-formula}.test.ts
  Result: pass. Evidence: 44 tests in 10 files. Scope: ranked and color queries and both user surfaces, protected sheet and existing document, style, lookup and descriptor owners.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 12 authored source files passed scoped JSDoc, 11 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.

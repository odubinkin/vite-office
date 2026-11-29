---
id: "202611290845-92Q80B"
title: "Connect Calc date AutoFilter hierarchy and persisted day predicates"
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
  updated_at: "2026-11-29T08:45:50.101Z"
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
    body: "Start: connect native date grouping and represented date-only comparison with Calc filtering and ODS."
events:
  -
    type: "status"
    at: "2026-11-29T08:45:50.603Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native date grouping and represented date-only comparison with Calc filtering and ODS."
doc_version: 3
doc_updated_at: "2026-11-29T08:55:47.191Z"
doc_updated_by: "CODER"
description: "Bind native date-only year/month/day group selection, localized month search and day predicates to original Calc query descriptors, numeric date-time leaves, worksheet history and ODS. Verify only affected modules."
sections:
  Summary: |-
    Connect Calc date AutoFilter hierarchy and persisted day predicates

    Bind native date-only year/month/day group selection, localized month search and day predicates to original Calc query descriptors, numeric date-time leaves, worksheet history and ODS. Verify only affected modules.
  Scope: "Activate original Calc date-only hierarchy in AutoFilter, selection and search, mixed numeric/date/date-time entries, ISO condition preservation and evaluation using the document null date and number format type. Reuse native query history and workbook filter descriptors in AutoFilter and Standard Filter. Scope covers affected Calc core query and checklist, browser filter workflow, tests and Calc parity records or upstream findings."
  Plan: "Port date format classification and input for original date predicates. Construct date year/month/day groups for the browser checklist with original bulk and per-leaf selection. Verify date and date-time visibility, mixed values, ODS round trip and Undo."
  Verify Steps: "Read pinned column3, table3, queryevaluator, gridwin and checklistmenu. Verify year/month/day selection, active and mixed states, localized month search, date-only versus date-time numeric evaluation, null date, saved ODS predicates, Standard Filter reopen and filter history. Run only affected tests with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, size, routing, Calc inventory and changed provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    The Calc AutoFilter distinguishes plain values, date-only cells and date-time cells using the worksheet's original number format type. Date-only members are grouped by year, localized month and day and use the actual document null date. Date-time members remain flat, carry their native ISO date-time spelling and store the full numeric value. Search matches original day ISO spelling and the localized month label. Branches and leaves share the existing checked-value, availability and Only/Hide behavior.

    Worksheet queries prepare date operands using the original number formatter. A day comparison drops the fractional portion only for date-only candidate formats. ODS retains original date operand spelling and type, and the existing filter history and Standard Filter edit the same descriptor. The browser uses focusable disclosure buttons and native tri-state checkboxes. The represented calendar dates rely on the existing number formatter and workbook locale services.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/clipboard-resources,tool/lookup-formula}.test.ts
      Result: pass. Evidence: 49 tests in 8 files. Scope: date hierarchy, month search, custom null date, date-time and typed day selection, editing in Standard Filter, ODS and related query or formatter owners.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 10 authored source files passed scoped JSDoc, 9 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.
id_source: "generated"
---
## Summary

Connect Calc date AutoFilter hierarchy and persisted day predicates

Bind native date-only year/month/day group selection, localized month search and day predicates to original Calc query descriptors, numeric date-time leaves, worksheet history and ODS. Verify only affected modules.

## Scope

Activate original Calc date-only hierarchy in AutoFilter, selection and search, mixed numeric/date/date-time entries, ISO condition preservation and evaluation using the document null date and number format type. Reuse native query history and workbook filter descriptors in AutoFilter and Standard Filter. Scope covers affected Calc core query and checklist, browser filter workflow, tests and Calc parity records or upstream findings.

## Plan

Port date format classification and input for original date predicates. Construct date year/month/day groups for the browser checklist with original bulk and per-leaf selection. Verify date and date-time visibility, mixed values, ODS round trip and Undo.

## Verify Steps

Read pinned column3, table3, queryevaluator, gridwin and checklistmenu. Verify year/month/day selection, active and mixed states, localized month search, date-only versus date-time numeric evaluation, null date, saved ODS predicates, Standard Filter reopen and filter history. Run only affected tests with one worker and Office types, scoped ESLint/format/JSDoc, dependencies, size, routing, Calc inventory and changed provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The Calc AutoFilter distinguishes plain values, date-only cells and date-time cells using the worksheet's original number format type. Date-only members are grouped by year, localized month and day and use the actual document null date. Date-time members remain flat, carry their native ISO date-time spelling and store the full numeric value. Search matches original day ISO spelling and the localized month label. Branches and leaves share the existing checked-value, availability and Only/Hide behavior.

Worksheet queries prepare date operands using the original number formatter. A day comparison drops the fractional portion only for date-only candidate formats. ODS retains original date operand spelling and type, and the existing filter history and Standard Filter edit the same descriptor. The browser uses focusable disclosure buttons and native tri-state checkboxes. The represented calendar dates rely on the existing number formatter and workbook locale services.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-autofilter,calc-database-range,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,data/clipboard-resources,tool/lookup-formula}.test.ts
  Result: pass. Evidence: 49 tests in 8 files. Scope: date hierarchy, month search, custom null date, date-time and typed day selection, editing in Standard Filter, ODS and related query or formatter owners.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 10 authored source files passed scoped JSDoc, 9 provenance records checked, zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.

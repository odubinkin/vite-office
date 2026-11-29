---
id: "202611290952-PQKHR6"
title: "Connect Calc conditional-format overlap routing and typed presets"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "conditional-format"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:52:49.623Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T09:52:59.530Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:00:59.933Z"
doc_updated_by: "CODER"
description: "Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables."
sections:
  Summary: |-
    Connect Calc conditional-format overlap routing and typed presets

    Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables.
  Scope: "Conditional-format selection and overlap routing, original Yes/No question, parameterized Color Scale, Data Bar and Icon Set UNO dispatch with native themes, integration into current sheet dialogs and document history, focused tests and parity registry. Record any newly found source quirks."
  Plan: "Port ScCellShell selection and preset tables, use the live conditional-format descriptor and document replacement history, wire the native question and manager, and adapt upstream tests. Preserve the existing direct menu resource."
  Verify Steps: "Verify exact matching range, overlapping single and multiple existing formats, No accepting a new overlapping range, dismissal, tdf164722 after Undo, and signed native preset arguments and rule data. Run affected conditional-format, workbench, ODS and core tests with one worker, Office typecheck, scoped ESLint Prettier and JSDoc, dependency and file size checks, policy routing and Calc inventory and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Calc resolves live rule groups using the active cell's original conditional keys. An exact selection opens that format directly. When the active cell has formatting but its selection differs, Yes opens the existing rule or the manager for multiple groups, and No stages a new rule for the current selection. The original Undo operation removes the rule's live indices so reopening a Color Scale behaves as tested in tdf164722.

    The three parameterized UNO slots accept the signed IconSet property and use the original preset tables, threshold construction, and conditional format replacement history. The pinned toolbar XML keeps its direct dialog commands. CALC-920 records the original empty replacement for unknown scale/bar themes and CALC-921 records the non-Yes overlap response. The tests cover the adapted source regression, exact selection, both overlap branches, dismissal, signed limits, Undo and ODS.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
      Result: pass. Evidence: 66 tests in 10 files. Scope: original browser workflows, copy and conditional rules, ODS and XLSX readers. The overlap and typed preset tests were also rerun after the accessible description ID and theme index lookup refinements.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint, Prettier, JSDoc, provenance and semantics, git diff --check.
      Result: pass. Evidence: 8 authored sources passed scoped JSDoc, 7 runtime owners passed provenance, and Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc conditional-format overlap routing and typed presets

Port ScCellShell conditional-format range discovery, overlap question and direct parameterized rule application with native tables.

## Scope

Conditional-format selection and overlap routing, original Yes/No question, parameterized Color Scale, Data Bar and Icon Set UNO dispatch with native themes, integration into current sheet dialogs and document history, focused tests and parity registry. Record any newly found source quirks.

## Plan

Port ScCellShell selection and preset tables, use the live conditional-format descriptor and document replacement history, wire the native question and manager, and adapt upstream tests. Preserve the existing direct menu resource.

## Verify Steps

Verify exact matching range, overlapping single and multiple existing formats, No accepting a new overlapping range, dismissal, tdf164722 after Undo, and signed native preset arguments and rule data. Run affected conditional-format, workbench, ODS and core tests with one worker, Office typecheck, scoped ESLint Prettier and JSDoc, dependency and file size checks, policy routing and Calc inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Calc resolves live rule groups using the active cell's original conditional keys. An exact selection opens that format directly. When the active cell has formatting but its selection differs, Yes opens the existing rule or the manager for multiple groups, and No stages a new rule for the current selection. The original Undo operation removes the rule's live indices so reopening a Color Scale behaves as tested in tdf164722.

The three parameterized UNO slots accept the signed IconSet property and use the original preset tables, threshold construction, and conditional format replacement history. The pinned toolbar XML keeps its direct dialog commands. CALC-920 records the original empty replacement for unknown scale/bar themes and CALC-921 records the non-Yes overlap response. The tests cover the adapted source regression, exact selection, both overlap branches, dismissal, signed limits, Undo and ODS.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
  Result: pass. Evidence: 66 tests in 10 files. Scope: original browser workflows, copy and conditional rules, ODS and XLSX readers. The overlap and typed preset tests were also rerun after the accessible description ID and theme index lookup refinements.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint, Prettier, JSDoc, provenance and semantics, git diff --check.
  Result: pass. Evidence: 8 authored sources passed scoped JSDoc, 7 runtime owners passed provenance, and Calc inventory reported zero semantic violations.

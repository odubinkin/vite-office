---
id: "202611291006-J83ZS0"
title: "Connect saved Calc scenarios to grid frames and selection history"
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
  - "scenarios"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:06:19.677Z"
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
    at: "2026-11-29T10:06:30.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:20:08.213Z"
doc_updated_by: "CODER"
description: "Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo."
sections:
  Summary: |-
    Connect saved Calc scenarios to grid frames and selection history

    Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo.
  Scope: "Apply saved contiguous scenario sheets, original marked ranges, editable-destination checks, two-way write-back, range frame and selector, SelectScenario slot and Undo/Redo. Preserve current file and scenario metadata ownership. Include affected tests, registry, source findings. Scenario creation and modification dialogs are a separate workflow."
  Plan: "Reuse original scenario marks and copy owners, port ScDocument::CopyScenario and ScDocShell::UseScenario with history, and expose native range selector in each applicable grid pane. Keep existing file policies."
  Verify Steps: "Mount scenario metadata from ODS, verify native visible frames and names, switch one-way and two-way scenarios, active flags, note/value/formula contents, protection, marks, Undo/Redo and ODS reopening. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependency and size gates, routing, Calc registry and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    The base sheet draws the original union of Show Frame scenario ranges, names the active scheme and offers only intersecting scenario sheets from its contiguous group. SelectScenario accepts the original Name property, produces the original name/comment/protection list, and returns the typed name item. Protection is evaluated over the incoming scenario marks before any copy-back begins.

    CopyScenario updates overlapping active scenarios in workbook order, performs TwoWay write-back, and copies marked values, formulas and notes with existing column clone and reference owners. Undo captures the affected contents and original scenario metadata in a native Undo document and restores the base sheet and block mode. Redo runs the original scenario operation. CALC-922 records the native reverse-copy extra allocation and the sheet-boundary guard. The original scenarios.py B1:B4 selection and A1/B1 scenario names are represented as a saved ODS fixture here. Its creation dialog belongs to the separate scenario creation workflow.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-cell-notes}.test.ts src/sc/source/ui/view/{tabview3,paste-editability}.test.ts src/sc/source/core/data/{clipboard-attribute-copy,merge-cells,reference-protocol}.test.ts
      Result: pass. Evidence: 42 tests in 10 files. Scope: saved ODS scenario switching, formula/note copy and history, native protection, attribute and merge copy and view setup.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped Prettier, ESLint and JSDoc, provenance and semantics, git diff --check.
      Result: pass. Evidence: 15 authored sources passed scoped JSDoc, 14 runtime owners passed provenance and Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect saved Calc scenarios to grid frames and selection history

Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo.

## Scope

Apply saved contiguous scenario sheets, original marked ranges, editable-destination checks, two-way write-back, range frame and selector, SelectScenario slot and Undo/Redo. Preserve current file and scenario metadata ownership. Include affected tests, registry, source findings. Scenario creation and modification dialogs are a separate workflow.

## Plan

Reuse original scenario marks and copy owners, port ScDocument::CopyScenario and ScDocShell::UseScenario with history, and expose native range selector in each applicable grid pane. Keep existing file policies.

## Verify Steps

Mount scenario metadata from ODS, verify native visible frames and names, switch one-way and two-way scenarios, active flags, note/value/formula contents, protection, marks, Undo/Redo and ODS reopening. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependency and size gates, routing, Calc registry and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The base sheet draws the original union of Show Frame scenario ranges, names the active scheme and offers only intersecting scenario sheets from its contiguous group. SelectScenario accepts the original Name property, produces the original name/comment/protection list, and returns the typed name item. Protection is evaluated over the incoming scenario marks before any copy-back begins.

CopyScenario updates overlapping active scenarios in workbook order, performs TwoWay write-back, and copies marked values, formulas and notes with existing column clone and reference owners. Undo captures the affected contents and original scenario metadata in a native Undo document and restores the base sheet and block mode. Redo runs the original scenario operation. CALC-922 records the native reverse-copy extra allocation and the sheet-boundary guard. The original scenarios.py B1:B4 selection and A1/B1 scenario names are represented as a saved ODS fixture here. Its creation dialog belongs to the separate scenario creation workflow.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-cell-notes}.test.ts src/sc/source/ui/view/{tabview3,paste-editability}.test.ts src/sc/source/core/data/{clipboard-attribute-copy,merge-cells,reference-protocol}.test.ts
  Result: pass. Evidence: 42 tests in 10 files. Scope: saved ODS scenario switching, formula/note copy and history, native protection, attribute and merge copy and view setup.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped Prettier, ESLint and JSDoc, provenance and semantics, git diff --check.
  Result: pass. Evidence: 15 authored sources passed scoped JSDoc, 14 runtime owners passed provenance and Calc inventory reported zero semantic violations.

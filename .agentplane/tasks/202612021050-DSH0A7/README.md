---
id: "202612021050-DSH0A7"
title: "Connect Calc View options for worksheet window and visual aids"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612021033-8JDYH4"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:50:21.658Z"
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
    body: "Start: connect the worksheet window and visual aids groups to existing Calc options."
events:
  -
    type: "status"
    at: "2026-12-02T10:50:22.240Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the worksheet window and visual aids groups to existing Calc options."
doc_version: 3
doc_updated_at: "2026-12-02T10:56:29.390Z"
doc_updated_by: "CODER"
description: "Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership."
sections:
  Summary: |-
    Connect Calc View options for worksheet window and visual aids

    Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
  Scope: |-
    - In scope: Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
    - Out of scope: unrelated refactors not required for "Connect Calc View options for worksheet window and visual aids".
  Plan: "Use ScTpViewItem and ScViewOptions for source Window and Visual Aids controls, cell surface CSS rendering, and native profile versus ODF property ownership. Extend Calc workflow/profile adapters and Worker record fields as needed. Port focused source-driven tests and register provenance for affected modules."
  Verify Steps: "Confirm native tpview groups, grid selector mapping, saved/accepted/reset lifecycle and layout flags. Mount Calc Options to exercise real grid mode, headers, tabs, outline, page breaks, scrollbars and pointer, and check native ODF view flags and profile fallback through Worker/session boundaries. Run only affected options, view/render and ODS tests plus office typecheck and scoped repository/registry checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{options,view-options,page-breaks,outline-window,pane-commands,color,boundary-controls}.test.tsx src/sc/source/ui/view/view-options.test.ts src/sc/source/filter/xml/ods-document-configuration.test.ts src/sc/browser/filter/xml/ods-worker-boundaries.test.ts`
    - Result: pass.
    - Evidence: 51 passed in 10 files. The mounted View test verifies source group order and grid choices, staged edits and reset, headers, sheet tabs and grid paint, then exercises real ODS reopen, Worker transfer and application profile reload.
    - Scope: Calc options, sheet rendering, pane commands, border and color behavior, and ODS serialization.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/ui/view/viewdata.settings.test.ts -t "uses the interactive Excel grid defaults"`
    - Result: pass.
    - Evidence: The existing port of `test_tdf126541_GridVisibilityImportXlsx` passed. Fourteen unrelated cases were excluded by the selector.
    - Scope: Native distinction between imported global grid visibility and per-sheet XLSX visibility.

    - Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped Prettier, ESLint and JSDoc, and Calc registry and scoped provenance/semantics checks.
    - Result: pass.
    - Evidence: Calc registry reports zero semantic violations. Eleven runtime owner records have validated source provenance, and 12 authored code files pass scoped JSDoc.
    - Scope: Changed code, browser CSS, documentation and registry records.

    The initial Calc run reported missing View page imports. The source imports were fixed and all affected tests were rerun. CALC-940 describes the pinned source's highlighting toggle fall-through into the formula-display flag. Those highlighting controls remain outside this slice. The browser crosshair represents the themed pointer. Independent scrollbar styling uses the WebKit scrollbar API and both axes can be hidden together with the standard property.

    - Skipped: Full workspace suite.
    - Reason: User directs affected tests only because a full run overloads the workstation.
    - Risk: The verification excludes unrelated suites.
    - Approval: Active goal instructions.
id_source: "generated"
---
## Summary

Connect Calc View options for worksheet window and visual aids

Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.

## Scope

- In scope: Extend the native Calc View page with existing sheet window and visual aide owners. Wire header, sheet tabs, outline, scrollbars, page breaks, pointer and grid modes to actual worksheet rendering, with native draft and persistence ownership.
- Out of scope: unrelated refactors not required for "Connect Calc View options for worksheet window and visual aids".

## Plan

Use ScTpViewItem and ScViewOptions for source Window and Visual Aids controls, cell surface CSS rendering, and native profile versus ODF property ownership. Extend Calc workflow/profile adapters and Worker record fields as needed. Port focused source-driven tests and register provenance for affected modules.

## Verify Steps

Confirm native tpview groups, grid selector mapping, saved/accepted/reset lifecycle and layout flags. Mount Calc Options to exercise real grid mode, headers, tabs, outline, page breaks, scrollbars and pointer, and check native ODF view flags and profile fallback through Worker/session boundaries. Run only affected options, view/render and ODS tests plus office typecheck and scoped repository/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: `cd apps/office && DEBUG_PRINT_LIMIT=800 ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{options,view-options,page-breaks,outline-window,pane-commands,color,boundary-controls}.test.tsx src/sc/source/ui/view/view-options.test.ts src/sc/source/filter/xml/ods-document-configuration.test.ts src/sc/browser/filter/xml/ods-worker-boundaries.test.ts`
- Result: pass.
- Evidence: 51 passed in 10 files. The mounted View test verifies source group order and grid choices, staged edits and reset, headers, sheet tabs and grid paint, then exercises real ODS reopen, Worker transfer and application profile reload.
- Scope: Calc options, sheet rendering, pane commands, border and color behavior, and ODS serialization.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/source/ui/view/viewdata.settings.test.ts -t "uses the interactive Excel grid defaults"`
- Result: pass.
- Evidence: The existing port of `test_tdf126541_GridVisibilityImportXlsx` passed. Fourteen unrelated cases were excluded by the selector.
- Scope: Native distinction between imported global grid visibility and per-sheet XLSX visibility.

- Command: `npm run typecheck --workspace @vite-office/office`, `git diff --check`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, scoped Prettier, ESLint and JSDoc, and Calc registry and scoped provenance/semantics checks.
- Result: pass.
- Evidence: Calc registry reports zero semantic violations. Eleven runtime owner records have validated source provenance, and 12 authored code files pass scoped JSDoc.
- Scope: Changed code, browser CSS, documentation and registry records.

The initial Calc run reported missing View page imports. The source imports were fixed and all affected tests were rerun. CALC-940 describes the pinned source's highlighting toggle fall-through into the formula-display flag. Those highlighting controls remain outside this slice. The browser crosshair represents the themed pointer. Independent scrollbar styling uses the WebKit scrollbar API and both axes can be hidden together with the standard property.

- Skipped: Full workspace suite.
- Reason: User directs affected tests only because a full run overloads the workstation.
- Risk: The verification excludes unrelated suites.
- Approval: Active goal instructions.

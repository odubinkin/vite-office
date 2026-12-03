---
id: "202612030423-VC4N43"
title: "Connect Calc matrix formula entry and history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T04:23:51.732Z"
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
    body: "Start: connect live matrix entry through the native input and worksheet operation."
events:
  -
    type: "status"
    at: "2026-12-03T04:23:52.176Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect live matrix entry through the native input and worksheet operation."
doc_version: 3
doc_updated_at: "2026-12-03T04:40:20.626Z"
doc_updated_by: "CODER"
description: "Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence."
sections:
  Summary: |-
    Connect Calc matrix formula entry and history

    Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.
  Scope: |-
    - In scope: Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc matrix formula entry and history".
  Plan: "Port the native matrix input mode, EnterMatrix view and document operation, live master and relative member insertion using existing formula owners, original initial spill handling, and block undo/redo/repeat. Connect the grid and formula line accelerator and test matrix conversion, grouping, protection, ODS persistence and ordinary input."
  Verify Steps: |-
    1. Run targeted matrix entry, formula, keyboard, input validation and ODS tests.
    2. Exercise grid and input-line matrix entry, inferred area and undo in local Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size and scoped provenance/registry checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-entry,calc-matrix-selection}.test.tsx src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/ui/view/paste-editability.test.ts src/sc/source/core/data/clipboard-undo-copy.test.ts --testTimeout=90000 --maxWorkers=2.
      Result: pass. Covers source initial spill cases, explicit marks, unmodified ordinary formula conversion, array members, grouped sheets and history, clipboard copy contracts, and ODS round-trip.
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-workbench.test.tsx --testTimeout=90000 --maxWorkers=1.
      Result: pass. Covers existing worksheet input, validation, mounted formula editor, history and keyboard paths.
    - Command: Start local Vite on 127.0.0.1:4178 and open /calc in Chromium. Enter B1:B3 values 10, 20, 30, commit an array from the inline cell, undo it, and repeat from the formula line. Enter a second formula into a blocked range.
      Result: pass. A1:A3 and D1:D3 received the source values, undo cleared the first array, and the blocked F1 cell displayed #SPILL! with the value 77 retained in F2.
    - Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped registry and provenance checks, and git diff --check.
      Result: pass. The capability and production provenance were verified against the pinned source.
    - CALC-968 and CALC-969 retain source active-tab grouped history and the distinct initial-entry and redo spill arguments. Static Ctrl+Shift+Enter input is covered. Runtime dynamic resizing and automatic re-expansion after removal of a blocker remain separate engine responsibilities.
id_source: "generated"
---
## Summary

Connect Calc matrix formula entry and history

Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.

## Scope

- In scope: Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.
- Out of scope: unrelated refactors not required for "Connect Calc matrix formula entry and history".

## Plan

Port the native matrix input mode, EnterMatrix view and document operation, live master and relative member insertion using existing formula owners, original initial spill handling, and block undo/redo/repeat. Connect the grid and formula line accelerator and test matrix conversion, grouping, protection, ODS persistence and ordinary input.

## Verify Steps

1. Run targeted matrix entry, formula, keyboard, input validation and ODS tests.
2. Exercise grid and input-line matrix entry, inferred area and undo in local Chromium.
3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size and scoped provenance/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-entry,calc-matrix-selection}.test.tsx src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/ui/view/paste-editability.test.ts src/sc/source/core/data/clipboard-undo-copy.test.ts --testTimeout=90000 --maxWorkers=2.
  Result: pass. Covers source initial spill cases, explicit marks, unmodified ordinary formula conversion, array members, grouped sheets and history, clipboard copy contracts, and ODS round-trip.
- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-workbench.test.tsx --testTimeout=90000 --maxWorkers=1.
  Result: pass. Covers existing worksheet input, validation, mounted formula editor, history and keyboard paths.
- Command: Start local Vite on 127.0.0.1:4178 and open /calc in Chromium. Enter B1:B3 values 10, 20, 30, commit an array from the inline cell, undo it, and repeat from the formula line. Enter a second formula into a blocked range.
  Result: pass. A1:A3 and D1:D3 received the source values, undo cleared the first array, and the blocked F1 cell displayed #SPILL! with the value 77 retained in F2.
- Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped registry and provenance checks, and git diff --check.
  Result: pass. The capability and production provenance were verified against the pinned source.
- CALC-968 and CALC-969 retain source active-tab grouped history and the distinct initial-entry and redo spill arguments. Static Ctrl+Shift+Enter input is covered. Runtime dynamic resizing and automatic re-expansion after removal of a blocker remain separate engine responsibilities.

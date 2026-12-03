---
id: "202612030408-95K4KN"
title: "Connect Calc array formula selection and matrix edit boundaries"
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
  updated_at: "2026-12-03T04:08:23.452Z"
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
    body: "Start: connect original Calc matrix selection and complete-array edit guards."
events:
  -
    type: "status"
    at: "2026-12-03T04:08:24.665Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Calc matrix selection and complete-array edit guards."
doc_version: 3
doc_updated_at: "2026-12-03T04:20:04.436Z"
doc_updated_by: "CODER"
description: "Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas."
sections:
  Summary: |-
    Connect Calc array formula selection and matrix edit boundaries

    Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
  Scope: |-
    - In scope: Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
    - Out of scope: unrelated refactors not required for "Connect Calc array formula selection and matrix edit boundaries".
  Plan: "Port original matrix range and edge recovery, complete block and marked range edit guards, and the native Calc matrix-fragment error. Connect Select Array Formula through the original slot, generated Edit menu and shortcut, preserving the cursor and worksheet state. Verify normal and malformed imported matrices and existing core and browser editing routes."
  Verify Steps: |-
    1. Run focused Calc matrix, reference and format-protection tests and related paste/edit/selection tests.
    2. Exercise menu and shortcut against an imported matrix in local Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size, and scoped registry evidence.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-selection,calc-deselect-bindings}.test.tsx src/sc/source/ui/view/{paste-editability,format-boundaries}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/core/data/clipboard-copy.test.ts --maxWorkers=2.
      Result: pass. 37 tests in six Calc files cover source matrix range collapse, legacy size recovery, rectangular and marked fragments, format editability, whole-array deletion and restoration, ODS fixtures, and scalar clipboard boundaries. The final request change was rechecked with the matrix selection integration file.
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/framework/browser/accelerators/keymapping.test.ts --maxWorkers=1.
      Result: pass. Verifies the shared VCL divide accelerator identifier.
    - Command: Start local Vite on loopback port 4178 and open /calc in Chromium. Open the pinned matrix.ods with the normal Calc File workflow, select Tabelle1 and click B3. Invoke Edit > Select > Select Array Formula, then repeat with Ctrl+/.
      Result: pass. Both paths mark B1 through B10, leave A3 outside, and retain B3 as the active cell.
    - Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped registry checks, and git diff --check.
      Result: pass. Registered and validated 16 production records and a capability record at the pinned baseline.
    - Source marked-selection block traversal retains the starting offset while advancing its logical row. The resulting difference from rectangular fragment checks is documented in CALC-967. Browser matrix creation by keyboard and direct single-cell writes over a dynamic spill retain their separate input contracts and are outside this task.
id_source: "generated"
---
## Summary

Connect Calc array formula selection and matrix edit boundaries

Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.

## Scope

- In scope: Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
- Out of scope: unrelated refactors not required for "Connect Calc array formula selection and matrix edit boundaries".

## Plan

Port original matrix range and edge recovery, complete block and marked range edit guards, and the native Calc matrix-fragment error. Connect Select Array Formula through the original slot, generated Edit menu and shortcut, preserving the cursor and worksheet state. Verify normal and malformed imported matrices and existing core and browser editing routes.

## Verify Steps

1. Run focused Calc matrix, reference and format-protection tests and related paste/edit/selection tests.
2. Exercise menu and shortcut against an imported matrix in local Chromium.
3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size, and scoped registry evidence.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-selection,calc-deselect-bindings}.test.tsx src/sc/source/ui/view/{paste-editability,format-boundaries}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/core/data/clipboard-copy.test.ts --maxWorkers=2.
  Result: pass. 37 tests in six Calc files cover source matrix range collapse, legacy size recovery, rectangular and marked fragments, format editability, whole-array deletion and restoration, ODS fixtures, and scalar clipboard boundaries. The final request change was rechecked with the matrix selection integration file.
- Command: From apps/office, ../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/framework/browser/accelerators/keymapping.test.ts --maxWorkers=1.
  Result: pass. Verifies the shared VCL divide accelerator identifier.
- Command: Start local Vite on loopback port 4178 and open /calc in Chromium. Open the pinned matrix.ods with the normal Calc File workflow, select Tabelle1 and click B3. Invoke Edit > Select > Select Array Formula, then repeat with Ctrl+/.
  Result: pass. Both paths mark B1 through B10, leave A3 outside, and retain B3 as the active cell.
- Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped registry checks, and git diff --check.
  Result: pass. Registered and validated 16 production records and a capability record at the pinned baseline.
- Source marked-selection block traversal retains the starting offset while advancing its logical row. The resulting difference from rectangular fragment checks is documented in CALC-967. Browser matrix creation by keyboard and direct single-cell writes over a dynamic spill retain their separate input contracts and are outside this task.

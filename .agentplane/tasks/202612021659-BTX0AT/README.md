---
id: "202612021659-BTX0AT"
title: "Wire native Calc Unicode notation in cell editing"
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
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run scoped Calc and Unicode tests, office typecheck, module boundaries, Chromium edit flow and provenance checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:59:18.393Z"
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
    body: "Start: Port source Unicode notation, connect the active edit shell and verify both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-02T16:59:18.783Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Port source Unicode notation, connect the active edit shell and verify both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-02T17:07:30.893Z"
doc_updated_by: "CODER"
description: "Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior."
sections:
  Summary: |-
    Wire native Calc Unicode notation in cell editing

    Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.
  Scope: |-
    - In scope: Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.
    - Out of scope: unrelated refactors not required for "Wire native Calc Unicode notation in cell editing".
  Plan: "Port ToggleUnicodeCodepoint from i18nutil including backward UTF-16 parsing and source validation. Bind SID_UNICODE_NOTATION_TOGGLE in Calc EditShell using the original English global accelerators and native Rich EditEngine selection. Verify both edit surfaces, upstream regressions, source selection quirks, and native document undo."
  Verify Steps: |-
    1. Run the scoped Calc Unicode, character-map, field, and clipboard tests plus shared Unicode utility tests. Confirm pinned notation regressions, cell and input-line selection, rich field preservation, document undo and shell gating.
    2. Run the office typecheck and targeted ESLint, formatting, provenance, semantic parity, module boundary and file size checks.
    3. Verify the platform shortcut in Chromium and record the source paths, checks and any retained upstream quirks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From `apps/office`, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-unicode-notation.test.tsx src/sc/browser/presentation/calc-insert-field.test.tsx src/sc/browser/presentation/calc-character-map.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx --maxWorkers=2`.
      Result: pass. Evidence: 31 cases across six files. Scope: both edit surfaces, source shell admission, platform shortcuts, fields, undo and edit regressions. Initial mounted assertion held a detached scalar input after the editor projected the native engine. The test now queries the active surface after replacement, as confirmed in Chromium.
    - Command: From `apps/office`, `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/i18nutil/source/utility/unicode-notation.test.ts src/i18nutil/source/utility/scriptclass.test.ts src/i18nutil/source/utility/unicodeescape.test.ts src/i18nutil/source/utility/scriptchangescanner.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 51 cases across four files. Scope: the seven pinned `testUnicodeNotationToggle` assertions and native scanner edge cases, shared Unicode classification and escape behavior.
    - Command: `npm run typecheck --workspace @vite-office/office`, `xargs node_modules/.bin/prettier --check < output/calc-next/BTX0AT-paths.txt`, `xargs node_modules/.bin/eslint < output/calc-next/BTX0AT-paths.txt`, `git diff --check`, `node scripts/check-module-boundaries.mjs`, and `node scripts/check-file-size.mjs`.
      Result: pass. Evidence: 10 scoped source files, 3497 module sources, 25468 relative imports checked and 6717 authored files scanned for size. Scope: production, tests and module boundaries.
    - Command: `node_modules/.bin/tsx output/calc-next/BTX0AT-provenance.ts`, `node_modules/.bin/tsx output/calc-next/BTX0AT-semantics.ts`, and `node output/calc-next/BTX0AT-jsdoc.mjs`.
      Result: pass. Evidence: four mapped and four browser-adaptation records and ten documented local files. Scope: scoped evidence and symbol validation at LibreOffice pin `9bc445578031`.
    - Command: `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` plus Playwright Chromium at `/calc`, double-clicking A1, pressing `Meta+Alt+x` twice after selecting the notation, then toggling in the input line and committing with Enter.
      Result: pass. Evidence: `left U+1f600 right` and `left 😀 right` tracked the selected replacement on both surfaces. Selecting A1 after commit reads `left 😀 right` in the input line. Scope: actual macOS accelerator in Chromium. Linux/Windows Alt+X is covered in the mounted tests.
    - Pinned source behavior preserved and documented under CALC-960 and CALC-961. The implementation follows the current English UI accelerator resources.
id_source: "generated"
---
## Summary

Wire native Calc Unicode notation in cell editing

Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.

## Scope

- In scope: Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.
- Out of scope: unrelated refactors not required for "Wire native Calc Unicode notation in cell editing".

## Plan

Port ToggleUnicodeCodepoint from i18nutil including backward UTF-16 parsing and source validation. Bind SID_UNICODE_NOTATION_TOGGLE in Calc EditShell using the original English global accelerators and native Rich EditEngine selection. Verify both edit surfaces, upstream regressions, source selection quirks, and native document undo.

## Verify Steps

1. Run the scoped Calc Unicode, character-map, field, and clipboard tests plus shared Unicode utility tests. Confirm pinned notation regressions, cell and input-line selection, rich field preservation, document undo and shell gating.
2. Run the office typecheck and targeted ESLint, formatting, provenance, semantic parity, module boundary and file size checks.
3. Verify the platform shortcut in Chromium and record the source paths, checks and any retained upstream quirks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From `apps/office`, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-unicode-notation.test.tsx src/sc/browser/presentation/calc-insert-field.test.tsx src/sc/browser/presentation/calc-character-map.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx --maxWorkers=2`.
  Result: pass. Evidence: 31 cases across six files. Scope: both edit surfaces, source shell admission, platform shortcuts, fields, undo and edit regressions. Initial mounted assertion held a detached scalar input after the editor projected the native engine. The test now queries the active surface after replacement, as confirmed in Chromium.
- Command: From `apps/office`, `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/i18nutil/source/utility/unicode-notation.test.ts src/i18nutil/source/utility/scriptclass.test.ts src/i18nutil/source/utility/unicodeescape.test.ts src/i18nutil/source/utility/scriptchangescanner.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 51 cases across four files. Scope: the seven pinned `testUnicodeNotationToggle` assertions and native scanner edge cases, shared Unicode classification and escape behavior.
- Command: `npm run typecheck --workspace @vite-office/office`, `xargs node_modules/.bin/prettier --check < output/calc-next/BTX0AT-paths.txt`, `xargs node_modules/.bin/eslint < output/calc-next/BTX0AT-paths.txt`, `git diff --check`, `node scripts/check-module-boundaries.mjs`, and `node scripts/check-file-size.mjs`.
  Result: pass. Evidence: 10 scoped source files, 3497 module sources, 25468 relative imports checked and 6717 authored files scanned for size. Scope: production, tests and module boundaries.
- Command: `node_modules/.bin/tsx output/calc-next/BTX0AT-provenance.ts`, `node_modules/.bin/tsx output/calc-next/BTX0AT-semantics.ts`, and `node output/calc-next/BTX0AT-jsdoc.mjs`.
  Result: pass. Evidence: four mapped and four browser-adaptation records and ten documented local files. Scope: scoped evidence and symbol validation at LibreOffice pin `9bc445578031`.
- Command: `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` plus Playwright Chromium at `/calc`, double-clicking A1, pressing `Meta+Alt+x` twice after selecting the notation, then toggling in the input line and committing with Enter.
  Result: pass. Evidence: `left U+1f600 right` and `left 😀 right` tracked the selected replacement on both surfaces. Selecting A1 after commit reads `left 😀 right` in the input line. Scope: actual macOS accelerator in Chromium. Linux/Windows Alt+X is covered in the mounted tests.
- Pinned source behavior preserved and documented under CALC-960 and CALC-961. The implementation follows the current English UI accelerator resources.

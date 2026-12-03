---
id: "202612021659-BTX0AT"
title: "Wire native Calc Unicode notation in cell editing"
result_summary: "Connected the native Calc Unicode notation shortcut and shared scanner to both cell edit surfaces. Preserved pinned range and UTF-16 behavior and recorded CALC-960 and CALC-961."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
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
  state: "ok"
  updated_at: "2026-12-02T17:07:57.783Z"
  updated_by: "CODER"
  note: "82 focused scenarios across 10 files passed. Chromium verified reversible conversion and selected results on both edit surfaces, with A1 commit. Typecheck, scoped lint and formatting, module boundaries, file sizes, JSDoc, provenance and semantic inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T17:07:58.610Z"
  updated_by: "EVALUATOR"
  note: "Native Unicode notation slot and shared reverse scanner complete for both English Calc cell edit surfaces."
  evaluated_sha: "93fa1c706aa071faf0366ecd0729e6de2ae8e0bf"
  blueprint_digest: "11425fcc8d22d87f209bcf02cbc4470383f792f5aabc4cddf7f07e7fb978e5b8"
  evidence_refs:
    - ".agentplane/tasks/202612021659-BTX0AT/README.md"
    - ".agentplane/tasks/202612021659-BTX0AT/quality/20261202-170758610-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021659-BTX0AT/quality/20261202-170758610-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021659-BTX0AT/quality/20261202-170758610-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021659-BTX0AT/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-unicode-notation.test.tsx"
    - "apps/office/src/i18nutil/source/utility/unicode-notation.test.ts"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "Targeted tests, Chromium and module/registry checks confirm the approved source behavior. Scope retains original upstream quirks and English shortcut profile."
commit:
  hash: "93fa1c706aa071faf0366ecd0729e6de2ae8e0bf"
  message: "✨ BTX0AT calc: connect the native Unicode notation command"
comments:
  -
    author: "CODER"
    body: "Start: Port source Unicode notation, connect the active edit shell and verify both edit surfaces."
  -
    author: "CODER"
    body: "Verified: 82 focused Calc and Unicode cases, Chromium edit and commit, and repository checks."
events:
  -
    type: "status"
    at: "2026-12-02T16:59:18.783Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Port source Unicode notation, connect the active edit shell and verify both edit surfaces."
  -
    type: "verify"
    at: "2026-12-02T17:07:57.783Z"
    author: "CODER"
    state: "ok"
    note: "82 focused scenarios across 10 files passed. Chromium verified reversible conversion and selected results on both edit surfaces, with A1 commit. Typecheck, scoped lint and formatting, module boundaries, file sizes, JSDoc, provenance and semantic inventory passed."
  -
    type: "status"
    at: "2026-12-02T17:09:14.595Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 82 focused Calc and Unicode cases, Chromium edit and commit, and repository checks."
doc_version: 3
doc_updated_at: "2026-12-02T17:09:14.596Z"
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
    ### 2026-12-02T17:07:57.783Z — VERIFY — ok

    By: CODER

    Note: 82 focused scenarios across 10 files passed. Chromium verified reversible conversion and selected results on both edit surfaces, with A1 commit. Typecheck, scoped lint and formatting, module boundaries, file sizes, JSDoc, provenance and semantic inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T17:07:30.893Z, excerpt_hash=sha256:b048861b29645fdd99e8c296698602fc032c6deb3363f72eaaeee6840e39c9bf

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021659-BTX0AT/blueprint/resolved-snapshot.json
    - old_digest: 11425fcc8d22d87f209bcf02cbc4470383f792f5aabc4cddf7f07e7fb978e5b8
    - current_digest: 11425fcc8d22d87f209bcf02cbc4470383f792f5aabc4cddf7f07e7fb978e5b8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021659-BTX0AT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021659-BTX0AT
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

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

    - Observation: Pinned Calc and RTL quirks are tracked in CALC-960 and CALC-961.
      Impact: Paragraph-relative scanning can use the first paragraph at a later caret, and the converter accepts isolated UTF-16 surrogates.
      Resolution: Preserved the source behavior and added regression coverage.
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
### 2026-12-02T17:07:57.783Z — VERIFY — ok

By: CODER

Note: 82 focused scenarios across 10 files passed. Chromium verified reversible conversion and selected results on both edit surfaces, with A1 commit. Typecheck, scoped lint and formatting, module boundaries, file sizes, JSDoc, provenance and semantic inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T17:07:30.893Z, excerpt_hash=sha256:b048861b29645fdd99e8c296698602fc032c6deb3363f72eaaeee6840e39c9bf

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021659-BTX0AT/blueprint/resolved-snapshot.json
- old_digest: 11425fcc8d22d87f209bcf02cbc4470383f792f5aabc4cddf7f07e7fb978e5b8
- current_digest: 11425fcc8d22d87f209bcf02cbc4470383f792f5aabc4cddf7f07e7fb978e5b8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021659-BTX0AT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021659-BTX0AT
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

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

- Observation: Pinned Calc and RTL quirks are tracked in CALC-960 and CALC-961.
  Impact: Paragraph-relative scanning can use the first paragraph at a later caret, and the converter accepts isolated UTF-16 surrogates.
  Resolution: Preserved the source behavior and added regression coverage.

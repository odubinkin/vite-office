---
id: "202612021605-WBY6W8"
title: "Connect native Calc URL fields to hyperlink commands and dialog"
result_summary: "Connected Calc URL fields to the native edit popup, Hyperlink dialog, browser clipboard and worksheet navigation. Passed 46 Calc and 9 shared focused scenarios, Chromium and scoped static checks."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Vitest coverage for Calc hyperlink editing, cell command dialogs, clipboard and ODS rich text fields."
  - "Run scoped TypeScript and registry checks and verify the dialog and command flow in Chromium."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:05:58.812Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T16:23:06.203Z"
  updated_by: "CODER"
  note: "46 focused Calc scenarios and 9 shared scenarios passed, with a 13-scenario final replay. Chromium verified native edit-popup insertion, clipboard URL transfer and worksheet jump to C3. TypeScript, scoped source checks, module boundaries and 14 registry records passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T16:23:06.787Z"
  updated_by: "EVALUATOR"
  note: "Calc cell hyperlinks retain native EditEngine URL fields through dialog, edit clipboard, worksheet activation and ODS."
  evaluated_sha: "06e498a7d28e7e589349cbb3861dff5cdbe6ffd5"
  blueprint_digest: "e370926afbbc8cc89987532779123f6456bd4e08bfe1466e2e7040713af0ef31"
  evidence_refs:
    - ".agentplane/tasks/202612021605-WBY6W8/README.md"
    - ".agentplane/tasks/202612021605-WBY6W8/quality/20261202-162306787-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021605-WBY6W8/quality/20261202-162306787-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021605-WBY6W8/quality/20261202-162306787-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021605-WBY6W8/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-hyperlink.test.tsx"
    - "output/calc-next/WBY6W8-browser.log"
  findings:
    - "Pinned edit and worksheet link cases have focused evidence, including two native fields in one cell and replacement from worksheet selection."
commit:
  hash: "06e498a7d28e7e589349cbb3861dff5cdbe6ffd5"
  message: "✨ WBY6W8 calc: connect native cell hyperlinks"
comments:
  -
    author: "CODER"
    body: "Start: Connect native Calc URL field actions and hyperlink dialog."
  -
    author: "CODER"
    body: "Verified: native Calc URL field commands, ODS and Chromium worksheet activation."
events:
  -
    type: "status"
    at: "2026-12-02T16:05:59.205Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect native Calc URL field actions and hyperlink dialog."
  -
    type: "verify"
    at: "2026-12-02T16:23:06.203Z"
    author: "CODER"
    state: "ok"
    note: "46 focused Calc scenarios and 9 shared scenarios passed, with a 13-scenario final replay. Chromium verified native edit-popup insertion, clipboard URL transfer and worksheet jump to C3. TypeScript, scoped source checks, module boundaries and 14 registry records passed."
  -
    type: "status"
    at: "2026-12-02T16:24:24.341Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc URL field commands, ODS and Chromium worksheet activation."
doc_version: 3
doc_updated_at: "2026-12-02T16:24:24.342Z"
doc_updated_by: "CODER"
description: "Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests."
sections:
  Summary: |-
    Connect native Calc URL fields to hyperlink commands and dialog

    Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
  Scope: |-
    - In scope: Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
    - Out of scope: unrelated refactors not required for "Connect native Calc URL fields to hyperlink commands and dialog".
  Plan: "Port native EditView field selection and Sheet/Edit Shell hyperlink command behavior. Reuse URLField items, clipboard and shared dialog structures. Keep URL activation and cell editing browser-native. Validate command availability and action lifecycles, rich field round-trip and adjacent clipboard regressions, plus scoped static and browser checks."
  Verify Steps: |-
    1. Run only the focused Calc hyperlink, Character, edit clipboard, worksheet clipboard, edit effects and ODS field tests plus the affected shared URL-field tests. Check worksheet replacement, mixed and multiple URL fields, edit popup, and ODS persistence.
    2. Check the office TypeScript project, changed-source ESLint and JSDoc, module boundaries, file-size limit, and the changed modules’ provenance and semantic registry.
    3. In Chromium, insert a link into selected cell text, copy its URL from the edit popup, commit the field and reach its document destination with the hyperlink modifier.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T16:23:06.203Z — VERIFY — ok

    By: CODER

    Note: 46 focused Calc scenarios and 9 shared scenarios passed, with a 13-scenario final replay. Chromium verified native edit-popup insertion, clipboard URL transfer and worksheet jump to C3. TypeScript, scoped source checks, module boundaries and 14 registry records passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:22:42.109Z, excerpt_hash=sha256:54681f4cf333444526529b1c2d40f110eb9bcac72fb865f08d96cdbc90ac0e47

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021605-WBY6W8/blueprint/resolved-snapshot.json
    - old_digest: e370926afbbc8cc89987532779123f6456bd4e08bfe1466e2e7040713af0ef31
    - current_digest: e370926afbbc8cc89987532779123f6456bd4e08bfe1466e2e7040713af0ef31
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021605-WBY6W8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021605-WBY6W8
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
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 46 scenarios in six Calc files. Scope: the hyperlink popup and dialog, editing and clipboard behavior, and ODS storage. The final hyperlink and edit clipboard replay passed 13 scenarios in two files after the source-specific distinction between Ctrl+K and the Edit Hyperlink command was added.
    - Command: From apps/office, `../../node_modules/.bin/vitest run src/cui/source/dialogs/hyperlinkinternettabpage.test.ts src/editeng/source/items/native-field-values.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 9 scenarios in two shared files. Scope: native field values and the browser Internet page's source query-removal behavior.
    - Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/eslint $(cat output/calc-next/WBY6W8-paths.txt) --max-warnings 0`, `node output/calc-next/WBY6W8-jsdoc.mjs`, `node scripts/check-file-size.mjs`, `node scripts/check-module-boundaries.mjs`, `node_modules/.bin/tsx output/calc-next/WBY6W8-provenance.ts`, `node_modules/.bin/tsx output/calc-next/WBY6W8-semantics.ts`, and `git diff --check`.
      Result: pass. Evidence: 15 authored files passed scoped ESLint and JSDoc. Fourteen changed production provenance and semantic records passed. Scope: changed Calc behavior, registry, source contracts and module boundaries.
    - Command: Chromium with `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
      Result: pass. Evidence: Browser inserted the link into “this” inside “Read this now”, copied “#C3”, committed the field and jumped to C3 with the platform hyperlink modifier. The document page was repositioned and its content made scrollable after Chromium showed its original action bar below the viewport.
    - Pinned source cases: The tdf80043 empty/text, multiple-field and worksheet replacement behaviors are exercised. The tdf148437 workflow uses an existing Calc string-result formula as the starting cell. Calc's HYPERLINK formula evaluator, drawing-button links, native target picker and desktop new-document link page are separate source paths beyond the existing native text-field slice.
    - Full suite execution is excluded by the goal's test scope.
id_source: "generated"
---
## Summary

Connect native Calc URL fields to hyperlink commands and dialog

Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.

## Scope

- In scope: Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
- Out of scope: unrelated refactors not required for "Connect native Calc URL fields to hyperlink commands and dialog".

## Plan

Port native EditView field selection and Sheet/Edit Shell hyperlink command behavior. Reuse URLField items, clipboard and shared dialog structures. Keep URL activation and cell editing browser-native. Validate command availability and action lifecycles, rich field round-trip and adjacent clipboard regressions, plus scoped static and browser checks.

## Verify Steps

1. Run only the focused Calc hyperlink, Character, edit clipboard, worksheet clipboard, edit effects and ODS field tests plus the affected shared URL-field tests. Check worksheet replacement, mixed and multiple URL fields, edit popup, and ODS persistence.
2. Check the office TypeScript project, changed-source ESLint and JSDoc, module boundaries, file-size limit, and the changed modules’ provenance and semantic registry.
3. In Chromium, insert a link into selected cell text, copy its URL from the edit popup, commit the field and reach its document destination with the hyperlink modifier.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T16:23:06.203Z — VERIFY — ok

By: CODER

Note: 46 focused Calc scenarios and 9 shared scenarios passed, with a 13-scenario final replay. Chromium verified native edit-popup insertion, clipboard URL transfer and worksheet jump to C3. TypeScript, scoped source checks, module boundaries and 14 registry records passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:22:42.109Z, excerpt_hash=sha256:54681f4cf333444526529b1c2d40f110eb9bcac72fb865f08d96cdbc90ac0e47

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021605-WBY6W8/blueprint/resolved-snapshot.json
- old_digest: e370926afbbc8cc89987532779123f6456bd4e08bfe1466e2e7040713af0ef31
- current_digest: e370926afbbc8cc89987532779123f6456bd4e08bfe1466e2e7040713af0ef31
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021605-WBY6W8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021605-WBY6W8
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

- Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 46 scenarios in six Calc files. Scope: the hyperlink popup and dialog, editing and clipboard behavior, and ODS storage. The final hyperlink and edit clipboard replay passed 13 scenarios in two files after the source-specific distinction between Ctrl+K and the Edit Hyperlink command was added.
- Command: From apps/office, `../../node_modules/.bin/vitest run src/cui/source/dialogs/hyperlinkinternettabpage.test.ts src/editeng/source/items/native-field-values.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 9 scenarios in two shared files. Scope: native field values and the browser Internet page's source query-removal behavior.
- Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/eslint $(cat output/calc-next/WBY6W8-paths.txt) --max-warnings 0`, `node output/calc-next/WBY6W8-jsdoc.mjs`, `node scripts/check-file-size.mjs`, `node scripts/check-module-boundaries.mjs`, `node_modules/.bin/tsx output/calc-next/WBY6W8-provenance.ts`, `node_modules/.bin/tsx output/calc-next/WBY6W8-semantics.ts`, and `git diff --check`.
  Result: pass. Evidence: 15 authored files passed scoped ESLint and JSDoc. Fourteen changed production provenance and semantic records passed. Scope: changed Calc behavior, registry, source contracts and module boundaries.
- Command: Chromium with `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
  Result: pass. Evidence: Browser inserted the link into “this” inside “Read this now”, copied “#C3”, committed the field and jumped to C3 with the platform hyperlink modifier. The document page was repositioned and its content made scrollable after Chromium showed its original action bar below the viewport.
- Pinned source cases: The tdf80043 empty/text, multiple-field and worksheet replacement behaviors are exercised. The tdf148437 workflow uses an existing Calc string-result formula as the starting cell. Calc's HYPERLINK formula evaluator, drawing-button links, native target picker and desktop new-document link page are separate source paths beyond the existing native text-field slice.
- Full suite execution is excluded by the goal's test scope.

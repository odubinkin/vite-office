---
id: "202612292330-3FEG9D"
title: "Align Calc page navigation while editing text"
result_summary: "Align Calc editor page travel with visible text area and writing direction"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T23:31:19.965Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:37:35.318Z"
  updated_by: "CODER"
  note: "Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:37:35.833Z"
  updated_by: "EVALUATOR"
  note: "Align Calc editor page travel with visible text area and writing direction"
  evaluated_sha: "3ca64aad0d2bf0d5e6c97b533c9321219c949007"
  blueprint_digest: "a1ac89d0f71e3425eb250b1f73263186beac068f485733eec76c1a56830ff9fc"
  evidence_refs:
    - ".agentplane/tasks/202612292330-3FEG9D/README.md"
    - ".agentplane/tasks/202612292330-3FEG9D/quality/20261229-233735833-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292330-3FEG9D/quality/20261229-233735833-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292330-3FEG9D/quality/20261229-233735833-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292330-3FEG9D/blueprint/resolved-snapshot.json"
    - "3ca64aad0d2bf0d5e6c97b533c9321219c949007"
  findings:
    - "Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "3ca64aad0d2bf0d5e6c97b533c9321219c949007"
  message: "🐛 3FEG9D code: Align Calc editor page travel with visible text area and writing direction"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Calc page travel in both edit surfaces."
  -
    author: "CODER"
    body: "Verified: Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T23:31:20.328Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc page travel in both edit surfaces."
  -
    type: "verify"
    at: "2026-12-29T23:37:35.318Z"
    author: "CODER"
    state: "ok"
    note: "Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:38:27.450Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:38:27.450Z"
doc_updated_by: "CODER"
description: "Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection."
sections:
  Summary: |-
    Align Calc page navigation while editing text

    Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.
  Scope: |-
    - In scope: Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.
    - Out of scope: unrelated refactors not required for "Align Calc page navigation while editing text".
  Plan: "Compare existing Calc draft PageUp and PageDown with pinned ImpEditEngine. Match the visible editor height, caret geometry, selection and Ctrl document limits. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine page travel and Calc routing. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:37:35.318Z — VERIFY — ok

    By: CODER

    Note: Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:37:34.670Z, excerpt_hash=sha256:5db0733e8e30cbb6bd8596d5f418d8b3b141f84596e75fa19e38c9385a8cbdfc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292330-3FEG9D/blueprint/resolved-snapshot.json
    - old_digest: a1ac89d0f71e3425eb250b1f73263186beac068f485733eec76c1a56830ff9fc
    - current_digest: a1ac89d0f71e3425eb250b1f73263186beac068f485733eec76c1a56830ff9fc
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292330-3FEG9D

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292330-3FEG9D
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc EditEngine page"
    Result: fail before implementation. PageDown left caret at 2 instead of 8 or 38, and Shift+PageUp missed the expected multiline selection. Passed after implementation including a 12-row resize case.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=2 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts formula-pointing.spec.ts sheet-tabs.spec.ts -g "Calc EditEngine page|Calc page and edge|Calc pages a reference|reveals switched sheets|EditEngine character travel|EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
    Result: pass (56)
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=1 --timeout=45000 cell-text-fit.spec.ts -g "Calc vertical draft"
    Result: first failed in vertical writing because a collapsed vertical range has zero height. Checked caret width instead and repeated both cases after rebuilding.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=1 --timeout=45000 cell-text-fit.spec.ts -g "Calc vertical draft"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=2 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts formula-pointing.spec.ts sheet-tabs.spec.ts -g "Calc EditEngine page|input line boundaries|EditEngine vertical travel|Calc page and edge|Calc pages a reference|reveals switched sheets"
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass
    Evidence: Pinned sc/source/ui/view/tabvwsh4.cxx TabKeyInput and sc/source/ui/app/inputhdl.cxx KeyInput route in-place travel to EditEngine. editeng/source/editeng/impedit2.cxx MoveCursor, PageUp and PageDown hit-test 90 percent of the visible area from the corresponding caret edge or use document limits with Ctrl. Confirmed Shift, resizing, outer lines, vertical writing and preserved formula reference and sheet navigation.
    Scope: Existing Calc cell editor and formula bar page keys. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc page navigation while editing text

Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.

## Scope

- In scope: Audit existing Page Up and Page Down behavior in Calc cell and input line editing against pinned Calc and EditEngine. Preserve grid navigation, test modifiers and selection.
- Out of scope: unrelated refactors not required for "Align Calc page navigation while editing text".

## Plan

Compare existing Calc draft PageUp and PageDown with pinned ImpEditEngine. Match the visible editor height, caret geometry, selection and Ctrl document limits. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine page travel and Calc routing. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:37:35.318Z — VERIFY — ok

By: CODER

Note: Passed 89 Calc unit tests, 56 targeted Chrome scenarios, both vertical draft tests and a 15-case focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:37:34.670Z, excerpt_hash=sha256:5db0733e8e30cbb6bd8596d5f418d8b3b141f84596e75fa19e38c9385a8cbdfc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292330-3FEG9D/blueprint/resolved-snapshot.json
- old_digest: a1ac89d0f71e3425eb250b1f73263186beac068f485733eec76c1a56830ff9fc
- current_digest: a1ac89d0f71e3425eb250b1f73263186beac068f485733eec76c1a56830ff9fc
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292330-3FEG9D

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292330-3FEG9D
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc EditEngine page"
Result: fail before implementation. PageDown left caret at 2 instead of 8 or 38, and Shift+PageUp missed the expected multiline selection. Passed after implementation including a 12-row resize case.
Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=2 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts formula-pointing.spec.ts sheet-tabs.spec.ts -g "Calc EditEngine page|Calc page and edge|Calc pages a reference|reveals switched sheets|EditEngine character travel|EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
Result: pass (56)
Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=1 --timeout=45000 cell-text-fit.spec.ts -g "Calc vertical draft"
Result: first failed in vertical writing because a collapsed vertical range has zero height. Checked caret width instead and repeated both cases after rebuilding.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=1 --timeout=45000 cell-text-fit.spec.ts -g "Calc vertical draft"
Command: node_modules/.bin/playwright test --config apps/office/playwright.3FEG9D.config.ts --workers=2 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts formula-pointing.spec.ts sheet-tabs.spec.ts -g "Calc EditEngine page|input line boundaries|EditEngine vertical travel|Calc page and edge|Calc pages a reference|reveals switched sheets"
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass
Evidence: Pinned sc/source/ui/view/tabvwsh4.cxx TabKeyInput and sc/source/ui/app/inputhdl.cxx KeyInput route in-place travel to EditEngine. editeng/source/editeng/impedit2.cxx MoveCursor, PageUp and PageDown hit-test 90 percent of the visible area from the corresponding caret edge or use document limits with Ctrl. Confirmed Shift, resizing, outer lines, vertical writing and preserved formula reference and sheet navigation.
Scope: Existing Calc cell editor and formula bar page keys. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

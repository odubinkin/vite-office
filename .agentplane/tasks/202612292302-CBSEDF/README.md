---
id: "202612292302-CBSEDF"
title: "Audit Calc edit mode word movement and selection"
result_summary: "Align Calc word movement and deletion across cell and formula editors"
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
  updated_at: "2026-12-29T23:03:47.778Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:10:50.531Z"
  updated_by: "CODER"
  note: "Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:10:51.129Z"
  updated_by: "EVALUATOR"
  note: "Align Calc word movement and deletion across cell and formula editors"
  evaluated_sha: "4af51cadf6e3128f02f2151b07be6e9574e13975"
  blueprint_digest: "953f5cbd96ec182c066369940b03d4bee0b95555a7ed71ef1cd213f59355c37a"
  evidence_refs:
    - ".agentplane/tasks/202612292302-CBSEDF/README.md"
    - ".agentplane/tasks/202612292302-CBSEDF/quality/20261229-231051129-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292302-CBSEDF/quality/20261229-231051129-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292302-CBSEDF/quality/20261229-231051129-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292302-CBSEDF/blueprint/resolved-snapshot.json"
    - "4af51cadf6e3128f02f2151b07be6e9574e13975"
  findings:
    - "Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "4af51cadf6e3128f02f2151b07be6e9574e13975"
  message: "🐛 CBSEDF code: Align Calc word movement and deletion across cell and formula editors"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Calc word travel and deletion in both edit surfaces."
  -
    author: "CODER"
    body: "Verified: Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T23:03:48.134Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc word travel and deletion in both edit surfaces."
  -
    type: "verify"
    at: "2026-12-29T23:10:50.531Z"
    author: "CODER"
    state: "ok"
    note: "Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:11:56.492Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:11:56.492Z"
doc_updated_by: "CODER"
description: "Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior."
sections:
  Summary: |-
    Audit Calc edit mode word movement and selection

    Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.
  Scope: |-
    - In scope: Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc edit mode word movement and selection".
  Plan: "Compare existing Calc draft word arrows and deletion with pinned ImpEditEngine. Use the Calc draft engine for language-sensitive stops and paragraph transitions. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine movement and deletion. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:10:50.531Z — VERIFY — ok

    By: CODER

    Note: Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:10:49.877Z, excerpt_hash=sha256:03090855bb54e50a452e047533439e618ecc2db5c2bc930c797f61cde61eed23

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292302-CBSEDF/blueprint/resolved-snapshot.json
    - old_digest: 953f5cbd96ec182c066369940b03d4bee0b95555a7ed71ef1cd213f59355c37a
    - current_digest: 953f5cbd96ec182c066369940b03d4bee0b95555a7ed71ef1cd213f59355c37a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292302-CBSEDF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292302-CBSEDF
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CBSEDF.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine word"
    Result: fail before implementation. Four initial Chrome scenarios selected empty text instead of beta and misplaced input at paragraph transitions. Follow-up checks also exposed a 400px scroll offset after Ctrl+Home. Corrected trailing-space expectation against BreakIteratorImpl and added a whitespace-only paragraph case.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CBSEDF.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts -g "EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CBSEDF.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine word"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/editeng/source/editeng/impedit2.word.ts apps/office/src/sc/source/ui/app/inputhdl.edit.ts apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/editeng/source/editeng/impedit2.word.ts apps/office/src/sc/source/ui/app/inputhdl.edit.ts apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/editeng/source/editeng/impedit2.word.ts apps/office/src/sc/source/ui/app/inputhdl.edit.ts apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass. After guarding offset zero for literal prefixes, repeated the build, six new browser tests, 56 unit tests and static checks.
    Evidence: Compared pinned editeng/source/editeng/impedit2.cxx MoveCursor, WordLeft, WordRight, StartOfWord, EndOfWord and DeleteLeftOrRight with impedit5.cxx delete mode dispatch and i18npool BreakIteratorImpl whitespace handling. Verified directional selection, paragraph boundaries, undo, scrolling and ordinary grid travel.
    Scope: Existing Calc Ctrl editing keys in the input line and cell editor. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc edit mode word movement and selection

Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.

## Scope

- In scope: Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.
- Out of scope: unrelated refactors not required for "Audit Calc edit mode word movement and selection".

## Plan

Compare existing Calc draft word arrows and deletion with pinned ImpEditEngine. Use the Calc draft engine for language-sensitive stops and paragraph transitions. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine movement and deletion. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:10:50.531Z — VERIFY — ok

By: CODER

Note: Passed 56 targeted Calc tests, 35 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:10:49.877Z, excerpt_hash=sha256:03090855bb54e50a452e047533439e618ecc2db5c2bc930c797f61cde61eed23

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292302-CBSEDF/blueprint/resolved-snapshot.json
- old_digest: 953f5cbd96ec182c066369940b03d4bee0b95555a7ed71ef1cd213f59355c37a
- current_digest: 953f5cbd96ec182c066369940b03d4bee0b95555a7ed71ef1cd213f59355c37a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292302-CBSEDF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292302-CBSEDF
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.CBSEDF.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine word"
Result: fail before implementation. Four initial Chrome scenarios selected empty text instead of beta and misplaced input at paragraph transitions. Follow-up checks also exposed a 400px scroll offset after Ctrl+Home. Corrected trailing-space expectation against BreakIteratorImpl and added a whitespace-only paragraph case.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.CBSEDF.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts -g "EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
Command: node_modules/.bin/playwright test --config apps/office/playwright.CBSEDF.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine word"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/editeng/source/editeng/impedit2.word.ts apps/office/src/sc/source/ui/app/inputhdl.edit.ts apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/editeng/source/editeng/impedit2.word.ts apps/office/src/sc/source/ui/app/inputhdl.edit.ts apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/editeng/source/editeng/impedit2.word.ts apps/office/src/sc/source/ui/app/inputhdl.edit.ts apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
Result: pass. After guarding offset zero for literal prefixes, repeated the build, six new browser tests, 56 unit tests and static checks.
Evidence: Compared pinned editeng/source/editeng/impedit2.cxx MoveCursor, WordLeft, WordRight, StartOfWord, EndOfWord and DeleteLeftOrRight with impedit5.cxx delete mode dispatch and i18npool BreakIteratorImpl whitespace handling. Verified directional selection, paragraph boundaries, undo, scrolling and ordinary grid travel.
Scope: Existing Calc Ctrl editing keys in the input line and cell editor. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

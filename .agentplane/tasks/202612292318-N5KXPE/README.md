---
id: "202612292318-N5KXPE"
title: "Align Calc character travel after text selection"
result_summary: "Move Calc edit caret from the active selection endpoint"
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
  updated_at: "2026-12-29T23:19:00.540Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:23:46.737Z"
  updated_by: "CODER"
  note: "Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:23:47.256Z"
  updated_by: "EVALUATOR"
  note: "Move Calc edit caret from the active selection endpoint"
  evaluated_sha: "8c4e7be2e0aaa04f0cc37529ddeeb02a6560f668"
  blueprint_digest: "f13ab3dd93229a9e5865fd1506ebf9ca9b3f9559a8c5a27d26691db8898cf720"
  evidence_refs:
    - ".agentplane/tasks/202612292318-N5KXPE/README.md"
    - ".agentplane/tasks/202612292318-N5KXPE/quality/20261229-232347256-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292318-N5KXPE/quality/20261229-232347256-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292318-N5KXPE/quality/20261229-232347256-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292318-N5KXPE/blueprint/resolved-snapshot.json"
    - "8c4e7be2e0aaa04f0cc37529ddeeb02a6560f668"
  findings:
    - "Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "8c4e7be2e0aaa04f0cc37529ddeeb02a6560f668"
  message: "🐛 N5KXPE code: Move Calc edit caret from the active selection endpoint"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Calc character travel after selection in both edit surfaces."
  -
    author: "CODER"
    body: "Verified: Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T23:19:00.898Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc character travel after selection in both edit surfaces."
  -
    type: "verify"
    at: "2026-12-29T23:23:46.737Z"
    author: "CODER"
    state: "ok"
    note: "Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:24:39.106Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:24:39.107Z"
doc_updated_by: "CODER"
description: "Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries."
sections:
  Summary: |-
    Align Calc character travel after text selection

    Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.
  Scope: |-
    - In scope: Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.
    - Out of scope: unrelated refactors not required for "Align Calc character travel after text selection".
  Plan: "Compare existing Calc draft character travel after selection with pinned ImpEditEngine. Preserve the moving endpoint across selection direction, grapheme and paragraph boundaries. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine character movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:23:46.737Z — VERIFY — ok

    By: CODER

    Note: Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:23:46.074Z, excerpt_hash=sha256:c53f6644a668efcd26aec6f5b93586be923bf8bc1b40e39d530e42330425514b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292318-N5KXPE/blueprint/resolved-snapshot.json
    - old_digest: f13ab3dd93229a9e5865fd1506ebf9ca9b3f9559a8c5a27d26691db8898cf720
    - current_digest: f13ab3dd93229a9e5865fd1506ebf9ca9b3f9559a8c5a27d26691db8898cf720
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292318-N5KXPE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292318-N5KXPE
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.N5KXPE.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine character travel"
    Result: fail before implementation, pass after implementation. Four cases inserted X outside the selection instead of stepping inside from the active endpoint.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
    Result: pass
    Command: node_modules/.bin/playwright test --config apps/office/playwright.N5KXPE.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts cell-text-fit.spec.ts formula-bar-resize.spec.ts -g "vertical draft|EditEngine character travel|EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
    Result: 46 passed and 2 failed. Long draft mirror checks expected Left after Select All to jump to the beginning. Pinned sc/source/ui/view/editsh.cxx SID_SELECTALL sets both views from zero to the last paragraph end. editeng/source/editeng/impedit5.cxx dispatches arrows to impedit2.cxx MoveCursor, which steps from Max before clearing the anchor. Updated both checks to verify the final character, use Ctrl+Home for the start and verify forward travel over a space or paragraph break before reselecting the emoji.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.N5KXPE.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc mirrors input line selection"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
    Result: pass
    Evidence: Three mirror checks passed on rerun, including both corrected expectations. Forward and reverse selections, combining accent, emoji, paragraph transitions, vertical writing and IME passed.
    Scope: Existing character travel in Calc cell and input line editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc character travel after text selection

Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.

## Scope

- In scope: Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.
- Out of scope: unrelated refactors not required for "Align Calc character travel after text selection".

## Plan

Compare existing Calc draft character travel after selection with pinned ImpEditEngine. Preserve the moving endpoint across selection direction, grapheme and paragraph boundaries. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine character movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:23:46.737Z — VERIFY — ok

By: CODER

Note: Passed 56 Calc unit tests and 48 targeted Chrome scenarios across the initial run and focused rerun, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:23:46.074Z, excerpt_hash=sha256:c53f6644a668efcd26aec6f5b93586be923bf8bc1b40e39d530e42330425514b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292318-N5KXPE/blueprint/resolved-snapshot.json
- old_digest: f13ab3dd93229a9e5865fd1506ebf9ca9b3f9559a8c5a27d26691db8898cf720
- current_digest: f13ab3dd93229a9e5865fd1506ebf9ca9b3f9559a8c5a27d26691db8898cf720
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292318-N5KXPE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292318-N5KXPE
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.N5KXPE.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine character travel"
Result: fail before implementation, pass after implementation. Four cases inserted X outside the selection instead of stepping inside from the active endpoint.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
Result: pass
Command: node_modules/.bin/playwright test --config apps/office/playwright.N5KXPE.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts cell-text-fit.spec.ts formula-bar-resize.spec.ts -g "vertical draft|EditEngine character travel|EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
Result: 46 passed and 2 failed. Long draft mirror checks expected Left after Select All to jump to the beginning. Pinned sc/source/ui/view/editsh.cxx SID_SELECTALL sets both views from zero to the last paragraph end. editeng/source/editeng/impedit5.cxx dispatches arrows to impedit2.cxx MoveCursor, which steps from Max before clearing the anchor. Updated both checks to verify the final character, use Ctrl+Home for the start and verify forward travel over a space or paragraph break before reselecting the emoji.
Command: node_modules/.bin/playwright test --config apps/office/playwright.N5KXPE.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc mirrors input line selection"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
Result: pass
Evidence: Three mirror checks passed on rerun, including both corrected expectations. Forward and reverse selections, combining accent, emoji, paragraph transitions, vertical writing and IME passed.
Scope: Existing character travel in Calc cell and input line editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

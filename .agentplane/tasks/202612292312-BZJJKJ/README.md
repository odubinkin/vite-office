---
id: "202612292312-BZJJKJ"
title: "Align Calc paragraph arrow travel with EditEngine"
result_summary: "Preserve Calc edit column across empty paragraphs and wrapped lines"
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
  updated_at: "2026-12-29T23:12:49.469Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:17:09.800Z"
  updated_by: "CODER"
  note: "Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:17:10.318Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc edit column across empty paragraphs and wrapped lines"
  evaluated_sha: "329d2a7457d033597786db2053d78d8d2d6ce246"
  blueprint_digest: "efedcaea877c709723a8458d94ce39e8b97536780832a584be8ec186261d0ee8"
  evidence_refs:
    - ".agentplane/tasks/202612292312-BZJJKJ/README.md"
    - ".agentplane/tasks/202612292312-BZJJKJ/quality/20261229-231710318-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292312-BZJJKJ/quality/20261229-231710318-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292312-BZJJKJ/quality/20261229-231710318-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292312-BZJJKJ/blueprint/resolved-snapshot.json"
    - "329d2a7457d033597786db2053d78d8d2d6ce246"
  findings:
    - "Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "329d2a7457d033597786db2053d78d8d2d6ce246"
  message: "🐛 BZJJKJ code: Preserve Calc edit column across empty paragraphs and wrapped lines"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Calc paragraph navigation in both edit surfaces."
  -
    author: "CODER"
    body: "Verified: Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T23:12:49.825Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc paragraph navigation in both edit surfaces."
  -
    type: "verify"
    at: "2026-12-29T23:17:09.800Z"
    author: "CODER"
    state: "ok"
    note: "Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:18:14.718Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:18:14.718Z"
doc_updated_by: "CODER"
description: "Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences."
sections:
  Summary: |-
    Align Calc paragraph arrow travel with EditEngine

    Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.
  Scope: |-
    - In scope: Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.
    - Out of scope: unrelated refactors not required for "Align Calc paragraph arrow travel with EditEngine".
  Plan: "Compare existing Calc draft paragraph arrows and selection with pinned ImpEditEngine. Check visual line limits, physical column retention and modifier handling. Fix confirmed mismatches. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine line movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:17:09.800Z — VERIFY — ok

    By: CODER

    Note: Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:17:09.154Z, excerpt_hash=sha256:2b494ab5f7418f8d1d245a32842e758689209ba867b19c07fc001df9c49dc8b5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292312-BZJJKJ/blueprint/resolved-snapshot.json
    - old_digest: efedcaea877c709723a8458d94ce39e8b97536780832a584be8ec186261d0ee8
    - current_digest: efedcaea877c709723a8458d94ce39e8b97536780832a584be8ec186261d0ee8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292312-BZJJKJ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292312-BZJJKJ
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BZJJKJ.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine vertical travel"
    Result: fail before implementation. Chrome lost the horizontal position after a blank line, selected the rest of the last paragraph in the input line, and sent Ctrl arrows to paragraph edges. Four new scenarios reproduced those differences.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BZJJKJ.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts -g "EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass after correcting the line-height reference during extraction of the textarea mirror.
    Evidence: Pinned editeng/source/editeng/impedit2.cxx MoveCursor, CursorUp and CursorDown retain mnTravelXPos across lines and use the moving endpoint with Shift. Verified first/last line stops, empty paragraph travel, Ctrl and Shift across hard and soft breaks, mirrored selection, grid traversal and formula bar scroll.
    Scope: Horizontal writing in the existing Calc cell and formula line editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc paragraph arrow travel with EditEngine

Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.

## Scope

- In scope: Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.
- Out of scope: unrelated refactors not required for "Align Calc paragraph arrow travel with EditEngine".

## Plan

Compare existing Calc draft paragraph arrows and selection with pinned ImpEditEngine. Check visual line limits, physical column retention and modifier handling. Fix confirmed mismatches. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine line movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:17:09.800Z — VERIFY — ok

By: CODER

Note: Passed 56 targeted Calc unit tests, 41 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:17:09.154Z, excerpt_hash=sha256:2b494ab5f7418f8d1d245a32842e758689209ba867b19c07fc001df9c49dc8b5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292312-BZJJKJ/blueprint/resolved-snapshot.json
- old_digest: efedcaea877c709723a8458d94ce39e8b97536780832a584be8ec186261d0ee8
- current_digest: efedcaea877c709723a8458d94ce39e8b97536780832a584be8ec186261d0ee8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292312-BZJJKJ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292312-BZJJKJ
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.BZJJKJ.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts -g "Calc EditEngine vertical travel"
Result: fail before implementation. Chrome lost the horizontal position after a blank line, selected the rest of the last paragraph in the input line, and sent Ctrl arrows to paragraph edges. Four new scenarios reproduced those differences.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.BZJJKJ.config.ts --workers=1 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts -g "EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-selection.spec.ts
Result: pass after correcting the line-height reference during extraction of the textarea mirror.
Evidence: Pinned editeng/source/editeng/impedit2.cxx MoveCursor, CursorUp and CursorDown retain mnTravelXPos across lines and use the moving endpoint with Shift. Verified first/last line stops, empty paragraph travel, Ctrl and Shift across hard and soft breaks, mirrored selection, grid traversal and formula bar scroll.
Scope: Horizontal writing in the existing Calc cell and formula line editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

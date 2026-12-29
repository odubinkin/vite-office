---
id: "202612292202-XHJ8M0"
title: "Audit Calc travel within marked cell ranges"
result_summary: "Realign the scrolling Calc pane when selection enters frozen cells"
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
  updated_at: "2026-12-29T22:02:27.165Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:07:20.285Z"
  updated_by: "CODER"
  note: "Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:07:20.805Z"
  updated_by: "EVALUATOR"
  note: "Realign the scrolling Calc pane when selection enters frozen cells"
  evaluated_sha: "be05094cff35e778547fd5a52362935c0bc01e4b"
  blueprint_digest: "474ae5cbf33f1776b204fefe74e6b46e16b4c18745032865f9a3ec5fe388b02d"
  evidence_refs:
    - ".agentplane/tasks/202612292202-XHJ8M0/README.md"
    - ".agentplane/tasks/202612292202-XHJ8M0/quality/20261229-220720805-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292202-XHJ8M0/quality/20261229-220720805-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292202-XHJ8M0/quality/20261229-220720805-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292202-XHJ8M0/blueprint/resolved-snapshot.json"
    - "be05094cff35e778547fd5a52362935c0bc01e4b"
  findings:
    - "Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "be05094cff35e778547fd5a52362935c0bc01e4b"
  message: "🐛 XHJ8M0 code: Realign the scrolling Calc pane when selection enters frozen cells"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:02:27.527Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
  -
    type: "verify"
    at: "2026-12-29T22:07:20.285Z"
    author: "CODER"
    state: "ok"
    note: "Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:08:11.594Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:08:11.595Z"
doc_updated_by: "CODER"
description: "Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage."
sections:
  Summary: |-
    Audit Calc travel within marked cell ranges

    Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.
  Scope: |-
    - In scope: Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.
    - Out of scope: unrelated refactors not required for "Audit Calc travel within marked cell ranges".
  Plan: "Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc navigation. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc navigation unit tests and Calc navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:07:20.285Z — VERIFY — ok

    By: CODER

    Note: Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:07:19.633Z, excerpt_hash=sha256:86935229af11e43d7418cafb255baf8af83a618606d966ce3c56b93ef8ac06b4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292202-XHJ8M0/blueprint/resolved-snapshot.json
    - old_digest: 474ae5cbf33f1776b204fefe74e6b46e16b4c18745032865f9a3ec5fe388b02d
    - current_digest: 474ae5cbf33f1776b204fefe74e6b46e16b4c18745032865f9a3ec5fe388b02d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292202-XHJ8M0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292202-XHJ8M0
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XHJ8M0.config.ts --workers=1 --timeout=45000 xlsx-frozen-grid.spec.ts -g "returns the moving"
    Result: fail before implementation. F11 stayed offscreen after both Shift+Left and Shift+Up into the frozen pane on freezePaneStartCell.xlsx.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-pane-commands.test.tsx tabview2-protection.test.ts formula-pointing.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XHJ8M0.config.ts --workers=1 --timeout=45000 xlsx-frozen-grid.spec.ts cell-selection.spec.ts -g "frozen|moving pane|Calc traversal|Calc cycles|Calc wraps marked|Calc keeps the moving Shift"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-frozen-grid.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
    Result: pass
    Evidence: Pinned sc/source/ui/view/tabview3.cxx AlignToCursor aligns before switching back to fixed panes. ScrollX/Y in tabview.cxx clamp to the split. Verified both axes, movement within fixed rows, pointer selection and Tab/Enter across marks.
    Scope: Calc cursor follow across frozen dividers. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc travel within marked cell ranges

Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.

## Scope

- In scope: Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.
- Out of scope: unrelated refactors not required for "Audit Calc travel within marked cell ranges".

## Plan

Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc navigation. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc navigation unit tests and Calc navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:07:20.285Z — VERIFY — ok

By: CODER

Note: Passed 73 targeted Calc tests, 16 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:07:19.633Z, excerpt_hash=sha256:86935229af11e43d7418cafb255baf8af83a618606d966ce3c56b93ef8ac06b4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292202-XHJ8M0/blueprint/resolved-snapshot.json
- old_digest: 474ae5cbf33f1776b204fefe74e6b46e16b4c18745032865f9a3ec5fe388b02d
- current_digest: 474ae5cbf33f1776b204fefe74e6b46e16b4c18745032865f9a3ec5fe388b02d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292202-XHJ8M0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292202-XHJ8M0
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.XHJ8M0.config.ts --workers=1 --timeout=45000 xlsx-frozen-grid.spec.ts -g "returns the moving"
Result: fail before implementation. F11 stayed offscreen after both Shift+Left and Shift+Up into the frozen pane on freezePaneStartCell.xlsx.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-pane-commands.test.tsx tabview2-protection.test.ts formula-pointing.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.XHJ8M0.config.ts --workers=1 --timeout=45000 xlsx-frozen-grid.spec.ts cell-selection.spec.ts -g "frozen|moving pane|Calc traversal|Calc cycles|Calc wraps marked|Calc keeps the moving Shift"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-frozen-grid.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
Result: pass
Evidence: Pinned sc/source/ui/view/tabview3.cxx AlignToCursor aligns before switching back to fixed panes. ScrollX/Y in tabview.cxx clamp to the split. Verified both axes, movement within fixed rows, pointer selection and Tab/Enter across marks.
Scope: Calc cursor follow across frozen dividers. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

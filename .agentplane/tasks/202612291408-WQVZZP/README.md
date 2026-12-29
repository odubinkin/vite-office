---
id: "202612291408-WQVZZP"
title: "Audit Calc cursor travel across merged and hidden cells"
result_summary: "Honor Scroll Lock during Calc grid travel across hidden and merged cells"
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
  updated_at: "2026-12-29T14:08:59.269Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T14:15:18.635Z"
  updated_by: "CODER"
  note: "Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T14:15:19.140Z"
  updated_by: "EVALUATOR"
  note: "Honor Scroll Lock during Calc grid travel across hidden and merged cells"
  evaluated_sha: "5832db638302e9eb14332df99207db41019feaab"
  blueprint_digest: "3afa127ca4d11c2344b456fd53213996456c74b3c1a974efa9dec5b2e98ef592"
  evidence_refs:
    - ".agentplane/tasks/202612291408-WQVZZP/README.md"
    - ".agentplane/tasks/202612291408-WQVZZP/quality/20261229-141519140-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291408-WQVZZP/quality/20261229-141519140-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291408-WQVZZP/quality/20261229-141519140-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291408-WQVZZP/blueprint/resolved-snapshot.json"
    - "5832db638302e9eb14332df99207db41019feaab"
  findings:
    - "Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5832db638302e9eb14332df99207db41019feaab"
  message: "🐛 WQVZZP code: Honor Scroll Lock during Calc grid travel across hidden and merged cells"
comments:
  -
    author: "CODER"
    body: "Start: Verify existing Calc cursor behavior around merged and hidden cells against ScTabView."
  -
    author: "CODER"
    body: "Verified: Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T14:08:59.626Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify existing Calc cursor behavior around merged and hidden cells against ScTabView."
  -
    type: "verify"
    at: "2026-12-29T14:15:18.635Z"
    author: "CODER"
    state: "ok"
    note: "Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T14:16:25.792Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T14:16:25.793Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions."
sections:
  Summary: |-
    Audit Calc cursor travel across merged and hidden cells

    Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.
  Scope: |-
    - In scope: Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".
  Plan: "Trace cursor movement through browser commands and ScTabView. Compare merged and hidden cell behavior against pinned Calc, add regression cases and fix confirmed mismatches. Run targeted checks."
  Verify Steps: |-
    1. Compare movement with pinned ScTabView source.
    2. Run targeted Calc navigation and selection regressions.
    3. Check changed files with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T14:15:18.635Z — VERIFY — ok

    By: CODER

    Note: Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:15:17.998Z, excerpt_hash=sha256:9cad64e947306210c4c6ab029a4cfbae43f2df939acf2192d4d2f409f38a439a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291408-WQVZZP/blueprint/resolved-snapshot.json
    - old_digest: 3afa127ca4d11c2344b456fd53213996456c74b3c1a974efa9dec5b2e98ef592
    - current_digest: 3afa127ca4d11c2344b456fd53213996456c74b3c1a974efa9dec5b2e98ef592
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291408-WQVZZP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291408-WQVZZP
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-page-cursor calc-cursor-commands tabview2-protection formula-pointing --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WQVZZP.config.ts --workers=1 --project=calc calc/cell-selection.spec.ts -g "Scroll Lock|merged|merge along|hidden rows" --timeout=32000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts
    Result: pass
    Evidence: Compared ScTabView movement and scroll handling in tabview.cxx, tabview2.cxx, tabview3.cxx, ScCellShell::ExecuteCursor in cellsh4.cxx and UseScrollLock default in Calc.xcs. Initial ArrowRight test left D4 for F4 while locked. Verified indicator isolation, hidden spans, merged cells, Shift extension, RTL arrows and page direction, frozen and split panes. Chrome checked actual C7 geometry with a synthetic Scroll Lock indicator, followed by normal ArrowRight. Temporary config used installed Chrome and was removed.
    Scope: Existing keyboard navigation only. Physical Scroll Lock reporting depends on the platform and browser.
id_source: "generated"
---
## Summary

Audit Calc cursor travel across merged and hidden cells

Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.

## Scope

- In scope: Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".

## Plan

Trace cursor movement through browser commands and ScTabView. Compare merged and hidden cell behavior against pinned Calc, add regression cases and fix confirmed mismatches. Run targeted checks.

## Verify Steps

1. Compare movement with pinned ScTabView source.
2. Run targeted Calc navigation and selection regressions.
3. Check changed files with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T14:15:18.635Z — VERIFY — ok

By: CODER

Note: Passed 75 focused Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:15:17.998Z, excerpt_hash=sha256:9cad64e947306210c4c6ab029a4cfbae43f2df939acf2192d4d2f409f38a439a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291408-WQVZZP/blueprint/resolved-snapshot.json
- old_digest: 3afa127ca4d11c2344b456fd53213996456c74b3c1a974efa9dec5b2e98ef592
- current_digest: 3afa127ca4d11c2344b456fd53213996456c74b3c1a974efa9dec5b2e98ef592
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291408-WQVZZP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291408-WQVZZP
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-page-cursor calc-cursor-commands tabview2-protection formula-pointing --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.WQVZZP.config.ts --workers=1 --project=calc calc/cell-selection.spec.ts -g "Scroll Lock|merged|merge along|hidden rows" --timeout=32000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts
Result: pass
Evidence: Compared ScTabView movement and scroll handling in tabview.cxx, tabview2.cxx, tabview3.cxx, ScCellShell::ExecuteCursor in cellsh4.cxx and UseScrollLock default in Calc.xcs. Initial ArrowRight test left D4 for F4 while locked. Verified indicator isolation, hidden spans, merged cells, Shift extension, RTL arrows and page direction, frozen and split panes. Chrome checked actual C7 geometry with a synthetic Scroll Lock indicator, followed by normal ArrowRight. Temporary config used installed Chrome and was removed.
Scope: Existing keyboard navigation only. Physical Scroll Lock reporting depends on the platform and browser.

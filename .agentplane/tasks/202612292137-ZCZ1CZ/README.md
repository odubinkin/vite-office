---
id: "202612292137-ZCZ1CZ"
title: "Align Calc Navigator input and jump behavior with upstream"
result_summary: "Keep selected ranges and reveal Calc Navigator comment destinations"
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
  updated_at: "2026-12-29T21:37:57.499Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:39:57.289Z"
  updated_by: "CODER"
  note: "Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:39:57.833Z"
  updated_by: "EVALUATOR"
  note: "Keep selected ranges and reveal Calc Navigator comment destinations"
  evaluated_sha: "f698b42bda1f8b5de39850422dfc720fdb1aa319"
  blueprint_digest: "16c78369d1de7dd6baab22404b70edb42ecbb8fa8e537996e17645f500268dc8"
  evidence_refs:
    - ".agentplane/tasks/202612292137-ZCZ1CZ/README.md"
    - ".agentplane/tasks/202612292137-ZCZ1CZ/quality/20261229-213957833-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292137-ZCZ1CZ/quality/20261229-213957833-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292137-ZCZ1CZ/quality/20261229-213957833-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292137-ZCZ1CZ/blueprint/resolved-snapshot.json"
    - "f698b42bda1f8b5de39850422dfc720fdb1aa319"
  findings:
    - "Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "f698b42bda1f8b5de39850422dfc720fdb1aa319"
  message: "🐛 ZCZ1CZ code: Keep selected ranges and reveal Calc Navigator comment destinations"
comments:
  -
    author: "CODER"
    body: "Start: align selection and viewport handling for Navigator comment jumps."
  -
    author: "CODER"
    body: "Verified: Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:37:57.854Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align selection and viewport handling for Navigator comment jumps."
  -
    type: "verify"
    at: "2026-12-29T21:39:57.289Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:41:03.734Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:41:03.735Z"
doc_updated_by: "CODER"
description: "Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests."
sections:
  Summary: |-
    Align Calc Navigator input and jump behavior with upstream

    Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.
  Scope: |-
    - In scope: Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.
    - Out of scope: unrelated refactors not required for "Align Calc Navigator input and jump behavior with upstream".
  Plan: "Compare pinned Calc Navigator and SID_CURRENTCELL routing, reproduce keyboard differences in Chrome, correct the connected Navigator comment navigation, verify retained and cleared marks, focus and offscreen destinations. No additional commands."
  Verify Steps: "Compare content.cxx, navipi.cxx and tabvwsh3.cxx. Run targeted Calc Navigator caller and name box unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:39:57.289Z — VERIFY — ok

    By: CODER

    Note: Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:39:56.633Z, excerpt_hash=sha256:4bf30e02f943a43dd2442c6fa7c32eedcb9dd2ac179a1aadef87b795e82da3bd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292137-ZCZ1CZ/blueprint/resolved-snapshot.json
    - old_digest: 16c78369d1de7dd6baab22404b70edb42ecbb8fa8e537996e17645f500268dc8
    - current_digest: 16c78369d1de7dd6baab22404b70edb42ecbb8fa8e537996e17645f500268dc8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292137-ZCZ1CZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292137-ZCZ1CZ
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZCZ1CZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts calc/name-box.spec.ts --timeout=40000 -g "Navigator comment"
    Result: fail before implementation. A1:D5 collapsed to B2, and the comment editor was missing after returning to a scrolled sheet. Outside-selection control case passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-sheet-rename.test.tsx calc-links.test.tsx calc-name-box.test.tsx calc-scenarios.test.tsx calc-duplicate-sheet.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ZCZ1CZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts calc/name-box.spec.ts --timeout=40000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
    Result: pass
    Evidence: Compared content.cxx NOTE activation, navipi.cxx SetCurrentCell FN_PARAM_1 and tabvwsh3.cxx SID_CURRENTCELL. Chrome verified editor focus and content, active cell, marks after dismissal, and cross-sheet visibility. Mounted navigator.ods fixture retained E7:G9 while visiting F8.
    Scope: Existing Calc Navigator tree actions only. Separate coordinate inputs are not connected and were not added. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc Navigator input and jump behavior with upstream

Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.

## Scope

- In scope: Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.
- Out of scope: unrelated refactors not required for "Align Calc Navigator input and jump behavior with upstream".

## Plan

Compare pinned Calc Navigator and SID_CURRENTCELL routing, reproduce keyboard differences in Chrome, correct the connected Navigator comment navigation, verify retained and cleared marks, focus and offscreen destinations. No additional commands.

## Verify Steps

Compare content.cxx, navipi.cxx and tabvwsh3.cxx. Run targeted Calc Navigator caller and name box unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:39:57.289Z — VERIFY — ok

By: CODER

Note: Passed 35 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:39:56.633Z, excerpt_hash=sha256:4bf30e02f943a43dd2442c6fa7c32eedcb9dd2ac179a1aadef87b795e82da3bd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292137-ZCZ1CZ/blueprint/resolved-snapshot.json
- old_digest: 16c78369d1de7dd6baab22404b70edb42ecbb8fa8e537996e17645f500268dc8
- current_digest: 16c78369d1de7dd6baab22404b70edb42ecbb8fa8e537996e17645f500268dc8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292137-ZCZ1CZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292137-ZCZ1CZ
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.ZCZ1CZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts calc/name-box.spec.ts --timeout=40000 -g "Navigator comment"
Result: fail before implementation. A1:D5 collapsed to B2, and the comment editor was missing after returning to a scrolled sheet. Outside-selection control case passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-sheet-rename.test.tsx calc-links.test.tsx calc-name-box.test.tsx calc-scenarios.test.tsx calc-duplicate-sheet.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.ZCZ1CZ.config.ts --workers=1 calc/comment-overlay.spec.ts calc/navigator-tree.spec.ts calc/name-box.spec.ts --timeout=40000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/comment-overlay.spec.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-sheet-rename.test.tsx apps/office/src/sc/browser/presentation/navipi/ScNavigatorDlg.tsx
Result: pass
Evidence: Compared content.cxx NOTE activation, navipi.cxx SetCurrentCell FN_PARAM_1 and tabvwsh3.cxx SID_CURRENTCELL. Chrome verified editor focus and content, active cell, marks after dismissal, and cross-sheet visibility. Mounted navigator.ods fixture retained E7:G9 while visiting F8.
Scope: Existing Calc Navigator tree actions only. Separate coordinate inputs are not connected and were not added. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

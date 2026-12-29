---
id: "202612292009-EKYB9E"
title: "Align Calc sheet insertion and rename controls with upstream"
result_summary: "Restore Calc sheet name keyboard travel and invalid draft recovery"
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
  updated_at: "2026-12-29T20:09:41.976Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:13:34.646Z"
  updated_by: "CODER"
  note: "Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:13:35.160Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc sheet name keyboard travel and invalid draft recovery"
  evaluated_sha: "c1aaedeb7b1e109c635016295ae791bda1192801"
  blueprint_digest: "36c8a7b90f61d652b749fc47a235318f69163561040576265659519aae499d85"
  evidence_refs:
    - ".agentplane/tasks/202612292009-EKYB9E/README.md"
    - ".agentplane/tasks/202612292009-EKYB9E/quality/20261229-201335160-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292009-EKYB9E/quality/20261229-201335160-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292009-EKYB9E/quality/20261229-201335160-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292009-EKYB9E/blueprint/resolved-snapshot.json"
    - "c1aaedeb7b1e109c635016295ae791bda1192801"
  findings:
    - "Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "c1aaedeb7b1e109c635016295ae791bda1192801"
  message: "🐛 EKYB9E code: Restore Calc sheet name keyboard travel and invalid draft recovery"
comments:
  -
    author: "CODER"
    body: "Start: Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows."
  -
    author: "CODER"
    body: "Verified: Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:09:42.333Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows."
  -
    type: "verify"
    at: "2026-12-29T20:13:34.646Z"
    author: "CODER"
    state: "ok"
    note: "Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:14:40.428Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:14:40.429Z"
doc_updated_by: "CODER"
description: "Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions."
sections:
  Summary: |-
    Align Calc sheet insertion and rename controls with upstream

    Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.
  Scope: |-
    - In scope: Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.
    - Out of scope: unrelated refactors not required for "Align Calc sheet insertion and rename controls with upstream".
  Plan: "Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows."
  Verify Steps: "Compare pinned Calc insertion and rename sources. Run targeted Calc sheet tests and Chrome regressions for keyboard placement, name retry, compact controls, cycling and acceptance. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:13:34.646Z — VERIFY — ok

    By: CODER

    Note: Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:13:33.998Z, excerpt_hash=sha256:f2718706ca1a5f863e5cf46c9623d140a0c4e6b6be2ee7340278a78ddd7d44b8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292009-EKYB9E/blueprint/resolved-snapshot.json
    - old_digest: 36c8a7b90f61d652b749fc47a235318f69163561040576265659519aae499d85
    - current_digest: 36c8a7b90f61d652b749fc47a235318f69163561040576265659519aae499d85
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292009-EKYB9E

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292009-EKYB9E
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EKYB9E.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet name"
    Result: fail before implementation. Alt+A missed placement, warning dismissal lost name focus, Tab left the warning action and the compact name field measured 88px.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EKYB9E.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet name and position"
    Result: fail during implementation. Typing after Alt+M appended Draft to Sheet2 instead of replacing it.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-sheet-insert.test.tsx calc-sheet-rename.test.tsx calc-modal-focus.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EKYB9E.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet name|Calc Data Form|Calc tab color|Calc sheet chooser|Calc structural|Calc sheet navigation"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScInsertSheetDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScInsertSheetDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScInsertSheetDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass
    Evidence: Compared insertsheet.ui, instbdlg.cxx, tabvwshf.cxx and VCL edit.cxx and dlgctrl.cxx. Verified count sensitivity, placement and source shortcuts, skipping hidden picker, retry with Escape and Enter, keyboard replacement after Alt+M and Shift+Tab, resulting sheet names and order, compact field sizing at 320x400 with 24px text, and return to the grid.
    Scope: Calc sheet insertion and naming controls, shared warning and keyboard travel. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc sheet insertion and rename controls with upstream

Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.

## Scope

- In scope: Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.
- Out of scope: unrelated refactors not required for "Align Calc sheet insertion and rename controls with upstream".

## Plan

Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows.

## Verify Steps

Compare pinned Calc insertion and rename sources. Run targeted Calc sheet tests and Chrome regressions for keyboard placement, name retry, compact controls, cycling and acceptance. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:13:34.646Z — VERIFY — ok

By: CODER

Note: Passed 13 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:13:33.998Z, excerpt_hash=sha256:f2718706ca1a5f863e5cf46c9623d140a0c4e6b6be2ee7340278a78ddd7d44b8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292009-EKYB9E/blueprint/resolved-snapshot.json
- old_digest: 36c8a7b90f61d652b749fc47a235318f69163561040576265659519aae499d85
- current_digest: 36c8a7b90f61d652b749fc47a235318f69163561040576265659519aae499d85
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292009-EKYB9E

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292009-EKYB9E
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.EKYB9E.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet name"
Result: fail before implementation. Alt+A missed placement, warning dismissal lost name focus, Tab left the warning action and the compact name field measured 88px.
Command: node_modules/.bin/playwright test --config apps/office/playwright.EKYB9E.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet name and position"
Result: fail during implementation. Typing after Alt+M appended Draft to Sheet2 instead of replacing it.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-sheet-insert.test.tsx calc-sheet-rename.test.tsx calc-modal-focus.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.EKYB9E.config.ts --workers=1 calc/dialog-surfaces.spec.ts --timeout=35000 -g "Calc sheet name|Calc Data Form|Calc tab color|Calc sheet chooser|Calc structural|Calc sheet navigation"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScInsertSheetDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScInsertSheetDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScInsertSheetDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
Result: pass
Evidence: Compared insertsheet.ui, instbdlg.cxx, tabvwshf.cxx and VCL edit.cxx and dlgctrl.cxx. Verified count sensitivity, placement and source shortcuts, skipping hidden picker, retry with Escape and Enter, keyboard replacement after Alt+M and Shift+Tab, resulting sheet names and order, compact field sizing at 320x400 with 24px text, and return to the grid.
Scope: Calc sheet insertion and naming controls, shared warning and keyboard travel. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

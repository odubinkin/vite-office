---
id: "202612300119-7Z59F0"
title: "Align Calc Text Import modal keyboard travel with VCL"
result_summary: "Keep Calc import focus inside the dialog and preserve CSV cursor keys"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T01:19:59.286Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:22:49.999Z"
  updated_by: "CODER"
  note: "Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:22:50.526Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc import focus inside the dialog and preserve CSV cursor keys"
  evaluated_sha: "f34bb8554019cd7b7dabc02e1138653628a92629"
  blueprint_digest: "3bfb99265595afe183f00c4a223134178b24ecdaaaa3c7a3136853d28cf2d9ee"
  evidence_refs:
    - ".agentplane/tasks/202612300119-7Z59F0/README.md"
    - ".agentplane/tasks/202612300119-7Z59F0/quality/20261230-012250526-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300119-7Z59F0/quality/20261230-012250526-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300119-7Z59F0/quality/20261230-012250526-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300119-7Z59F0/blueprint/resolved-snapshot.json"
    - "f34bb8554019cd7b7dabc02e1138653628a92629"
  findings:
    - "Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "f34bb8554019cd7b7dabc02e1138653628a92629"
  message: "🐛 7Z59F0 code: Keep Calc import focus inside the dialog and preserve CSV cursor keys"
comments:
  -
    author: "CODER"
    body: "Start: Compare resource order and VCL focus travel, preserving grid and ruler keyboard semantics."
  -
    author: "CODER"
    body: "Verified: Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:19:59.640Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare resource order and VCL focus travel, preserving grid and ruler keyboard semantics."
  -
    type: "verify"
    at: "2026-12-30T01:22:49.999Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:23:57.905Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:23:57.906Z"
doc_updated_by: "CODER"
description: "Check modal Tab cycle, separator group arrows and confirmation in Calc Text Import. Preserve dedicated CSV preview and ruler keys in the shared dialog."
sections:
  Summary: |-
    Align Calc Text Import modal keyboard travel with VCL

    Check modal Tab cycle, separator group arrows and confirmation in Calc Text Import. Preserve dedicated CSV preview and ruler keys in the shared dialog.
  Scope: "Calc Text Import and Text to Columns form, shared VCL travel for composite controls and Calc Chrome tests. Leave import parsing, document I/O and supported formats intact."
  Plan: "Restore the modal Tab cycle, order separator choices and handle checkbox and response keys. Keep the preview a single Tab stop, route cursor and space keys to local handlers and Enter to default response. Verify data and cancellation."
  Verify Steps: "Check pinned textimportcsv.ui, csvgrid.cxx, csvruler.cxx, dlgctrl.cxx. Run targeted Calc Chrome and unit scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:22:49.999Z — VERIFY — ok

    By: CODER

    Note: Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:22:49.275Z, excerpt_hash=sha256:de03a84dd7a4d56d3755e610e62b06738898d8886ef6930989d29afb8f570f47

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300119-7Z59F0/blueprint/resolved-snapshot.json
    - old_digest: 3bfb99265595afe183f00c4a223134178b24ecdaaaa3c7a3136853d28cf2d9ee
    - current_digest: 3bfb99265595afe183f00c4a223134178b24ecdaaaa3c7a3136853d28cf2d9ee
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300119-7Z59F0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300119-7Z59F0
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7Z59F0.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc text import modal"
    Result: Tab from OK did not return to Locale before implementation. Passed after the fix.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7Z59F0.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc text conversion|Calc fixed ruler|Calc text import|Calc clipboard format|Calc paste confirmation|Calc Paste Special|radio response|modified group arrows"
    Command: cd apps/office && npm run test:calc -- csv-splits calc-cell-clipboard calc-clipboard-text-import calc-text-to-columns --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass
    Evidence: sc/uiconfig/scalc/ui/textimportcsv.ui positions, scuiasciiopt.cxx GetSeparators and SC_TEXTTOCOLUMNS visibility, csvgrid.cxx and csvruler.cxx KeyInput, and vcl/source/window/dlgctrl.cxx Tab, arrow and default response handling. Chrome verified the modal cycle, modified group arrows, ruler Space, a single grid stop, cancellation, Enter disarm, C2 value 21 and grid focus.
    Scope: Connected Calc import dialogs and shared focus travel. No changes to parsing or file I/O. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc Text Import modal keyboard travel with VCL

Check modal Tab cycle, separator group arrows and confirmation in Calc Text Import. Preserve dedicated CSV preview and ruler keys in the shared dialog.

## Scope

Calc Text Import and Text to Columns form, shared VCL travel for composite controls and Calc Chrome tests. Leave import parsing, document I/O and supported formats intact.

## Plan

Restore the modal Tab cycle, order separator choices and handle checkbox and response keys. Keep the preview a single Tab stop, route cursor and space keys to local handlers and Enter to default response. Verify data and cancellation.

## Verify Steps

Check pinned textimportcsv.ui, csvgrid.cxx, csvruler.cxx, dlgctrl.cxx. Run targeted Calc Chrome and unit scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:22:49.999Z — VERIFY — ok

By: CODER

Note: Passed 35 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:22:49.275Z, excerpt_hash=sha256:de03a84dd7a4d56d3755e610e62b06738898d8886ef6930989d29afb8f570f47

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300119-7Z59F0/blueprint/resolved-snapshot.json
- old_digest: 3bfb99265595afe183f00c4a223134178b24ecdaaaa3c7a3136853d28cf2d9ee
- current_digest: 3bfb99265595afe183f00c4a223134178b24ecdaaaa3c7a3136853d28cf2d9ee
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300119-7Z59F0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300119-7Z59F0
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.7Z59F0.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc text import modal"
Result: Tab from OK did not return to Locale before implementation. Passed after the fix.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.7Z59F0.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc text conversion|Calc fixed ruler|Calc text import|Calc clipboard format|Calc paste confirmation|Calc Paste Special|radio response|modified group arrows"
Command: cd apps/office && npm run test:calc -- csv-splits calc-cell-clipboard calc-clipboard-text-import calc-text-to-columns --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass
Evidence: sc/uiconfig/scalc/ui/textimportcsv.ui positions, scuiasciiopt.cxx GetSeparators and SC_TEXTTOCOLUMNS visibility, csvgrid.cxx and csvruler.cxx KeyInput, and vcl/source/window/dlgctrl.cxx Tab, arrow and default response handling. Chrome verified the modal cycle, modified group arrows, ruler Space, a single grid stop, cancellation, Enter disarm, C2 value 21 and grid focus.
Scope: Connected Calc import dialogs and shared focus travel. No changes to parsing or file I/O. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

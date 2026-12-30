---
id: "202612300056-80TEC5"
title: "Align Calc Paste Special dialog controls with upstream"
result_summary: "Restore Paste Special focus, preset navigation and deferred comment selection"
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
  updated_at: "2026-12-30T00:57:15.219Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:00:27.198Z"
  updated_by: "CODER"
  note: "Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:00:27.718Z"
  updated_by: "EVALUATOR"
  note: "Restore Paste Special focus, preset navigation and deferred comment selection"
  evaluated_sha: "df213c5cd7488b4034b1dcf3a6fab469877bb260"
  blueprint_digest: "edd7bc4fc14a888d064b52869e72bfb14f0668d4fcd01c3778c5275ced8389de"
  evidence_refs:
    - ".agentplane/tasks/202612300056-80TEC5/README.md"
    - ".agentplane/tasks/202612300056-80TEC5/quality/20261230-010027718-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300056-80TEC5/quality/20261230-010027718-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300056-80TEC5/quality/20261230-010027718-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300056-80TEC5/blueprint/resolved-snapshot.json"
    - "df213c5cd7488b4034b1dcf3a6fab469877bb260"
  findings:
    - "Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "df213c5cd7488b4034b1dcf3a6fab469877bb260"
  message: "🐛 80TEC5 code: Restore Paste Special focus, preset navigation and deferred comment selection"
comments:
  -
    author: "CODER"
    body: "Start: Compare Paste Special controls to source, restore keyboard travel and verify clipboard behavior."
  -
    author: "CODER"
    body: "Verified: Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:57:15.581Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Paste Special controls to source, restore keyboard travel and verify clipboard behavior."
  -
    type: "verify"
    at: "2026-12-30T01:00:27.198Z"
    author: "CODER"
    state: "ok"
    note: "Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:01:33.202Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:01:33.203Z"
doc_updated_by: "CODER"
description: "Audit the existing Calc Paste Special modal, its keyboard navigation, control states and layout against pinned resources. Verify actual paste and focus in Chrome."
sections:
  Summary: |-
    Align Calc Paste Special dialog controls with upstream

    Audit the existing Calc Paste Special modal, its keyboard navigation, control states and layout against pinned resources. Verify actual paste and focus in Chrome.
  Scope: "Calc ScInsertContentsDlg and existing preset state, shared dialog keyboard navigation and targeted Calc browser tests. Keep current clipboard admission and document I/O unchanged."
  Plan: "Focus All, route preset and choice groups through shared VCL travel, preserve deferred preset and disabled content states, keep controls readable on small screens. Verify a real paste, undo and focus."
  Verify Steps: "Compare pinned pastespecial.ui, inscodlg.cxx and VCL dialog travel. Run targeted Calc Chrome scenarios, clipboard and Fill Sheets units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:00:27.198Z — VERIFY — ok

    By: CODER

    Note: Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:00:26.553Z, excerpt_hash=sha256:90553b9cd2ab537d8f73016b73cdb42355990c71cb8c38a7a9a0f78f5211d8c3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300056-80TEC5/blueprint/resolved-snapshot.json
    - old_digest: edd7bc4fc14a888d064b52869e72bfb14f0668d4fcd01c3778c5275ced8389de
    - current_digest: edd7bc4fc14a888d064b52869e72bfb14f0668d4fcd01c3778c5275ced8389de
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300056-80TEC5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300056-80TEC5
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.80TEC5.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc Paste Special"
    Result: Plain text initially selected the external format picker. With the copied Calc type preserved, both focus assertions failed before the fix. Both passed again after strengthening arithmetic and preset travel assertions.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.80TEC5.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc Paste Special|Calc series keyboard|radio response|radio travel|modified group arrows|Calc zoom keyboard"
    Command: cd apps/office && npm run test:calc -- calc-arithmetic-paste calc-paste-shift calc-cell-clipboard calc-fill-sheets calc-paste-notes --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScInsertContentsDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/source/ui/miscdlgs/inscodlg.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScInsertContentsDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/source/ui/miscdlgs/inscodlg.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScInsertContentsDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/source/ui/miscdlgs/inscodlg.ts
    Result: pass
    Evidence: sc/uiconfig/scalc/ui/pastespecial.ui sets paste_all focus. inscodlg.cxx ShortCutHdl and SetInsContentsCmdBits include notes for Transpose All. VCL dlgctrl.cxx routes group travel. Chrome checked an isolated page clipboard, Tab wrap, modified arrows, immediate and deferred presets, width at 320x420, 8+42=50 in C1, grid focus and undo to 8.
    Scope: Existing content types only. Object insertion remains unsupported. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc Paste Special dialog controls with upstream

Audit the existing Calc Paste Special modal, its keyboard navigation, control states and layout against pinned resources. Verify actual paste and focus in Chrome.

## Scope

Calc ScInsertContentsDlg and existing preset state, shared dialog keyboard navigation and targeted Calc browser tests. Keep current clipboard admission and document I/O unchanged.

## Plan

Focus All, route preset and choice groups through shared VCL travel, preserve deferred preset and disabled content states, keep controls readable on small screens. Verify a real paste, undo and focus.

## Verify Steps

Compare pinned pastespecial.ui, inscodlg.cxx and VCL dialog travel. Run targeted Calc Chrome scenarios, clipboard and Fill Sheets units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:00:27.198Z — VERIFY — ok

By: CODER

Note: Passed 55 targeted Calc unit tests, 9 Chrome scenarios including 2 rerun with stronger assertions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:00:26.553Z, excerpt_hash=sha256:90553b9cd2ab537d8f73016b73cdb42355990c71cb8c38a7a9a0f78f5211d8c3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300056-80TEC5/blueprint/resolved-snapshot.json
- old_digest: edd7bc4fc14a888d064b52869e72bfb14f0668d4fcd01c3778c5275ced8389de
- current_digest: edd7bc4fc14a888d064b52869e72bfb14f0668d4fcd01c3778c5275ced8389de
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300056-80TEC5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300056-80TEC5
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.80TEC5.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc Paste Special"
Result: Plain text initially selected the external format picker. With the copied Calc type preserved, both focus assertions failed before the fix. Both passed again after strengthening arithmetic and preset travel assertions.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.80TEC5.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc Paste Special|Calc series keyboard|radio response|radio travel|modified group arrows|Calc zoom keyboard"
Command: cd apps/office && npm run test:calc -- calc-arithmetic-paste calc-paste-shift calc-cell-clipboard calc-fill-sheets calc-paste-notes --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScInsertContentsDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/source/ui/miscdlgs/inscodlg.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScInsertContentsDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/source/ui/miscdlgs/inscodlg.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScInsertContentsDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/source/ui/miscdlgs/inscodlg.ts
Result: pass
Evidence: sc/uiconfig/scalc/ui/pastespecial.ui sets paste_all focus. inscodlg.cxx ShortCutHdl and SetInsContentsCmdBits include notes for Transpose All. VCL dlgctrl.cxx routes group travel. Chrome checked an isolated page clipboard, Tab wrap, modified arrows, immediate and deferred presets, width at 320x420, 8+42=50 in C1, grid focus and undo to 8.
Scope: Existing content types only. Object insertion remains unsupported. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

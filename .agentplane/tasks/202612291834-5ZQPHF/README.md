---
id: "202612291834-5ZQPHF"
title: "Audit remaining custom dialog panels and compact layout"
result_summary: "Keep Calc Data Form fields visible and align record keyboard controls"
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
  updated_at: "2026-12-29T18:35:19.557Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:39:22.558Z"
  updated_by: "CODER"
  note: "Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:39:23.067Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc Data Form fields visible and align record keyboard controls"
  evaluated_sha: "085d88572afcadaa3e5a958560475babdeeffbcd"
  blueprint_digest: "615042ad029a515995e43b340ae7e50368d860adc9dc49dfe95178c9bea491c8"
  evidence_refs:
    - ".agentplane/tasks/202612291834-5ZQPHF/README.md"
    - ".agentplane/tasks/202612291834-5ZQPHF/quality/20261229-183923067-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291834-5ZQPHF/quality/20261229-183923067-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291834-5ZQPHF/quality/20261229-183923067-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291834-5ZQPHF/blueprint/resolved-snapshot.json"
    - "085d88572afcadaa3e5a958560475babdeeffbcd"
  findings:
    - "Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "085d88572afcadaa3e5a958560475babdeeffbcd"
  message: "🐛 5ZQPHF code: Keep Calc Data Form fields visible and align record keyboard controls"
comments:
  -
    author: "CODER"
    body: "Start: Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths."
  -
    author: "CODER"
    body: "Verified: Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:35:19.920Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths."
  -
    type: "verify"
    at: "2026-12-29T18:39:22.558Z"
    author: "CODER"
    state: "ok"
    note: "Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:40:28.223Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:40:28.224Z"
doc_updated_by: "CODER"
description: "Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome."
sections:
  Summary: |-
    Audit remaining custom dialog panels and compact layout

    Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.
  Scope: |-
    - In scope: Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.
    - Out of scope: unrelated refactors not required for "Audit remaining custom dialog panels and compact layout".
  Plan: "Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths."
  Verify Steps: "Compare dataform.ui and source event handlers, inspect connected dialog panel backgrounds, run targeted Calc Data Form model and Chrome checks with compact and desktop viewports, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:39:22.558Z — VERIFY — ok

    By: CODER

    Note: Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:39:21.915Z, excerpt_hash=sha256:84af28bacb3afb408ecd275973be04ca07c7e74a83144c952f7a6a9f7f3b88d1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291834-5ZQPHF/blueprint/resolved-snapshot.json
    - old_digest: 615042ad029a515995e43b340ae7e50368d860adc9dc49dfe95178c9bea491c8
    - current_digest: 615042ad029a515995e43b340ae7e50368d860adc9dc49dfe95178c9bea491c8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291834-5ZQPHF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291834-5ZQPHF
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
    Command: cd apps/office && npm run test:calc -- calc-data-form.test.tsx calc-clear-contents.test.tsx calc-sheet-delete.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.5ZQPHF.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=45000 -g "Calc Data Form|Calc delete dialogs|Calc delete contents|Calc deletion dialogs"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/miscdlgs/ScDataFormDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/miscdlgs/ScDataFormDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/miscdlgs/ScDataFormDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
    Command: node <<'JS'
    const ts=require('typescript'),fs=require('fs');
    const files=require("child_process").execSync("rg -l 'role=\x22(alert)?dialog\x22|<dialog' apps/office/src -g '*.tsx' -g '!*test*'").toString().trim().split('
    ');
    let n=0,common=0,children=0,white=0;
    for(const f of files){
    const src=ts.createSourceFile(f,fs.readFileSync(f,'utf8'),ts.ScriptTarget.Latest,true);
    function visit(el){if(ts.isJsxOpeningElement(el)||ts.isJsxSelfClosingElement(el)){
    const t=el.getText();if(el.tagName.getText()==='dialog'||el.attributes.properties.some(a=>/^role="(alert)?dialog"$/.test(a.getText()))){
    n++;
    if(/office-dialog-panel|data-(writer|office)-modal-panel/.test(t)) common++;
    else if(/bg-white/.test(t)) white++;
    else if(/data-(writer|office)-modal-panel|office-dialog-panel/.test(el.parent.getText())) children++;
    else console.log(f.split('/').at(-1),t.match(/className=.{0,88}/)?.[0])
    }}
    ts.forEachChild(el,visit)}
    visit(src)}
    console.log({n,common,children,white});
    JS
    Result: pass
    Evidence: Compared pinned dataform.ui New default and Alt mnemonics with datafdlg.cxx SetButtonState and record handlers. Before correction Chrome reported first input viewport ratio zero at 320px. Verified focus wrap, editing, Enter, Alt+P/R/X/C and opaque panels at 320, 390 with 22px text, 640 and 1280 widths. Deletion panels also passed. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Static scan of 116 literal dialog declarations found 71 direct panel markers, 36 subtrees with panel markers, 7 direct white classes and 2 exceptions confirmed manually (NewStyleDialog white child and Consolidate actions background). Browser checks limited to Data Form and deletion dialogs.
id_source: "generated"
---
## Summary

Audit remaining custom dialog panels and compact layout

Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.

## Scope

- In scope: Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.
- Out of scope: unrelated refactors not required for "Audit remaining custom dialog panels and compact layout".

## Plan

Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths.

## Verify Steps

Compare dataform.ui and source event handlers, inspect connected dialog panel backgrounds, run targeted Calc Data Form model and Chrome checks with compact and desktop viewports, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:39:22.558Z — VERIFY — ok

By: CODER

Note: Passed 18 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:39:21.915Z, excerpt_hash=sha256:84af28bacb3afb408ecd275973be04ca07c7e74a83144c952f7a6a9f7f3b88d1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291834-5ZQPHF/blueprint/resolved-snapshot.json
- old_digest: 615042ad029a515995e43b340ae7e50368d860adc9dc49dfe95178c9bea491c8
- current_digest: 615042ad029a515995e43b340ae7e50368d860adc9dc49dfe95178c9bea491c8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291834-5ZQPHF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291834-5ZQPHF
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
Command: cd apps/office && npm run test:calc -- calc-data-form.test.tsx calc-clear-contents.test.tsx calc-sheet-delete.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.5ZQPHF.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=45000 -g "Calc Data Form|Calc delete dialogs|Calc delete contents|Calc deletion dialogs"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/miscdlgs/ScDataFormDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/miscdlgs/ScDataFormDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/miscdlgs/ScDataFormDlg.tsx apps/office/src/vcl/browser/dialog-controls.ts
Command: node <<'JS'
const ts=require('typescript'),fs=require('fs');
const files=require("child_process").execSync("rg -l 'role=\x22(alert)?dialog\x22|<dialog' apps/office/src -g '*.tsx' -g '!*test*'").toString().trim().split('
');
let n=0,common=0,children=0,white=0;
for(const f of files){
const src=ts.createSourceFile(f,fs.readFileSync(f,'utf8'),ts.ScriptTarget.Latest,true);
function visit(el){if(ts.isJsxOpeningElement(el)||ts.isJsxSelfClosingElement(el)){
const t=el.getText();if(el.tagName.getText()==='dialog'||el.attributes.properties.some(a=>/^role="(alert)?dialog"$/.test(a.getText()))){
n++;
if(/office-dialog-panel|data-(writer|office)-modal-panel/.test(t)) common++;
else if(/bg-white/.test(t)) white++;
else if(/data-(writer|office)-modal-panel|office-dialog-panel/.test(el.parent.getText())) children++;
else console.log(f.split('/').at(-1),t.match(/className=.{0,88}/)?.[0])
}}
ts.forEachChild(el,visit)}
visit(src)}
console.log({n,common,children,white});
JS
Result: pass
Evidence: Compared pinned dataform.ui New default and Alt mnemonics with datafdlg.cxx SetButtonState and record handlers. Before correction Chrome reported first input viewport ratio zero at 320px. Verified focus wrap, editing, Enter, Alt+P/R/X/C and opaque panels at 320, 390 with 22px text, 640 and 1280 widths. Deletion panels also passed. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Static scan of 116 literal dialog declarations found 71 direct panel markers, 36 subtrees with panel markers, 7 direct white classes and 2 exceptions confirmed manually (NewStyleDialog white child and Consolidate actions background). Browser checks limited to Data Form and deletion dialogs.

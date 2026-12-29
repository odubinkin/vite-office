---
id: "202612291239-12WS71"
title: "Align Writer and Calc context menu access keys with VCL"
result_summary: "Resolve Writer and Calc popup access keys using native context labels"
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
  updated_at: "2026-12-29T12:39:54.360Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T12:48:58.348Z"
  updated_by: "CODER"
  note: "Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T12:49:03.054Z"
  updated_by: "EVALUATOR"
  note: "Resolve Writer and Calc popup access keys using native context labels"
  evaluated_sha: "a5d9bd2fd8ae5a1ce568363b4566f5b0b950982a"
  blueprint_digest: "8daf332233c2d94e469f12681b626d70db31fa28cefee4b885f79eedb013bb3c"
  evidence_refs:
    - ".agentplane/tasks/202612291239-12WS71/README.md"
    - ".agentplane/tasks/202612291239-12WS71/quality/20261229-124903054-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291239-12WS71/quality/20261229-124903054-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291239-12WS71/quality/20261229-124903054-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291239-12WS71/blueprint/resolved-snapshot.json"
    - "a5d9bd2fd8ae5a1ce568363b4566f5b0b950982a"
  findings:
    - "Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "a5d9bd2fd8ae5a1ce568363b4566f5b0b950982a"
  message: "🐛 12WS71 code: Resolve Writer and Calc popup access keys using native context labels"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct existing context menu letter handling."
  -
    author: "CODER"
    body: "Verified: Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T12:39:55.088Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing context menu letter handling."
  -
    type: "verify"
    at: "2026-12-29T12:48:58.348Z"
    author: "CODER"
    state: "ok"
    note: "Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T12:57:35.014Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T12:57:35.019Z"
doc_updated_by: "CODER"
description: "Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests."
sections:
  Summary: |-
    Align Writer and Calc context menu access keys with VCL

    Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.
  Scope: |-
    - In scope: Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.
    - Out of scope: unrelated refactors not required for "Align Writer and Calc context menu access keys with VCL".
  Plan: "Compare popup menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing context menu input and resource projection, run targeted checks and close."
  Verify Steps: |-
    1. Compare context menu keys and labels with pinned VCL and XCU catalogs.
    2. Run targeted context menu unit and browser tests including access key regressions and verify resource generation.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T12:48:58.348Z — VERIFY — ok

    By: CODER

    Note: Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:48:52.681Z, excerpt_hash=sha256:64324adeaa5c8cb8a659b72261b36a9f11065e295727f2f8cd3fe68043fcdb72

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291239-12WS71/blueprint/resolved-snapshot.json
    - old_digest: 8daf332233c2d94e469f12681b626d70db31fa28cefee4b885f79eedb013bb3c
    - current_digest: 8daf332233c2d94e469f12681b626d70db31fa28cefee4b885f79eedb013bb3c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291239-12WS71

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291239-12WS71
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
    Command: npm run generate:writer-resources && npm run generate:calc-resources
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-command-popup native-popup native-disabled-popup native-empty-popup CommandMenuBar --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-sheet-popup calc-cell-context --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
    Command: npm run check:writer-resources && npm run check:calc-resources
    Command: node_modules/.bin/playwright test --config apps/office/playwright.12WS71.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts apps/office/src/sc/uiconfig/scalc/popupmenu/sheettab.ts apps/office/src/sw/browser/presentation/native-command-popup.test.tsx scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts apps/office/src/sc/uiconfig/scalc/popupmenu/sheettab.ts apps/office/src/sw/browser/presentation/native-command-popup.test.tsx scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts apps/office/src/sc/uiconfig/scalc/popupmenu/sheettab.ts apps/office/src/sw/browser/presentation/native-command-popup.test.tsx scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts
    Command: node -e 'const assert=require("node:assert/strict");for(const path of process.argv.slice(1)){const prev=JSON.parse(require("node:child_process").execFileSync("git",["show","HEAD:"+path],{maxBuffer:1e7}));const next=JSON.parse(require("node:fs").readFileSync(path,"utf8"));for(const [k,v] of Object.entries(next.surfaces)){if(!k.startsWith("popup")&&!["cell","celledit","formulabar","audit","pagebreak","rowheader","colheader","sheettab"].includes(k))continue;let count=0;next.surfaces[k]=JSON.parse(JSON.stringify(v),(key,val)=>{if(key==="mnemonic"){count++;return undefined}return val});console.log(k,count)}assert.deepEqual(next,prev)}' apps/office/src/{sw/uiconfig/swriter/writer,sc/uiconfig/scalc/calc}-ui.generated.json
    Result: pass
    Evidence: Pinned MenuFloatingWindow::KeyInput and MenuItemList::SearchItem. Both Chrome mnemonic tests failed before implementation. The first generator run exposed an omitted argument declaration, fixed before generation. The initial Calc test expected confirmation for an empty sheet. Updated the fixture to populate A1 before deletion and checked that cancellation preserves its value. Writer Character submenu and child access, disabled duplicates and nested local commands verified. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Before commit the JSON comparison found only 185 added mnemonic fields across 13 popup graphs.
    Scope: Existing shared popup presenter and generated Writer and Calc context menu placements. Browser tests exercise representative menus, with resource comparison for all generated surfaces.
id_source: "generated"
---
## Summary

Align Writer and Calc context menu access keys with VCL

Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.

## Scope

- In scope: Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.
- Out of scope: unrelated refactors not required for "Align Writer and Calc context menu access keys with VCL".

## Plan

Compare popup menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing context menu input and resource projection, run targeted checks and close.

## Verify Steps

1. Compare context menu keys and labels with pinned VCL and XCU catalogs.
2. Run targeted context menu unit and browser tests including access key regressions and verify resource generation.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T12:48:58.348Z — VERIFY — ok

By: CODER

Note: Passed 99 Writer, 3 Calc and 91 shared menu tests, 13 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:48:52.681Z, excerpt_hash=sha256:64324adeaa5c8cb8a659b72261b36a9f11065e295727f2f8cd3fe68043fcdb72

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291239-12WS71/blueprint/resolved-snapshot.json
- old_digest: 8daf332233c2d94e469f12681b626d70db31fa28cefee4b885f79eedb013bb3c
- current_digest: 8daf332233c2d94e469f12681b626d70db31fa28cefee4b885f79eedb013bb3c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291239-12WS71

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291239-12WS71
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

Command: npm run generate:writer-resources && npm run generate:calc-resources
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-command-popup native-popup native-disabled-popup native-empty-popup CommandMenuBar --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-sheet-popup calc-cell-context --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
Command: npm run check:writer-resources && npm run check:calc-resources
Command: node_modules/.bin/playwright test --config apps/office/playwright.12WS71.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts apps/office/src/sc/uiconfig/scalc/popupmenu/sheettab.ts apps/office/src/sw/browser/presentation/native-command-popup.test.tsx scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts apps/office/src/sc/uiconfig/scalc/popupmenu/sheettab.ts apps/office/src/sw/browser/presentation/native-command-popup.test.tsx scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandPopupMenu.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts apps/office/src/sc/uiconfig/scalc/popupmenu/sheettab.ts apps/office/src/sw/browser/presentation/native-command-popup.test.tsx scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts
Command: node -e 'const assert=require("node:assert/strict");for(const path of process.argv.slice(1)){const prev=JSON.parse(require("node:child_process").execFileSync("git",["show","HEAD:"+path],{maxBuffer:1e7}));const next=JSON.parse(require("node:fs").readFileSync(path,"utf8"));for(const [k,v] of Object.entries(next.surfaces)){if(!k.startsWith("popup")&&!["cell","celledit","formulabar","audit","pagebreak","rowheader","colheader","sheettab"].includes(k))continue;let count=0;next.surfaces[k]=JSON.parse(JSON.stringify(v),(key,val)=>{if(key==="mnemonic"){count++;return undefined}return val});console.log(k,count)}assert.deepEqual(next,prev)}' apps/office/src/{sw/uiconfig/swriter/writer,sc/uiconfig/scalc/calc}-ui.generated.json
Result: pass
Evidence: Pinned MenuFloatingWindow::KeyInput and MenuItemList::SearchItem. Both Chrome mnemonic tests failed before implementation. The first generator run exposed an omitted argument declaration, fixed before generation. The initial Calc test expected confirmation for an empty sheet. Updated the fixture to populate A1 before deletion and checked that cancellation preserves its value. Writer Character submenu and child access, disabled duplicates and nested local commands verified. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Before commit the JSON comparison found only 185 added mnemonic fields across 13 popup graphs.
Scope: Existing shared popup presenter and generated Writer and Calc context menu placements. Browser tests exercise representative menus, with resource comparison for all generated surfaces.

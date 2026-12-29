---
id: "202612291220-YKVHKK"
title: "Align shared menu mnemonic lookup with VCL"
result_summary: "Resolve Writer and Calc menu mnemonics from pinned resources and VCL rules"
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
  updated_at: "2026-12-29T12:20:52.139Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T12:26:46.378Z"
  updated_by: "CODER"
  note: "Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T12:26:48.605Z"
  updated_by: "EVALUATOR"
  note: "Resolve Writer and Calc menu mnemonics from pinned resources and VCL rules"
  evaluated_sha: "52a8dd158f593bc5a5021eaa00666dac5e64ebf6"
  blueprint_digest: "a2ad79b13d59d9dc24aaa750c06854577693102e357e83f2e61a3ca6ad013e05"
  evidence_refs:
    - ".agentplane/tasks/202612291220-YKVHKK/README.md"
    - ".agentplane/tasks/202612291220-YKVHKK/quality/20261229-122648605-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291220-YKVHKK/quality/20261229-122648605-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291220-YKVHKK/quality/20261229-122648605-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291220-YKVHKK/blueprint/resolved-snapshot.json"
    - "52a8dd158f593bc5a5021eaa00666dac5e64ebf6"
  findings:
    - "Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "52a8dd158f593bc5a5021eaa00666dac5e64ebf6"
  message: "🐛 YKVHKK code: Resolve Writer and Calc menu mnemonics from pinned resources and VCL rules"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct existing menu letter selection."
  -
    author: "CODER"
    body: "Verified: Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T12:20:52.521Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing menu letter selection."
  -
    type: "verify"
    at: "2026-12-29T12:26:46.378Z"
    author: "CODER"
    state: "ok"
    note: "Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T12:31:58.933Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T12:31:58.937Z"
doc_updated_by: "CODER"
description: "Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests."
sections:
  Summary: |-
    Align shared menu mnemonic lookup with VCL

    Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.
  Scope: |-
    - In scope: Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.
    - Out of scope: unrelated refactors not required for "Align shared menu mnemonic lookup with VCL".
  Plan: "Compare menu mnemonics with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu letter handling, run targeted checks and close."
  Verify Steps: |-
    1. Compare menu character lookup with pinned VCL and command resources.
    2. Run targeted menu tests including mnemonic regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T12:26:46.378Z — VERIFY — ok

    By: CODER

    Note: Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:26:44.543Z, excerpt_hash=sha256:2232cd4dd47f4ed0bd8c47a3aadc5ed764890438457267622b31205af78e9ff9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291220-YKVHKK/blueprint/resolved-snapshot.json
    - old_digest: a2ad79b13d59d9dc24aaa750c06854577693102e357e83f2e61a3ca6ad013e05
    - current_digest: a2ad79b13d59d9dc24aaa750c06854577693102e357e83f2e61a3ca6ad013e05
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291220-YKVHKK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291220-YKVHKK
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
    Command: (cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000) && (cd apps/office && npm run test:writer -- CommandMenuBar --maxWorkers=1 --testTimeout=120000) && npm run check:writer-resources && npm run check:calc-resources
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YKVHKK.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/sc/uiconfig/scalc/menubar/menubar.ts apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts apps/office/src/sw/uiconfig/swriter/ui-resource.ts scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts apps/office/src/framework/browser/presentation/menu-mnemonics.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/sc/uiconfig/scalc/menubar/menubar.ts apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts apps/office/src/sw/uiconfig/swriter/ui-resource.ts scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts apps/office/src/framework/browser/presentation/menu-mnemonics.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/sc/uiconfig/scalc/menubar/menubar.ts apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts apps/office/src/sw/uiconfig/swriter/ui-resource.ts scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts apps/office/src/framework/browser/presentation/menu-mnemonics.ts
    Command: node -e 'const assert=require("node:assert/strict");for(const path of process.argv.slice(1)){let n=0;const prev=JSON.parse(require("node:child_process").execFileSync("git",["show","HEAD:"+path],{maxBuffer:1e7}));const next=JSON.parse(require("node:fs").readFileSync(path,"utf8"),(k,v)=>{if(k==="mnemonic"){n++;return undefined}return v});assert.deepEqual(next,prev);console.log(path,n)}' apps/office/src/{sw/uiconfig/swriter/writer,sc/uiconfig/scalc/calc}-ui.generated.json
    Result: pass
    Evidence: VCL mnemonic.cxx, menu.cxx, menuitemlist.cxx, menufloatingwindow.cxx and menubarwindow.cxx. Two failing cases before implementation. Verified automatic allocation, disabled entries, duplicate cycling and unique command execution. Checked F10 then O and Edit then A in both editors using installed Chrome with temporary local configuration removed after testing. Compared JSON to parent before committing, only 99 Writer and 268 Calc mnemonic fields added. Scoped diagnostics include test setup and Node types.
    Scope: Existing menubar and nested menu keyboard handling, English pinned resources. Standalone context menus and global Alt shortcuts are outside these checks.
id_source: "generated"
---
## Summary

Align shared menu mnemonic lookup with VCL

Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.

## Scope

- In scope: Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.
- Out of scope: unrelated refactors not required for "Align shared menu mnemonic lookup with VCL".

## Plan

Compare menu mnemonics with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu letter handling, run targeted checks and close.

## Verify Steps

1. Compare menu character lookup with pinned VCL and command resources.
2. Run targeted menu tests including mnemonic regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T12:26:46.378Z — VERIFY — ok

By: CODER

Note: Passed 91 shared and 24 Writer menu tests, 9 Chrome scenarios, resource checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:26:44.543Z, excerpt_hash=sha256:2232cd4dd47f4ed0bd8c47a3aadc5ed764890438457267622b31205af78e9ff9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291220-YKVHKK/blueprint/resolved-snapshot.json
- old_digest: a2ad79b13d59d9dc24aaa750c06854577693102e357e83f2e61a3ca6ad013e05
- current_digest: a2ad79b13d59d9dc24aaa750c06854577693102e357e83f2e61a3ca6ad013e05
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291220-YKVHKK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291220-YKVHKK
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
Command: (cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000) && (cd apps/office && npm run test:writer -- CommandMenuBar --maxWorkers=1 --testTimeout=120000) && npm run check:writer-resources && npm run check:calc-resources
Command: node_modules/.bin/playwright test --config apps/office/playwright.YKVHKK.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/sc/uiconfig/scalc/menubar/menubar.ts apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts apps/office/src/sw/uiconfig/swriter/ui-resource.ts scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts apps/office/src/framework/browser/presentation/menu-mnemonics.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/sc/uiconfig/scalc/menubar/menubar.ts apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts apps/office/src/sw/uiconfig/swriter/ui-resource.ts scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts apps/office/src/framework/browser/presentation/menu-mnemonics.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/sc/uiconfig/scalc/menubar/menubar.ts apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts apps/office/src/sw/uiconfig/swriter/ui-resource.ts scripts/generate-calc-ui-resources.ts scripts/generate-writer-ui-resources.ts scripts/office-ui-command-catalog.ts apps/office/src/framework/browser/presentation/menu-mnemonics.ts
Command: node -e 'const assert=require("node:assert/strict");for(const path of process.argv.slice(1)){let n=0;const prev=JSON.parse(require("node:child_process").execFileSync("git",["show","HEAD:"+path],{maxBuffer:1e7}));const next=JSON.parse(require("node:fs").readFileSync(path,"utf8"),(k,v)=>{if(k==="mnemonic"){n++;return undefined}return v});assert.deepEqual(next,prev);console.log(path,n)}' apps/office/src/{sw/uiconfig/swriter/writer,sc/uiconfig/scalc/calc}-ui.generated.json
Result: pass
Evidence: VCL mnemonic.cxx, menu.cxx, menuitemlist.cxx, menufloatingwindow.cxx and menubarwindow.cxx. Two failing cases before implementation. Verified automatic allocation, disabled entries, duplicate cycling and unique command execution. Checked F10 then O and Edit then A in both editors using installed Chrome with temporary local configuration removed after testing. Compared JSON to parent before committing, only 99 Writer and 268 Calc mnemonic fields added. Scoped diagnostics include test setup and Node types.
Scope: Existing menubar and nested menu keyboard handling, English pinned resources. Standalone context menus and global Alt shortcuts are outside these checks.

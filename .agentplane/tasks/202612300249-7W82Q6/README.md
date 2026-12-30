---
id: "202612300249-7W82Q6"
title: "Keep toolbar combo editing intact through responsive reflow"
result_summary: "Keep active toolbar font and size fields visible during resize"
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
  updated_at: "2026-12-30T02:49:44.850Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:53:06.351Z"
  updated_by: "CODER"
  note: "Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:53:06.910Z"
  updated_by: "EVALUATOR"
  note: "Keep active toolbar font and size fields visible during resize"
  evaluated_sha: "43141e914ac97cf9a3832d0780988693f423892e"
  blueprint_digest: "8f61f50a44e3a477bcda8c36038d3fabdf5b6c3e0a318ee4439898f5d682013a"
  evidence_refs:
    - ".agentplane/tasks/202612300249-7W82Q6/README.md"
    - ".agentplane/tasks/202612300249-7W82Q6/quality/20261230-025306910-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300249-7W82Q6/quality/20261230-025306910-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300249-7W82Q6/quality/20261230-025306910-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300249-7W82Q6/blueprint/resolved-snapshot.json"
    - "43141e914ac97cf9a3832d0780988693f423892e"
  findings:
    - "Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "43141e914ac97cf9a3832d0780988693f423892e"
  message: "🐛 7W82Q6 code: Keep active toolbar font and size fields visible during resize"
comments:
  -
    author: "CODER"
    body: "Start: Inspect font and size editing during toolbar resize in Calc and Writer."
  -
    author: "CODER"
    body: "Verified: Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:49:45.206Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect font and size editing during toolbar resize in Calc and Writer."
  -
    type: "verify"
    at: "2026-12-30T02:53:06.351Z"
    author: "CODER"
    state: "ok"
    note: "Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:54:23.815Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:54:23.815Z"
doc_updated_by: "CODER"
description: "Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost."
sections:
  Summary: |-
    Keep toolbar combo editing intact through responsive reflow

    Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.
  Scope: |-
    - In scope: Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.
    - Out of scope: unrelated refactors not required for "Keep toolbar combo editing intact through responsive reflow".
  Plan: "Trace active toolbar combo drafts and popups during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:53:06.351Z — VERIFY — ok

    By: CODER

    Note: Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:53:05.652Z, excerpt_hash=sha256:b0249a2f9e805bf7de75fe6bfdd07f0dad36619c5bd17544fb3075af8eaf4138

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300249-7W82Q6/blueprint/resolved-snapshot.json
    - old_digest: 8f61f50a44e3a477bcda8c36038d3fabdf5b6c3e0a318ee4439898f5d682013a
    - current_digest: 8f61f50a44e3a477bcda8c36038d3fabdf5b6c3e0a318ee4439898f5d682013a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300249-7W82Q6

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300249-7W82Q6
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7W82Q6.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "active combo"
    Result: fail before fix. At 320px the active size field was fully clipped in both editors and the active font field disappeared in Writer. All four focused scenarios passed after fitting the editor before adjacent commands.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.7W82Q6.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts
    Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader CommandToolbar toolbar-clipping toolbar-focus native-font-size-box native-font-size-controller native-font-size.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/toolbar-clipping.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/toolbar-clipping.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/toolbar-clipping.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
    Result: pass. 27 Chrome toolbar cases and 28 unit tests.
    Evidence: Pinned svx/source/tbxctrls/tbcontrl.cxx SvxFontNameBox_Base::FocusOutHdl resets pending changes on focus loss and DoKeyInput handles explicit Escape. VCL ToolBox::Resize reallocates controls. Verified selection direction, dropdown and popup visibility, Enter and Escape without refocusing the input.
    Scope: Active editable toolbar combos on resize. Browser adaptation of native behavior in Chrome, no live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep toolbar combo editing intact through responsive reflow

Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.

## Scope

- In scope: Audit active font and size controls in Writer and Calc during width changes. Preserve editing, selection, popup and explicit accept or cancel behavior where currently lost.
- Out of scope: unrelated refactors not required for "Keep toolbar combo editing intact through responsive reflow".

## Plan

Trace active toolbar combo drafts and popups during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:53:06.351Z — VERIFY — ok

By: CODER

Note: Passed 27 Chrome toolbar scenarios, 28 targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:53:05.652Z, excerpt_hash=sha256:b0249a2f9e805bf7de75fe6bfdd07f0dad36619c5bd17544fb3075af8eaf4138

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300249-7W82Q6/blueprint/resolved-snapshot.json
- old_digest: 8f61f50a44e3a477bcda8c36038d3fabdf5b6c3e0a318ee4439898f5d682013a
- current_digest: 8f61f50a44e3a477bcda8c36038d3fabdf5b6c3e0a318ee4439898f5d682013a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300249-7W82Q6

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300249-7W82Q6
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.7W82Q6.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "active combo"
Result: fail before fix. At 320px the active size field was fully clipped in both editors and the active font field disappeared in Writer. All four focused scenarios passed after fitting the editor before adjacent commands.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.7W82Q6.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts
Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader CommandToolbar toolbar-clipping toolbar-focus native-font-size-box native-font-size-controller native-font-size.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/toolbar-clipping.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/toolbar-clipping.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/toolbar-clipping.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
Result: pass. 27 Chrome toolbar cases and 28 unit tests.
Evidence: Pinned svx/source/tbxctrls/tbcontrl.cxx SvxFontNameBox_Base::FocusOutHdl resets pending changes on focus loss and DoKeyInput handles explicit Escape. VCL ToolBox::Resize reallocates controls. Verified selection direction, dropdown and popup visibility, Enter and Escape without refocusing the input.
Scope: Active editable toolbar combos on resize. Browser adaptation of native behavior in Chrome, no live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.

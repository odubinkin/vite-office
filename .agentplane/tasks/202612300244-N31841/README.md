---
id: "202612300244-N31841"
title: "Audit toolbar overflow indicators and focus during resize"
result_summary: "Preserve keyboard focus when Writer and Calc toolbar overflow changes"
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
  updated_at: "2026-12-30T02:44:22.724Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:47:55.978Z"
  updated_by: "CODER"
  note: "Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:47:56.499Z"
  updated_by: "EVALUATOR"
  note: "Preserve keyboard focus when Writer and Calc toolbar overflow changes"
  evaluated_sha: "6cdee65cb8178a1a777fde1f663e4ba6320a3082"
  blueprint_digest: "7a72fd04e1bd814f1049641a2c14289843939f113d7f9d939fc5ddc58304128b"
  evidence_refs:
    - ".agentplane/tasks/202612300244-N31841/README.md"
    - ".agentplane/tasks/202612300244-N31841/quality/20261230-024756499-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300244-N31841/quality/20261230-024756499-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300244-N31841/quality/20261230-024756499-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300244-N31841/blueprint/resolved-snapshot.json"
    - "6cdee65cb8178a1a777fde1f663e4ba6320a3082"
  findings:
    - "Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6cdee65cb8178a1a777fde1f663e4ba6320a3082"
  message: "🐛 N31841 code: Preserve keyboard focus when Writer and Calc toolbar overflow changes"
comments:
  -
    author: "CODER"
    body: "Start: Inspect toolbar overflow focus in Calc and Writer."
  -
    author: "CODER"
    body: "Verified: Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:44:23.101Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect toolbar overflow focus in Calc and Writer."
  -
    type: "verify"
    at: "2026-12-30T02:47:55.978Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:49:01.410Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:49:01.411Z"
doc_updated_by: "CODER"
description: "Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes."
sections:
  Summary: |-
    Audit toolbar overflow indicators and focus during resize

    Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.
  Scope: |-
    - In scope: Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.
    - Out of scope: unrelated refactors not required for "Audit toolbar overflow indicators and focus during resize".
  Plan: "Trace toolbar clipping, indicator and focus during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:47:55.978Z — VERIFY — ok

    By: CODER

    Note: Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:47:55.328Z, excerpt_hash=sha256:b0249a2f9e805bf7de75fe6bfdd07f0dad36619c5bd17544fb3075af8eaf4138

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300244-N31841/blueprint/resolved-snapshot.json
    - old_digest: 7a72fd04e1bd814f1049641a2c14289843939f113d7f9d939fc5ddc58304128b
    - current_digest: 7a72fd04e1bd814f1049641a2c14289843939f113d7f9d939fc5ddc58304128b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300244-N31841

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300244-N31841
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.N31841.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "overflow resize"
    Result: fail before fix. In both editors the popup and disappearing trigger lost focus on resize. Shrinking the row left focus on a clipped command.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.N31841.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts
    Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader CommandToolbar toolbar-clipping toolbar-focus --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/toolbar-focus.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/toolbar-focus.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/toolbar-focus.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
    Result: pass. 23 Chrome and five unit tests. Replaced findLast with reverse and find to support the project TypeScript library target.
    Evidence: Pinned vcl/source/window/toolbox.cxx ImplDrawMoreIndicator uses CHEVRON. ImplChangeHighlightUpDn selects the last enabled non-clipped item when traveling back from More. Applied that rule to disappearing More and verified focus matches End. Checked resizing with and without an open popup, scroll dismissal, editor focus and Escape.
    Scope: Existing OfficeToolbar overflow. Resize fallback inferred from VCL navigation. Chrome tested without live desktop LibreOffice. Temporary config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit toolbar overflow indicators and focus during resize

Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.

## Scope

- In scope: Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.
- Out of scope: unrelated refactors not required for "Audit toolbar overflow indicators and focus during resize".

## Plan

Trace toolbar clipping, indicator and focus during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:47:55.978Z — VERIFY — ok

By: CODER

Note: Passed 23 Chrome toolbar scenarios, five targeted unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:47:55.328Z, excerpt_hash=sha256:b0249a2f9e805bf7de75fe6bfdd07f0dad36619c5bd17544fb3075af8eaf4138

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300244-N31841/blueprint/resolved-snapshot.json
- old_digest: 7a72fd04e1bd814f1049641a2c14289843939f113d7f9d939fc5ddc58304128b
- current_digest: 7a72fd04e1bd814f1049641a2c14289843939f113d7f9d939fc5ddc58304128b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300244-N31841

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300244-N31841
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.N31841.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts -g "overflow resize"
Result: fail before fix. In both editors the popup and disappearing trigger lost focus on resize. Shrinking the row left focus on a clipped command.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.N31841.config.ts --project shared --workers=1 --timeout=30000 toolbar-navigation.spec.ts
Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader CommandToolbar toolbar-clipping toolbar-focus --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/toolbar-focus.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/toolbar-focus.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/toolbar-focus.ts apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx
Result: pass. 23 Chrome and five unit tests. Replaced findLast with reverse and find to support the project TypeScript library target.
Evidence: Pinned vcl/source/window/toolbox.cxx ImplDrawMoreIndicator uses CHEVRON. ImplChangeHighlightUpDn selects the last enabled non-clipped item when traveling back from More. Applied that rule to disappearing More and verified focus matches End. Checked resizing with and without an open popup, scroll dismissal, editor focus and Escape.
Scope: Existing OfficeToolbar overflow. Resize fallback inferred from VCL navigation. Chrome tested without live desktop LibreOffice. Temporary config copied from .agentplane/tmp/playwright.local.config.ts and removed.

---
id: "202612300704-WSHK1Z"
title: "Verify Writer and Calc toolbar overflow against VCL"
result_summary: "Restore toolbar overflow mnemonics and document focus"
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
  updated_at: "2026-12-30T07:06:07.565Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T07:11:04.629Z"
  updated_by: "CODER"
  note: "Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T07:11:05.382Z"
  updated_by: "EVALUATOR"
  note: "Restore toolbar overflow mnemonics and document focus"
  evaluated_sha: "1440e94dc3a55bf29b08d642d02b3b183f3c8307"
  blueprint_digest: "478c9cd28facdab07c3702464223e343e59f4f8d69437aa0f2bed70bab505b2b"
  evidence_refs:
    - ".agentplane/tasks/202612300704-WSHK1Z/README.md"
    - ".agentplane/tasks/202612300704-WSHK1Z/quality/20261230-071105382-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300704-WSHK1Z/quality/20261230-071105382-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300704-WSHK1Z/quality/20261230-071105382-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300704-WSHK1Z/blueprint/resolved-snapshot.json"
    - "1440e94dc3a55bf29b08d642d02b3b183f3c8307"
  findings:
    - "Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "1440e94dc3a55bf29b08d642d02b3b183f3c8307"
  message: "🐛 WSHK1Z code: Restore toolbar overflow mnemonics and document focus"
comments:
  -
    author: "CODER"
    body: "Start: Verify clipped command resources and restore native overflow menu key dispatch."
  -
    author: "CODER"
    body: "Verified: Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T07:06:07.956Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify clipped command resources and restore native overflow menu key dispatch."
  -
    type: "verify"
    at: "2026-12-30T07:11:04.629Z"
    author: "CODER"
    state: "ok"
    note: "Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T07:15:52.480Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T07:15:52.483Z"
doc_updated_by: "CODER"
description: "Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules."
sections:
  Summary: |-
    Verify Writer and Calc toolbar overflow against VCL

    Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.
  Scope: |-
    - In scope: Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.
    - Out of scope: unrelated refactors not required for "Verify Writer and Calc toolbar overflow against VCL".
  Plan: "Compare ToolBox overflow command presentation and keyboard dispatch with VCL. Decode clipped command icons in both modules, restore missing mnemonic handling, and verify focus after execution and popup routing."
  Verify Steps: "Compare pinned VCL menu sources. Run targeted shared keyboard tests and Chrome toolbar scenarios for Writer and Calc, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T07:11:04.629Z — VERIFY — ok

    By: CODER

    Note: Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:11:03.736Z, excerpt_hash=sha256:721dd4526ee009b05863cf25c8c489a4cb96f86e6dc816cec3260bdaf76711ac

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300704-WSHK1Z/blueprint/resolved-snapshot.json
    - old_digest: 478c9cd28facdab07c3702464223e343e59f4f8d69437aa0f2bed70bab505b2b
    - current_digest: 478c9cd28facdab07c3702464223e343e59f4f8d69437aa0f2bed70bab505b2b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300704-WSHK1Z

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300704-WSHK1Z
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WSHK1Z.config.ts --project shared --workers=1 --timeout=25000 shared/toolbar-navigation.spec.ts -g "overflow dispatches"
    Result: fail before fix. Both menus remained visible for the Bold mnemonic. Browser probe also found body focus after Enter.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WSHK1Z.config.ts --project shared --workers=1 --timeout=25000 shared/toolbar-navigation.spec.ts -g "toolbar cycles|clipped|overflow|Escape on a Calc|single formatting row|Calc keyboard navigation"
    Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test CommandMenuBar-keyboard-ownership.test CommandToolbar.test --maxWorkers=2
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
    Result: pass. Verified clipping and image decoding, disabled Undo, Bold activation, return to Writer and Calc, page break position, popup focus, Escape, pointer travel and resize.
    Evidence: vcl/source/window/toolbox2.cxx UpdateCustomMenu and ExecuteCustomMenu, menu.cxx CreateAutoMnemonics, menufloatingwindow.cxx KeyInput.
    Scope: Mounted standard and formatting toolbars in Chrome. Compared source without desktop execution. Removed temporary probe and Chrome config.
id_source: "generated"
---
## Summary

Verify Writer and Calc toolbar overflow against VCL

Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.

## Scope

- In scope: Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.
- Out of scope: unrelated refactors not required for "Verify Writer and Calc toolbar overflow against VCL".

## Plan

Compare ToolBox overflow command presentation and keyboard dispatch with VCL. Decode clipped command icons in both modules, restore missing mnemonic handling, and verify focus after execution and popup routing.

## Verify Steps

Compare pinned VCL menu sources. Run targeted shared keyboard tests and Chrome toolbar scenarios for Writer and Calc, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T07:11:04.629Z — VERIFY — ok

By: CODER

Note: Passed 14 shared unit tests, 19 Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T07:11:03.736Z, excerpt_hash=sha256:721dd4526ee009b05863cf25c8c489a4cb96f86e6dc816cec3260bdaf76711ac

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300704-WSHK1Z/blueprint/resolved-snapshot.json
- old_digest: 478c9cd28facdab07c3702464223e343e59f4f8d69437aa0f2bed70bab505b2b
- current_digest: 478c9cd28facdab07c3702464223e343e59f4f8d69437aa0f2bed70bab505b2b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300704-WSHK1Z

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300704-WSHK1Z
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.WSHK1Z.config.ts --project shared --workers=1 --timeout=25000 shared/toolbar-navigation.spec.ts -g "overflow dispatches"
Result: fail before fix. Both menus remained visible for the Bold mnemonic. Browser probe also found body focus after Enter.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.WSHK1Z.config.ts --project shared --workers=1 --timeout=25000 shared/toolbar-navigation.spec.ts -g "toolbar cycles|clipped|overflow|Escape on a Calc|single formatting row|Calc keyboard navigation"
Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test CommandMenuBar-keyboard-ownership.test CommandToolbar.test --maxWorkers=2
Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.tsx apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
Result: pass. Verified clipping and image decoding, disabled Undo, Bold activation, return to Writer and Calc, page break position, popup focus, Escape, pointer travel and resize.
Evidence: vcl/source/window/toolbox2.cxx UpdateCustomMenu and ExecuteCustomMenu, menu.cxx CreateAutoMnemonics, menufloatingwindow.cxx KeyInput.
Scope: Mounted standard and formatting toolbars in Chrome. Compared source without desktop execution. Removed temporary probe and Chrome config.

---
id: "202701010857-PJT37V"
title: "Respect VCL toolbar modifiers on Writer and Calc buttons"
result_summary: "Route modified Space and endpoint keys on Writer and Calc toolbars"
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
  updated_at: "2027-01-01T08:57:15.294Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T08:59:51.410Z"
  updated_by: "CODER"
  note: "Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T08:59:51.968Z"
  updated_by: "EVALUATOR"
  note: "Route modified Space and endpoint keys on Writer and Calc toolbars"
  evaluated_sha: "d131f5791b6aba285bf7db7f7155e003cd043aa6"
  blueprint_digest: "c345ef5d8e2aba71f0afd43b7671298f8930b94f09f7201c49c19afc6e93f636"
  evidence_refs:
    - ".agentplane/tasks/202701010857-PJT37V/README.md"
    - ".agentplane/tasks/202701010857-PJT37V/quality/20270101-085951968-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010857-PJT37V/quality/20270101-085951968-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010857-PJT37V/quality/20270101-085951968-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010857-PJT37V/blueprint/resolved-snapshot.json"
    - "d131f5791b6aba285bf7db7f7155e003cd043aa6"
  findings:
    - "Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "d131f5791b6aba285bf7db7f7155e003cd043aa6"
  message: "🐛 PJT37V code: Route modified Space and endpoint keys on Writer and Calc toolbars"
comments:
  -
    author: "CODER"
    body: "Start: Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit."
  -
    author: "CODER"
    body: "Verified: Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T08:57:15.704Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit."
  -
    type: "verify"
    at: "2027-01-01T08:59:51.410Z"
    author: "CODER"
    state: "ok"
    note: "Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:01:04.201Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:01:04.203Z"
doc_updated_by: "CODER"
description: "Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only."
sections:
  Summary: |-
    Respect VCL toolbar modifiers on Writer and Calc buttons

    Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.
  Scope: |-
    - In scope: Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.
    - Out of scope: unrelated refactors not required for "Respect VCL toolbar modifiers on Writer and Calc buttons".
  Plan: "Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit."
  Verify Steps: "Run focused shared toolbar tests, Chrome navigation and popup scenarios for Writer and Calc, build, scoped types, lint, formatting and diff checks. Verify modified Space and Home/End, modified arrows, editor and popup focus."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T08:59:51.410Z — VERIFY — ok

    By: CODER

    Note: Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T08:59:50.689Z, excerpt_hash=sha256:18f71e0eda9ac5fe3d9fc40d302fcbdfa3198c917f8a91896a409cdd95a62cfe

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010857-PJT37V/blueprint/resolved-snapshot.json
    - old_digest: c345ef5d8e2aba71f0afd43b7671298f8930b94f09f7201c49c19afc6e93f636
    - current_digest: c345ef5d8e2aba71f0afd43b7671298f8930b94f09f7201c49c19afc6e93f636
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010857-PJT37V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010857-PJT37V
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
    Compared pinned vcl/source/window/toolbox.cxx ToolBox::KeyInput, ImplOpenItem, ImplChangeHighlightUpDn. Arrow travel checks modifiers, Space and endpoints do not. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.PJT37V.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PJT37V.config.ts --project shared --workers=1 --timeout=45000 shared/toolbar-navigation.spec.ts -g "modified toolbar"
    Result: fail before fix. Evidence: both Writer and Calc toggled Bold to true on Shift+Space.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PJT37V.config.ts --project shared --workers=1 --timeout=45000 shared/toolbar-navigation.spec.ts -g "modified toolbar"
    Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test.tsx CommandToolbar.test.tsx border-popup.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PJT37V.config.ts --project shared --workers=1 --timeout=90000 shared/toolbar-navigation.spec.ts shared/toolbar-popup-focus.spec.ts -g "modified toolbar|toolbar cycles|keyboard navigation treats|routes clipped commands|font size travel|palette travel|opens split palettes|mouse palette restores|overflow dispatches"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/src/svx/browser/tbxctrls/use-toolbox-popup.ts apps/office/e2e/shared/toolbar-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/src/svx/browser/tbxctrls/use-toolbox-popup.ts apps/office/e2e/shared/toolbar-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/src/svx/browser/tbxctrls/use-toolbox-popup.ts apps/office/e2e/shared/toolbar-navigation.spec.ts
    Result: pass. Evidence: 13 shared tests and 17 Chrome scenarios including both reproductions. Scope: docked command buttons, color palette, modifier handling, focus return, clipped endpoints, combo inputs and overflow. Build and scoped static checks passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Respect VCL toolbar modifiers on Writer and Calc buttons

Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.

## Scope

- In scope: Align modified Space and endpoint key behavior of existing docked toolbar commands and split menus with ToolBox::KeyInput. Preserve input and popup ownership and prevent unintended browser activation. Targeted checks only.
- Out of scope: unrelated refactors not required for "Respect VCL toolbar modifiers on Writer and Calc buttons".

## Plan

Compare native ToolBox key dispatch, reproduce unintended modified button activation and endpoint travel, align existing controls, verify by targeted tests and commit.

## Verify Steps

Run focused shared toolbar tests, Chrome navigation and popup scenarios for Writer and Calc, build, scoped types, lint, formatting and diff checks. Verify modified Space and Home/End, modified arrows, editor and popup focus.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T08:59:51.410Z — VERIFY — ok

By: CODER

Note: Passed 13 shared tests and 17 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T08:59:50.689Z, excerpt_hash=sha256:18f71e0eda9ac5fe3d9fc40d302fcbdfa3198c917f8a91896a409cdd95a62cfe

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010857-PJT37V/blueprint/resolved-snapshot.json
- old_digest: c345ef5d8e2aba71f0afd43b7671298f8930b94f09f7201c49c19afc6e93f636
- current_digest: c345ef5d8e2aba71f0afd43b7671298f8930b94f09f7201c49c19afc6e93f636
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010857-PJT37V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010857-PJT37V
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

Compared pinned vcl/source/window/toolbox.cxx ToolBox::KeyInput, ImplOpenItem, ImplChangeHighlightUpDn. Arrow travel checks modifiers, Space and endpoints do not. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.PJT37V.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.PJT37V.config.ts --project shared --workers=1 --timeout=45000 shared/toolbar-navigation.spec.ts -g "modified toolbar"
Result: fail before fix. Evidence: both Writer and Calc toggled Bold to true on Shift+Space.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.PJT37V.config.ts --project shared --workers=1 --timeout=45000 shared/toolbar-navigation.spec.ts -g "modified toolbar"
Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test.tsx CommandToolbar.test.tsx border-popup.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.PJT37V.config.ts --project shared --workers=1 --timeout=90000 shared/toolbar-navigation.spec.ts shared/toolbar-popup-focus.spec.ts -g "modified toolbar|toolbar cycles|keyboard navigation treats|routes clipped commands|font size travel|palette travel|opens split palettes|mouse palette restores|overflow dispatches"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/src/svx/browser/tbxctrls/use-toolbox-popup.ts apps/office/e2e/shared/toolbar-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/src/svx/browser/tbxctrls/use-toolbox-popup.ts apps/office/e2e/shared/toolbar-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/src/svx/browser/tbxctrls/use-toolbox-popup.ts apps/office/e2e/shared/toolbar-navigation.spec.ts
Result: pass. Evidence: 13 shared tests and 17 Chrome scenarios including both reproductions. Scope: docked command buttons, color palette, modifier handling, focus return, clipped endpoints, combo inputs and overflow. Build and scoped static checks passed. Temporary Chrome config removed.

---
id: "202701010942-9MJMJK"
title: "Align modified Escape and navigation keys on docked office toolbars"
result_summary: "Align docked toolbar Escape and navigation with VCL"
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
  updated_at: "2027-01-01T09:42:36.968Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:44:50.151Z"
  updated_by: "CODER"
  note: "Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:44:50.678Z"
  updated_by: "EVALUATOR"
  note: "Align docked toolbar Escape and navigation with VCL"
  evaluated_sha: "5191cf9572fe2cf8fafb5da90f420cf333cba7d4"
  blueprint_digest: "be5df74adb394e33cdd45af2c36ec30a7f51e9bc339aa3a27320373bfe2c8813"
  evidence_refs:
    - ".agentplane/tasks/202701010942-9MJMJK/README.md"
    - ".agentplane/tasks/202701010942-9MJMJK/quality/20270101-094450678-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010942-9MJMJK/quality/20270101-094450678-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010942-9MJMJK/quality/20270101-094450678-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010942-9MJMJK/blueprint/resolved-snapshot.json"
    - "5191cf9572fe2cf8fafb5da90f420cf333cba7d4"
  findings:
    - "Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "5191cf9572fe2cf8fafb5da90f420cf333cba7d4"
  message: "🐛 9MJMJK code: Align docked toolbar Escape and navigation with VCL"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus."
  -
    author: "CODER"
    body: "Verified: Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:42:37.333Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus."
  -
    type: "verify"
    at: "2027-01-01T09:44:50.151Z"
    author: "CODER"
    state: "ok"
    note: "Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:45:42.295Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:45:42.295Z"
doc_updated_by: "CODER"
description: "Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls."
sections:
  Summary: |-
    Align modified Escape and navigation keys on docked office toolbars

    Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.
  Scope: |-
    - In scope: Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.
    - Out of scope: unrelated refactors not required for "Align modified Escape and navigation keys on docked office toolbars".
  Plan: "Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus."
  Verify Steps: "Check modified Escape restores both document clients, modified arrows and page keys cannot scroll the dock, and normal navigation and popup ownership remain intact. Run focused shared unit and Chrome checks, build and scoped static checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:44:50.151Z — VERIFY — ok

    By: CODER

    Note: Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:44:49.461Z, excerpt_hash=sha256:04a4e4b8cd32244d306a0a5040dafb7df4f8538c227c232c875de839bea2b32e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010942-9MJMJK/blueprint/resolved-snapshot.json
    - old_digest: be5df74adb394e33cdd45af2c36ec30a7f51e9bc339aa3a27320373bfe2c8813
    - current_digest: be5df74adb394e33cdd45af2c36ec30a7f51e9bc339aa3a27320373bfe2c8813
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010942-9MJMJK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010942-9MJMJK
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
    Compared pinned vcl/source/window/toolbox.cxx ToolBox::KeyInput and ImplIsValidItem without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.9MJMJK.config.ts
    Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MJMJK.config.ts --project shared --workers=1 --timeout=45000 toolbar-navigation.spec.ts -g "modified toolbar keys"
    Result: fail before fix. Evidence: modified arrows allowed browser defaults and Shift+Escape left both document clients inactive.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MJMJK.config.ts --project shared --workers=1 --timeout=45000 toolbar-navigation.spec.ts icon-tooltips.spec.ts -g "modified toolbar keys|toolbar cycles|keyboard navigation treats|Escape on a Calc toolbar|timed quick help"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MJMJK.config.ts --project shared --project writer --workers=1 --timeout=45000 toolbar-navigation.spec.ts writer-numbering-toolbar.spec.ts writer-table-navigation.spec.ts writer-search-toolbar.spec.ts -g "retains combo command images|Writer numbering object toolbar|Writer Find toolbar keeps|table arrows retain column|Writer formula toolbar dismisses"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
    Result: pass. Evidence: 2 shared tests and 15 Chrome scenarios covering docked focus, overflow, popup ownership, paintbrush and command images in Writer and Calc. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Align modified Escape and navigation keys on docked office toolbars

Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.

## Scope

- In scope: Keep focus restoration and suppressed browser scrolling consistent with ToolBox::KeyInput for Writer and Calc buttons, preserving popup and editable controls.
- Out of scope: unrelated refactors not required for "Align modified Escape and navigation keys on docked office toolbars".

## Plan

Reproduce modified toolbar key differences against pinned VCL ToolBox, handle Escape and single-line navigation consistently, and verify Writer and Calc keyboard focus.

## Verify Steps

Check modified Escape restores both document clients, modified arrows and page keys cannot scroll the dock, and normal navigation and popup ownership remain intact. Run focused shared unit and Chrome checks, build and scoped static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:44:50.151Z — VERIFY — ok

By: CODER

Note: Passed 2 shared unit tests and 15 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:44:49.461Z, excerpt_hash=sha256:04a4e4b8cd32244d306a0a5040dafb7df4f8538c227c232c875de839bea2b32e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010942-9MJMJK/blueprint/resolved-snapshot.json
- old_digest: be5df74adb394e33cdd45af2c36ec30a7f51e9bc339aa3a27320373bfe2c8813
- current_digest: be5df74adb394e33cdd45af2c36ec30a7f51e9bc339aa3a27320373bfe2c8813
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010942-9MJMJK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010942-9MJMJK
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

Compared pinned vcl/source/window/toolbox.cxx ToolBox::KeyInput and ImplIsValidItem without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.9MJMJK.config.ts
Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.9MJMJK.config.ts --project shared --workers=1 --timeout=45000 toolbar-navigation.spec.ts -g "modified toolbar keys"
Result: fail before fix. Evidence: modified arrows allowed browser defaults and Shift+Escape left both document clients inactive.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:shared -- OfficeWorkspaceHeader.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.9MJMJK.config.ts --project shared --workers=1 --timeout=45000 toolbar-navigation.spec.ts icon-tooltips.spec.ts -g "modified toolbar keys|toolbar cycles|keyboard navigation treats|Escape on a Calc toolbar|timed quick help"
Command: node_modules/.bin/playwright test --config apps/office/playwright.9MJMJK.config.ts --project shared --project writer --workers=1 --timeout=45000 toolbar-navigation.spec.ts writer-numbering-toolbar.spec.ts writer-table-navigation.spec.ts writer-search-toolbar.spec.ts -g "retains combo command images|Writer numbering object toolbar|Writer Find toolbar keeps|table arrows retain column|Writer formula toolbar dismisses"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/OfficeToolbar.tsx apps/office/src/framework/browser/presentation/OfficeWorkspaceHeader.test.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
Result: pass. Evidence: 2 shared tests and 15 Chrome scenarios covering docked focus, overflow, popup ownership, paintbrush and command images in Writer and Calc. Temporary Chrome config removed.

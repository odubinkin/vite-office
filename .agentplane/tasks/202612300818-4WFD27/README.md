---
id: "202612300818-4WFD27"
title: "Keep Writer and Calc command images and checked state in toolbar overflow"
result_summary: "Highlight checked toolbar images in Writer and Calc overflow menus"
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
  updated_at: "2026-12-30T08:18:52.820Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:21:09.863Z"
  updated_by: "CODER"
  note: "Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:21:10.393Z"
  updated_by: "EVALUATOR"
  note: "Highlight checked toolbar images in Writer and Calc overflow menus"
  evaluated_sha: "455e3839ebae33395c45e3e41f11a3be6825463f"
  blueprint_digest: "2dd5b5bd19b630eb7841ae1379b743619b4e580969acfc659866d518fb847fba"
  evidence_refs:
    - ".agentplane/tasks/202612300818-4WFD27/README.md"
    - ".agentplane/tasks/202612300818-4WFD27/quality/20261230-082110393-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300818-4WFD27/quality/20261230-082110393-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300818-4WFD27/quality/20261230-082110393-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300818-4WFD27/blueprint/resolved-snapshot.json"
    - "455e3839ebae33395c45e3e41f11a3be6825463f"
  findings:
    - "Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "455e3839ebae33395c45e3e41f11a3be6825463f"
  message: "🐛 4WFD27 code: Highlight checked toolbar images in Writer and Calc overflow menus"
comments:
  -
    author: "CODER"
    body: "Start: Compare toolbar image slots and checked backgrounds against VCL and verify both document types."
  -
    author: "CODER"
    body: "Verified: Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:18:53.189Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare toolbar image slots and checked backgrounds against VCL and verify both document types."
  -
    type: "verify"
    at: "2026-12-30T08:21:09.863Z"
    author: "CODER"
    state: "ok"
    note: "Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:22:23.735Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:22:23.737Z"
doc_updated_by: "CODER"
description: "Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text."
sections:
  Summary: |-
    Keep Writer and Calc command images and checked state in toolbar overflow

    Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.
  Scope: |-
    - In scope: Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.
    - Out of scope: unrelated refactors not required for "Keep Writer and Calc command images and checked state in toolbar overflow".
  Plan: "Audit Writer and Calc standard and formatting overflow images at narrow width, preserve enabled and checked command semantics and highlight checked image slots per VCL. Verify real decoded icons and keyboard activation."
  Verify Steps: "Inspect pinned menu painting and toolbar population, check command images in both applications and toggle states with keyboard and pointer. Run targeted Chrome toolbar tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:21:09.863Z — VERIFY — ok

    By: CODER

    Note: Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:21:09.177Z, excerpt_hash=sha256:d66ca240684968a2e046f27fbc688bb6505005c27f4ae2e0b22a961aefb3861e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300818-4WFD27/blueprint/resolved-snapshot.json
    - old_digest: 2dd5b5bd19b630eb7841ae1379b743619b4e580969acfc659866d518fb847fba
    - current_digest: 2dd5b5bd19b630eb7841ae1379b743619b4e580969acfc659866d518fb847fba
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300818-4WFD27

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300818-4WFD27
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
    Evidence: pinned vcl/source/window/toolbox2.cxx ToolBox::UpdateCustomMenu and vcl/source/window/menu.cxx ImplPaintCheckBackground and image painting. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.4WFD27.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4WFD27.config.ts --project shared --workers=1 --timeout=120000 shared/toolbar-navigation.spec.ts -g "retains combo command images|overflow keeps"
    Result: two failures before implementation. Both editors appended a check character to the checked Bold label. Actual standard and formatting overflow command images decoded.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4WFD27.config.ts --project shared --workers=1 --timeout=120000 shared/toolbar-navigation.spec.ts -g "retains combo command images|overflow|toolbar cycles|More Commands"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
    Result: pass. Checked image background and inset ring remain visible on hover and focus. Only commands without an image retain a check in the gutter. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Keep Writer and Calc command images and checked state in toolbar overflow

Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.

## Scope

- In scope: Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.
- Out of scope: unrelated refactors not required for "Keep Writer and Calc command images and checked state in toolbar overflow".

## Plan

Audit Writer and Calc standard and formatting overflow images at narrow width, preserve enabled and checked command semantics and highlight checked image slots per VCL. Verify real decoded icons and keyboard activation.

## Verify Steps

Inspect pinned menu painting and toolbar population, check command images in both applications and toggle states with keyboard and pointer. Run targeted Chrome toolbar tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:21:09.863Z — VERIFY — ok

By: CODER

Note: Passed 12 targeted shared Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:21:09.177Z, excerpt_hash=sha256:d66ca240684968a2e046f27fbc688bb6505005c27f4ae2e0b22a961aefb3861e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300818-4WFD27/blueprint/resolved-snapshot.json
- old_digest: 2dd5b5bd19b630eb7841ae1379b743619b4e580969acfc659866d518fb847fba
- current_digest: 2dd5b5bd19b630eb7841ae1379b743619b4e580969acfc659866d518fb847fba
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300818-4WFD27

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300818-4WFD27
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

Evidence: pinned vcl/source/window/toolbox2.cxx ToolBox::UpdateCustomMenu and vcl/source/window/menu.cxx ImplPaintCheckBackground and image painting. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.4WFD27.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.4WFD27.config.ts --project shared --workers=1 --timeout=120000 shared/toolbar-navigation.spec.ts -g "retains combo command images|overflow keeps"
Result: two failures before implementation. Both editors appended a check character to the checked Bold label. Actual standard and formatting overflow command images decoded.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.4WFD27.config.ts --project shared --workers=1 --timeout=120000 shared/toolbar-navigation.spec.ts -g "retains combo command images|overflow|toolbar cycles|More Commands"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/framework/browser/presentation/ToolbarOverflow.tsx apps/office/e2e/shared/toolbar-navigation.spec.ts
Result: pass. Checked image background and inset ring remain visible on hover and focus. Only commands without an image retain a check in the gutter. Removed temporary Chrome config.

---
id: "202612300237-HN4YV0"
title: "Audit connected Writer and Calc toolbar command images"
result_summary: "Draw the VCL More indicator consistently in Writer and Calc menu bars"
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
  updated_at: "2026-12-30T02:37:58.294Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T02:42:37.072Z"
  updated_by: "CODER"
  note: "Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T02:42:37.593Z"
  updated_by: "EVALUATOR"
  note: "Draw the VCL More indicator consistently in Writer and Calc menu bars"
  evaluated_sha: "82790023cbf98a5e6cc1d6bf4dc991c40123ede4"
  blueprint_digest: "c54c320235e2cbe2278785d183b96eedf52a9f024ec8054cac293351703b61ed"
  evidence_refs:
    - ".agentplane/tasks/202612300237-HN4YV0/README.md"
    - ".agentplane/tasks/202612300237-HN4YV0/quality/20261230-024237593-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300237-HN4YV0/quality/20261230-024237593-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300237-HN4YV0/quality/20261230-024237593-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300237-HN4YV0/blueprint/resolved-snapshot.json"
    - "82790023cbf98a5e6cc1d6bf4dc991c40123ede4"
  findings:
    - "Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "82790023cbf98a5e6cc1d6bf4dc991c40123ede4"
  message: "🐛 HN4YV0 code: Draw the VCL More indicator consistently in Writer and Calc menu bars"
comments:
  -
    author: "CODER"
    body: "Start: Inspect command images on existing toolbars in Calc and Writer."
  -
    author: "CODER"
    body: "Verified: Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T02:37:58.653Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect command images on existing toolbars in Calc and Writer."
  -
    type: "verify"
    at: "2026-12-30T02:42:37.072Z"
    author: "CODER"
    state: "ok"
    note: "Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T02:43:42.524Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T02:43:42.524Z"
doc_updated_by: "CODER"
description: "Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar command images

    Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.
  Scope: |-
    - In scope: Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar command images".
  Plan: "Trace rendered toolbar buttons and compare images with pinned sources and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T02:42:37.072Z — VERIFY — ok

    By: CODER

    Note: Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:42:36.419Z, excerpt_hash=sha256:b0249a2f9e805bf7de75fe6bfdd07f0dad36619c5bd17544fb3075af8eaf4138

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300237-HN4YV0/blueprint/resolved-snapshot.json
    - old_digest: c54c320235e2cbe2278785d183b96eedf52a9f024ec8054cac293351703b61ed
    - current_digest: c54c320235e2cbe2278785d183b96eedf52a9f024ec8054cac293351703b61ed
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300237-HN4YV0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300237-HN4YV0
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HN4YV0.config.ts --project shared --workers=1 --timeout=30000 toolbar-probe.spec.ts
    Result: two browser inventories passed. Found a text glyph on the shared More trigger. Existing standard and formatting command images resolved. Filter is a deliberate label in sfx2/uiconfig/ui/templatepanel.ui.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HN4YV0.config.ts --project shared --workers=1 --timeout=30000 menubar-overflow.spec.ts -g "at 390px"
    Result: failed in both editors before fix with U+00BB text at 390px.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HN4YV0.config.ts --project shared --workers=1 --timeout=30000 menubar-overflow.spec.ts toolbar-navigation.spec.ts sidebar-images.spec.ts
    Command: cd apps/office && npm run test:shared -- menubar-overflow CommandMenuBar toolbar-clipping --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menubar-overflow.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/framework/browser/presentation/menubar-overflow.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menubar-overflow.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/framework/browser/presentation/menubar-overflow.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menubar-overflow.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/framework/browser/presentation/menubar-overflow.test.tsx
    Result: pass, 30 Chrome cases and 95 unit tests. Inspected both 320px screenshots.
    Evidence: Pinned vcl/source/window/menu.cxx lclDrawMoreIndicator draws two chevrons on five scanlines at normal scale. Measurement and the visible button use the same SVG. Checked pointer, keyboard, menu access and resize at 320, 390 and 1280px.
    Scope: Connected menu and toolbar surfaces in Chrome. No live desktop execution. Temporary browser inventory and Chrome config copied or created for this check and removed.
id_source: "generated"
---
## Summary

Audit connected Writer and Calc toolbar command images

Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.

## Scope

- In scope: Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar command images".

## Plan

Trace rendered toolbar buttons and compare images with pinned sources and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T02:42:37.072Z — VERIFY — ok

By: CODER

Note: Passed 95 targeted unit tests, 30 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T02:42:36.419Z, excerpt_hash=sha256:b0249a2f9e805bf7de75fe6bfdd07f0dad36619c5bd17544fb3075af8eaf4138

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300237-HN4YV0/blueprint/resolved-snapshot.json
- old_digest: c54c320235e2cbe2278785d183b96eedf52a9f024ec8054cac293351703b61ed
- current_digest: c54c320235e2cbe2278785d183b96eedf52a9f024ec8054cac293351703b61ed
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300237-HN4YV0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300237-HN4YV0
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.HN4YV0.config.ts --project shared --workers=1 --timeout=30000 toolbar-probe.spec.ts
Result: two browser inventories passed. Found a text glyph on the shared More trigger. Existing standard and formatting command images resolved. Filter is a deliberate label in sfx2/uiconfig/ui/templatepanel.ui.
Command: node_modules/.bin/playwright test --config apps/office/playwright.HN4YV0.config.ts --project shared --workers=1 --timeout=30000 menubar-overflow.spec.ts -g "at 390px"
Result: failed in both editors before fix with U+00BB text at 390px.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.HN4YV0.config.ts --project shared --workers=1 --timeout=30000 menubar-overflow.spec.ts toolbar-navigation.spec.ts sidebar-images.spec.ts
Command: cd apps/office && npm run test:shared -- menubar-overflow CommandMenuBar toolbar-clipping --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menubar-overflow.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/framework/browser/presentation/menubar-overflow.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menubar-overflow.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/framework/browser/presentation/menubar-overflow.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menubar-overflow.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menubar-overflow.tsx apps/office/src/framework/browser/presentation/menubar-overflow.test.tsx
Result: pass, 30 Chrome cases and 95 unit tests. Inspected both 320px screenshots.
Evidence: Pinned vcl/source/window/menu.cxx lclDrawMoreIndicator draws two chevrons on five scanlines at normal scale. Measurement and the visible button use the same SVG. Checked pointer, keyboard, menu access and resize at 320, 390 and 1280px.
Scope: Connected menu and toolbar surfaces in Chrome. No live desktop execution. Temporary browser inventory and Chrome config copied or created for this check and removed.

---
id: "202612292106-TQAAFY"
title: "Align Calc symbol popup navigation and compact layout"
result_summary: "Anchor character history menus and restore keyboard context actions"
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
  updated_at: "2026-12-29T21:06:53.242Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:09:39.145Z"
  updated_by: "CODER"
  note: "Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:09:39.659Z"
  updated_by: "EVALUATOR"
  note: "Anchor character history menus and restore keyboard context actions"
  evaluated_sha: "6d6eacce5db31716408772492f3c1de0d07dc97d"
  blueprint_digest: "fa3982aba3bc461f28b3f5ca192c1bbb628028bdafb48651e2462054fdd844a6"
  evidence_refs:
    - ".agentplane/tasks/202612292106-TQAAFY/README.md"
    - ".agentplane/tasks/202612292106-TQAAFY/quality/20261229-210939659-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292106-TQAAFY/quality/20261229-210939659-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292106-TQAAFY/quality/20261229-210939659-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292106-TQAAFY/blueprint/resolved-snapshot.json"
    - "6d6eacce5db31716408772492f3c1de0d07dc97d"
  findings:
    - "Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "6d6eacce5db31716408772492f3c1de0d07dc97d"
  message: "🐛 TQAAFY code: Anchor character history menus and restore keyboard context actions"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands."
  -
    author: "CODER"
    body: "Verified: Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:06:53.601Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands."
  -
    type: "verify"
    at: "2026-12-29T21:09:39.145Z"
    author: "CODER"
    state: "ok"
    note: "Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:10:45.104Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:10:45.106Z"
doc_updated_by: "CODER"
description: "Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion."
sections:
  Summary: |-
    Align Calc symbol popup navigation and compact layout

    Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.
  Scope: |-
    - In scope: Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.
    - Out of scope: unrelated refactors not required for "Align Calc symbol popup navigation and compact layout".
  Plan: "Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands."
  Verify Steps: "Compare sfx2 charmapcontainer.cxx, charviewmenu.ui and VCL menu navigation. Run targeted Calc character tests and Chrome symbol toolbar scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:09:39.145Z — VERIFY — ok

    By: CODER

    Note: Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:09:38.501Z, excerpt_hash=sha256:6dc40bd723cb589c84967082897d80f4d4020a7e330b39a3c4e52bb2834d6521

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292106-TQAAFY/blueprint/resolved-snapshot.json
    - old_digest: fa3982aba3bc461f28b3f5ca192c1bbb628028bdafb48651e2462054fdd844a6
    - current_digest: fa3982aba3bc461f28b3f5ca192c1bbb628028bdafb48651e2462054fdd844a6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292106-TQAAFY

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292106-TQAAFY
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TQAAFY.config.ts --workers=1 calc/standard-toolbar.spec.ts shared/toolbar-navigation.spec.ts --timeout=40000 -g "Calc Symbol context"
    Result: fail before implementation. Right click increased popup content height from 284 to 322 pixels. Shift+F10 failed to focus Remove.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-character-map.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TQAAFY.config.ts --workers=1 calc/standard-toolbar.spec.ts shared/toolbar-navigation.spec.ts --timeout=40000 -g "Calc Symbol|Calc character grid|Calc history|opens Symbol"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
    Result: pass
    Evidence: Compared pinned sfx2/source/control/charmapcontainer.cxx HandleContextMenu, charviewmenu.ui and menufloatingwindow.cxx. Verified pointer and keyboard anchors, no layout shift, keyboard navigation, Escape restoring focus, Remove and Clear All in isolated browser profiles, resizing to 320x280, full character dialog and insertion.
    Scope: Existing shared character history popup and Calc toolbar regressions. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc symbol popup navigation and compact layout

Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.

## Scope

- In scope: Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.
- Out of scope: unrelated refactors not required for "Align Calc symbol popup navigation and compact layout".

## Plan

Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands.

## Verify Steps

Compare sfx2 charmapcontainer.cxx, charviewmenu.ui and VCL menu navigation. Run targeted Calc character tests and Chrome symbol toolbar scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:09:39.145Z — VERIFY — ok

By: CODER

Note: Passed 6 targeted Calc character tests, 9 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:09:38.501Z, excerpt_hash=sha256:6dc40bd723cb589c84967082897d80f4d4020a7e330b39a3c4e52bb2834d6521

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292106-TQAAFY/blueprint/resolved-snapshot.json
- old_digest: fa3982aba3bc461f28b3f5ca192c1bbb628028bdafb48651e2462054fdd844a6
- current_digest: fa3982aba3bc461f28b3f5ca192c1bbb628028bdafb48651e2462054fdd844a6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292106-TQAAFY

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292106-TQAAFY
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.TQAAFY.config.ts --workers=1 calc/standard-toolbar.spec.ts shared/toolbar-navigation.spec.ts --timeout=40000 -g "Calc Symbol context"
Result: fail before implementation. Right click increased popup content height from 284 to 322 pixels. Shift+F10 failed to focus Remove.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-character-map.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.TQAAFY.config.ts --workers=1 calc/standard-toolbar.spec.ts shared/toolbar-navigation.spec.ts --timeout=40000 -g "Calc Symbol|Calc character grid|Calc history|opens Symbol"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
Result: pass
Evidence: Compared pinned sfx2/source/control/charmapcontainer.cxx HandleContextMenu, charviewmenu.ui and menufloatingwindow.cxx. Verified pointer and keyboard anchors, no layout shift, keyboard navigation, Escape restoring focus, Remove and Clear All in isolated browser profiles, resizing to 320x280, full character dialog and insertion.
Scope: Existing shared character history popup and Calc toolbar regressions. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

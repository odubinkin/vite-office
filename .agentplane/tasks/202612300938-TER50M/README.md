---
id: "202612300938-TER50M"
title: "Align Writer and Calc frame selector keyboard interaction"
result_summary: "Align Writer and Calc border preview markers and cell hit regions"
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
  updated_at: "2026-12-30T09:39:08.969Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T09:44:14.162Z"
  updated_by: "CODER"
  note: "Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T09:44:14.693Z"
  updated_by: "EVALUATOR"
  note: "Align Writer and Calc border preview markers and cell hit regions"
  evaluated_sha: "97c91da1b973e45f1c6ff6db36e77af604112473"
  blueprint_digest: "fe7908d6a07bc63022c8e3cbe79e3b6ac89889c2d5ca0be76a72bb2c38b1dfe6"
  evidence_refs:
    - ".agentplane/tasks/202612300938-TER50M/README.md"
    - ".agentplane/tasks/202612300938-TER50M/quality/20261230-094414693-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300938-TER50M/quality/20261230-094414693-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300938-TER50M/quality/20261230-094414693-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300938-TER50M/blueprint/resolved-snapshot.json"
    - "97c91da1b973e45f1c6ff6db36e77af604112473"
  findings:
    - "Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "97c91da1b973e45f1c6ff6db36e77af604112473"
  message: "🐛 TER50M code: Align Writer and Calc border preview markers and cell hit regions"
comments:
  -
    author: "CODER"
    body: "Start: Check frame selector focus, markers and hit regions in Writer and Calc."
  -
    author: "CODER"
    body: "Verified: Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T09:39:09.329Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check frame selector focus, markers and hit regions in Writer and Calc."
  -
    type: "verify"
    at: "2026-12-30T09:44:14.162Z"
    author: "CODER"
    state: "ok"
    note: "Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T09:45:21.370Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T09:45:21.371Z"
doc_updated_by: "CODER"
description: "Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests."
sections:
  Summary: |-
    Align Writer and Calc frame selector keyboard interaction

    Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.
  Scope: |-
    - In scope: Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer and Calc frame selector keyboard interaction".
  Plan: "Compare the native frame selector with connected border previews. Restore selection markers, shared pointer and keyboard geometry, diagonal cell regions and multi-edge interaction."
  Verify Steps: "Compare pinned SVX sources. Run targeted Writer and Calc border tests and Chrome preview scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T09:44:14.162Z — VERIFY — ok

    By: CODER

    Note: Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:44:13.455Z, excerpt_hash=sha256:e53bb2588bba1e60bbad5f0e9f01379328ec7565eba9e331b84a2b8c50d24bd2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300938-TER50M/blueprint/resolved-snapshot.json
    - old_digest: fe7908d6a07bc63022c8e3cbe79e3b6ac89889c2d5ca0be76a72bb2c38b1dfe6
    - current_digest: fe7908d6a07bc63022c8e3cbe79e3b6ac89889c2d5ca0be76a72bb2c38b1dfe6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300938-TER50M

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300938-TER50M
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
    Compared pinned svx/source/dialog/frmsel.cxx (InitBorderGeometry, DrawArrows, GetFocus, MouseButtonDown and KeyInput) and Colibre svx/res/frmsel1..16 foreground paths. Browser adaptation uses a fixed 128px control and application colors. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.TER50M.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TER50M.config.ts --project writer calc --workers=1 --timeout=60000 writer-native-border-page.spec.ts calc/cell-text-fit.spec.ts -g "native empty-hit|Calc border preview"
    Result: failed before fix. Writer had no arrows at either viewport and Calc selected four edges instead of two at the grid intersection.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TER50M.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts -g "native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
    Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/svx/browser/dialog/FrameSelectorView.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svx/browser/dialog/FrameSelectorView.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svx/browser/dialog/FrameSelectorView.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: passed. Checked focus and markers on entry and exit, independent keyboard navigation, per-cell diagonal painting for four range shapes, center and quadrant hit regions, modifier extension, history and cancellation. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Align Writer and Calc frame selector keyboard interaction

Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.

## Scope

- In scope: Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer and Calc frame selector keyboard interaction".

## Plan

Compare the native frame selector with connected border previews. Restore selection markers, shared pointer and keyboard geometry, diagonal cell regions and multi-edge interaction.

## Verify Steps

Compare pinned SVX sources. Run targeted Writer and Calc border tests and Chrome preview scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T09:44:14.162Z — VERIFY — ok

By: CODER

Note: Passed 49 focused tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:44:13.455Z, excerpt_hash=sha256:e53bb2588bba1e60bbad5f0e9f01379328ec7565eba9e331b84a2b8c50d24bd2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300938-TER50M/blueprint/resolved-snapshot.json
- old_digest: fe7908d6a07bc63022c8e3cbe79e3b6ac89889c2d5ca0be76a72bb2c38b1dfe6
- current_digest: fe7908d6a07bc63022c8e3cbe79e3b6ac89889c2d5ca0be76a72bb2c38b1dfe6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300938-TER50M

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300938-TER50M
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

Compared pinned svx/source/dialog/frmsel.cxx (InitBorderGeometry, DrawArrows, GetFocus, MouseButtonDown and KeyInput) and Colibre svx/res/frmsel1..16 foreground paths. Browser adaptation uses a fixed 128px control and application colors. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.TER50M.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.TER50M.config.ts --project writer calc --workers=1 --timeout=60000 writer-native-border-page.spec.ts calc/cell-text-fit.spec.ts -g "native empty-hit|Calc border preview"
Result: failed before fix. Writer had no arrows at either viewport and Calc selected four edges instead of two at the grid intersection.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.TER50M.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts -g "native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/svx/browser/dialog/FrameSelectorView.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svx/browser/dialog/FrameSelectorView.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svx/browser/dialog/FrameSelectorView.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: passed. Checked focus and markers on entry and exit, independent keyboard navigation, per-cell diagonal painting for four range shapes, center and quadrant hit regions, modifier extension, history and cancellation. Removed temporary Chrome config.

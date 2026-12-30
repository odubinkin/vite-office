---
id: "202612301020-991BPH"
title: "Align connected Calc toolbar border presets and line style popup with SVX"
result_summary: "Restore native Calc border toolbar images and keyboard entry"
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
  updated_at: "2026-12-30T10:22:33.729Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:26:33.242Z"
  updated_by: "CODER"
  note: "Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:26:33.782Z"
  updated_by: "EVALUATOR"
  note: "Restore native Calc border toolbar images and keyboard entry"
  evaluated_sha: "0dd06215aa7fa7b1cfa22e687f82c97cd53ae8a4"
  blueprint_digest: "861eabccc69634aa4961f8a44d69473d31d3fd02f279d73399c3f3f825e8a332"
  evidence_refs:
    - ".agentplane/tasks/202612301020-991BPH/README.md"
    - ".agentplane/tasks/202612301020-991BPH/quality/20261230-102633782-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612301020-991BPH/quality/20261230-102633782-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612301020-991BPH/quality/20261230-102633782-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612301020-991BPH/blueprint/resolved-snapshot.json"
    - "0dd06215aa7fa7b1cfa22e687f82c97cd53ae8a4"
  findings:
    - "Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
commit:
  hash: "0dd06215aa7fa7b1cfa22e687f82c97cd53ae8a4"
  message: "🐛 991BPH code: Restore native Calc border toolbar images and keyboard entry"
comments:
  -
    author: "CODER"
    body: "Start: Check connected Calc border menus and keyboard focus."
  -
    author: "CODER"
    body: "Verified: Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T10:22:34.109Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check connected Calc border menus and keyboard focus."
  -
    type: "verify"
    at: "2026-12-30T10:26:33.242Z"
    author: "CODER"
    state: "ok"
    note: "Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:27:42.241Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:27:42.242Z"
doc_updated_by: "CODER"
description: "Audit the connected border and line menus against native SVX. Correct preset glyphs, line samples and keyboard entry without adding commands."
sections:
  Summary: |-
    Align connected toolbar border line style popup with SVX

    Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.
  Scope: |-
    - In scope: Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.
    - Out of scope: unrelated refactors not required for "Align connected toolbar border line style popup with SVX".
  Plan: "Check linked Calc toolbar menus against SVX. Restore Colibre presets and line samples, ensure keyboard focus with unsupported styles and verify pointer and keyboard dispatch and focus return."
  Verify Steps: "Compare pinned SVX and SVTools sources. Run targeted shared and Calc border tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:26:33.242Z — VERIFY — ok

    By: CODER

    Note: Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:26:32.560Z, excerpt_hash=sha256:3d1960968a8367442ee000048764c3134db3d4e6b2e335926ed2f8bc19eaa483

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301020-991BPH/blueprint/resolved-snapshot.json
    - old_digest: 861eabccc69634aa4961f8a44d69473d31d3fd02f279d73399c3f3f825e8a332
    - current_digest: 861eabccc69634aa4961f8a44d69473d31d3fd02f279d73399c3f3f825e8a332
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612301020-991BPH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612301020-991BPH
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
    Compared pinned svx/source/tbxctrls/tbcontrl.cxx (InitImageList, LineListBox::ImpGetLine, SvxLineWindow_Impl, SelectHdl), svx/inc/bitmaps.hlst and svtools/source/control/valueset.cxx (KeyInput). Toolbar mounted by Calc only. Shared names also checked in Writer dialogs. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.991BPH.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.991BPH.config.ts --project calc --workers=1 --timeout=90000 calc/borders.spec.ts calc/cell-text-fit.spec.ts -g "uses shared Writer border controls|Calc custom border thickness"
    Result: failed before fix. 0 of 12 native images and no keyboard focus on the toolbar list after applying Double Thin.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.991BPH.config.ts --project calc shared --workers=1 --timeout=90000 calc/borders.spec.ts calc/cell-text-fit.spec.ts shared/toolbar-popup-focus.spec.ts -g "Calc restores the grid after pointer|calc opens split palettes|runs actual native border history|uses shared Writer border controls|Calc custom border thickness"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.991BPH.config.ts --project writer --workers=1 --timeout=120000 writer-native-border-page.spec.ts -g "native six-line"
    Command: cd apps/office && npm run test:shared -- border-popup.test.tsx line-style.test.ts border-line.test.ts native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-optional-icons.test.tsx format-boundaries.test.ts --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/svx/browser/tbxctrls/BorderSelect.tsx apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx apps/office/e2e/calc/borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svx/browser/tbxctrls/BorderSelect.tsx apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx apps/office/e2e/calc/borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svx/browser/tbxctrls/BorderSelect.tsx apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx apps/office/e2e/calc/borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: passed. Verified all preset resources against pinned Colibre, image decoding and last selection, style samples, cancellation, cursor movement, keyboard activation and pointer focus return. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Align connected toolbar border line style popup with SVX

Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.

## Scope

- In scope: Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.
- Out of scope: unrelated refactors not required for "Align connected toolbar border line style popup with SVX".

## Plan

Check linked Calc toolbar menus against SVX. Restore Colibre presets and line samples, ensure keyboard focus with unsupported styles and verify pointer and keyboard dispatch and focus return.

## Verify Steps

Compare pinned SVX and SVTools sources. Run targeted shared and Calc border tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:26:33.242Z — VERIFY — ok

By: CODER

Note: Passed 95 focused tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:26:32.560Z, excerpt_hash=sha256:3d1960968a8367442ee000048764c3134db3d4e6b2e335926ed2f8bc19eaa483

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301020-991BPH/blueprint/resolved-snapshot.json
- old_digest: 861eabccc69634aa4961f8a44d69473d31d3fd02f279d73399c3f3f825e8a332
- current_digest: 861eabccc69634aa4961f8a44d69473d31d3fd02f279d73399c3f3f825e8a332
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612301020-991BPH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612301020-991BPH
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

Compared pinned svx/source/tbxctrls/tbcontrl.cxx (InitImageList, LineListBox::ImpGetLine, SvxLineWindow_Impl, SelectHdl), svx/inc/bitmaps.hlst and svtools/source/control/valueset.cxx (KeyInput). Toolbar mounted by Calc only. Shared names also checked in Writer dialogs. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.991BPH.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.991BPH.config.ts --project calc --workers=1 --timeout=90000 calc/borders.spec.ts calc/cell-text-fit.spec.ts -g "uses shared Writer border controls|Calc custom border thickness"
Result: failed before fix. 0 of 12 native images and no keyboard focus on the toolbar list after applying Double Thin.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.991BPH.config.ts --project calc shared --workers=1 --timeout=90000 calc/borders.spec.ts calc/cell-text-fit.spec.ts shared/toolbar-popup-focus.spec.ts -g "Calc restores the grid after pointer|calc opens split palettes|runs actual native border history|uses shared Writer border controls|Calc custom border thickness"
Command: node_modules/.bin/playwright test --config apps/office/playwright.991BPH.config.ts --project writer --workers=1 --timeout=120000 writer-native-border-page.spec.ts -g "native six-line"
Command: cd apps/office && npm run test:shared -- border-popup.test.tsx line-style.test.ts border-line.test.ts native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-optional-icons.test.tsx format-boundaries.test.ts --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/svx/browser/tbxctrls/BorderSelect.tsx apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx apps/office/e2e/calc/borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svx/browser/tbxctrls/BorderSelect.tsx apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx apps/office/e2e/calc/borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svx/browser/tbxctrls/BorderSelect.tsx apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx apps/office/e2e/calc/borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: passed. Verified all preset resources against pinned Colibre, image decoding and last selection, style samples, cancellation, cursor movement, keyboard activation and pointer focus return. Removed temporary Chrome config.

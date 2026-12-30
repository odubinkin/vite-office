---
id: "202612300923-CNSGY4"
title: "Audit connected toolbar visuals in Writer and Calc"
result_summary: "Use native Colibre border presets and keyboard travel in Writer and Calc"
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
  updated_at: "2026-12-30T09:23:48.166Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T09:29:16.657Z"
  updated_by: "CODER"
  note: "Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T09:29:17.188Z"
  updated_by: "EVALUATOR"
  note: "Use native Colibre border presets and keyboard travel in Writer and Calc"
  evaluated_sha: "dc6c4851e66663decf91ce0e680b18002ce0265b"
  blueprint_digest: "f38be9d3546edd7676a71f8f8307c7e8dd94cb4d592fdf9992fa453e7fcdb4d6"
  evidence_refs:
    - ".agentplane/tasks/202612300923-CNSGY4/README.md"
    - ".agentplane/tasks/202612300923-CNSGY4/quality/20261230-092917188-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300923-CNSGY4/quality/20261230-092917188-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300923-CNSGY4/quality/20261230-092917188-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300923-CNSGY4/blueprint/resolved-snapshot.json"
    - "dc6c4851e66663decf91ce0e680b18002ce0265b"
  findings:
    - "Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
commit:
  hash: "dc6c4851e66663decf91ce0e680b18002ce0265b"
  message: "🐛 CNSGY4 code: Use native Colibre border presets and keyboard travel in Writer and Calc"
comments:
  -
    author: "CODER"
    body: "Start: Check toolbar visuals and compact button behavior."
  -
    author: "CODER"
    body: "Verified: Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T09:23:48.531Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check toolbar visuals and compact button behavior."
  -
    type: "verify"
    at: "2026-12-30T09:29:16.657Z"
    author: "CODER"
    state: "ok"
    note: "Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
  -
    type: "status"
    at: "2026-12-30T09:30:24.127Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T09:30:24.127Z"
doc_updated_by: "CODER"
description: "Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests."
sections:
  Summary: |-
    Audit connected toolbar visuals in Writer and Calc

    Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.
  Scope: |-
    - In scope: Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.
    - Out of scope: unrelated refactors not required for "Audit connected toolbar visuals in Writer and Calc".
  Plan: "Inspect toolbar buttons and compact dialog controls in Writer and Calc, compare native UI resources, fix confirmed icon and layout mismatches and validate interaction."
  Verify Steps: "Compare pinned upstream UI and icon sources. Run targeted Chrome checks of affected buttons and actions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T09:29:16.657Z — VERIFY — ok

    By: CODER

    Note: Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:29:15.966Z, excerpt_hash=sha256:f21d03258bef10ceec6172676083e29bef6108386d2e3c706d528b7b11407f4e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300923-CNSGY4/blueprint/resolved-snapshot.json
    - old_digest: f38be9d3546edd7676a71f8f8307c7e8dd94cb4d592fdf9992fa453e7fcdb4d6
    - current_digest: f38be9d3546edd7676a71f8f8307c7e8dd94cb4d592fdf9992fa453e7fcdb4d6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300923-CNSGY4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300923-CNSGY4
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
    Scope: shared border preset controls in Writer and Calc. Compared pinned cui/inc/bitmaps.hlst, cui/source/tabpages/border.cxx GetPresetImageId and FocusOutPresets_Impl, cui/uiconfig/ui/borderpage.ui and vcl/source/treelist/iconviewimpl.cxx. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CNSGY4.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CNSGY4.config.ts --project writer calc --workers=1 --timeout=60000 writer-paragraph-borders.spec.ts calc/cell-text-fit.spec.ts -g "border preset images|Writer applies real paragraph borders"
    Result: fail before fix. Five numeric buttons and zero images on both the Writer paragraph and Calc cell border pages.
    Command: for f in apps/office/src/icon-themes/colibre_svg/svx/res/pr0*.svg; do cmp "$f" "vendor/libreoffice-reference/icon-themes/colibre_svg/svx/res/${f##*/}" || exit 1; done
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CNSGY4.config.ts --project writer calc --workers=1 --timeout=60000 writer-paragraph-borders.spec.ts calc/cell-text-fit.spec.ts writer-native-border-page.spec.ts writer-page-borders.spec.ts -g "native six-line|native empty-hit|Writer page borders|border preset images|Writer applies real paragraph borders"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CNSGY4.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts writer-frame-properties.spec.ts writer-viewport.spec.ts -g "Writer Page Style paints|after paragraph Borders|[Ff]rame.*[Bb]order"
    Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:shared -- native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/source/tabpages/native-border-page.test.ts apps/office/e2e/writer-paragraph-borders.spec.ts apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/source/tabpages/native-border-page.test.ts apps/office/e2e/writer-paragraph-borders.spec.ts apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/source/tabpages/native-border-page.test.ts apps/office/e2e/writer-paragraph-borders.spec.ts apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass. Verified all 21 native SVG resources byte-for-byte, browser decoding, single-cell and range variants, keyboard movement, focus departure, manual changes and undo. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Audit connected toolbar visuals in Writer and Calc

Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.

## Scope

- In scope: Inspect existing toolbar and dialog button visuals against pinned UI resources. Correct confirmed text substitutes and compact layout problems with existing application icons and focused browser tests.
- Out of scope: unrelated refactors not required for "Audit connected toolbar visuals in Writer and Calc".

## Plan

Inspect toolbar buttons and compact dialog controls in Writer and Calc, compare native UI resources, fix confirmed icon and layout mismatches and validate interaction.

## Verify Steps

Compare pinned upstream UI and icon sources. Run targeted Chrome checks of affected buttons and actions, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T09:29:16.657Z — VERIFY — ok

By: CODER

Note: Passed 98 targeted tests and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:29:15.966Z, excerpt_hash=sha256:f21d03258bef10ceec6172676083e29bef6108386d2e3c706d528b7b11407f4e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300923-CNSGY4/blueprint/resolved-snapshot.json
- old_digest: f38be9d3546edd7676a71f8f8307c7e8dd94cb4d592fdf9992fa453e7fcdb4d6
- current_digest: f38be9d3546edd7676a71f8f8307c7e8dd94cb4d592fdf9992fa453e7fcdb4d6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300923-CNSGY4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300923-CNSGY4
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

Scope: shared border preset controls in Writer and Calc. Compared pinned cui/inc/bitmaps.hlst, cui/source/tabpages/border.cxx GetPresetImageId and FocusOutPresets_Impl, cui/uiconfig/ui/borderpage.ui and vcl/source/treelist/iconviewimpl.cxx. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CNSGY4.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.CNSGY4.config.ts --project writer calc --workers=1 --timeout=60000 writer-paragraph-borders.spec.ts calc/cell-text-fit.spec.ts -g "border preset images|Writer applies real paragraph borders"
Result: fail before fix. Five numeric buttons and zero images on both the Writer paragraph and Calc cell border pages.
Command: for f in apps/office/src/icon-themes/colibre_svg/svx/res/pr0*.svg; do cmp "$f" "vendor/libreoffice-reference/icon-themes/colibre_svg/svx/res/${f##*/}" || exit 1; done
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.CNSGY4.config.ts --project writer calc --workers=1 --timeout=60000 writer-paragraph-borders.spec.ts calc/cell-text-fit.spec.ts writer-native-border-page.spec.ts writer-page-borders.spec.ts -g "native six-line|native empty-hit|Writer page borders|border preset images|Writer applies real paragraph borders"
Command: node_modules/.bin/playwright test --config apps/office/playwright.CNSGY4.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts writer-frame-properties.spec.ts writer-viewport.spec.ts -g "Writer Page Style paints|after paragraph Borders|[Ff]rame.*[Bb]order"
Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:shared -- native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/source/tabpages/native-border-page.test.ts apps/office/e2e/writer-paragraph-borders.spec.ts apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/source/tabpages/native-border-page.test.ts apps/office/e2e/writer-paragraph-borders.spec.ts apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/source/tabpages/native-border-page.test.ts apps/office/e2e/writer-paragraph-borders.spec.ts apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass. Verified all 21 native SVG resources byte-for-byte, browser decoding, single-cell and range variants, keyboard movement, focus departure, manual changes and undo. Removed temporary Chrome config.

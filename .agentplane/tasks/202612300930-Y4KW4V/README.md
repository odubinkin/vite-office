---
id: "202612300930-Y4KW4V"
title: "Align shared border shadow controls with native icon views"
result_summary: "Use native shadow position icons in Writer and Calc border dialogs"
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
  updated_at: "2026-12-30T09:31:14.387Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T09:36:39.724Z"
  updated_by: "CODER"
  note: "Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T09:36:40.255Z"
  updated_by: "EVALUATOR"
  note: "Use native shadow position icons in Writer and Calc border dialogs"
  evaluated_sha: "13778a5962703f05a7755963a3eed8a8c5ca7288"
  blueprint_digest: "9251789c601a4f92db308f636a8b699669dd774c80e613c882cfc08993967808"
  evidence_refs:
    - ".agentplane/tasks/202612300930-Y4KW4V/README.md"
    - ".agentplane/tasks/202612300930-Y4KW4V/quality/20261230-093640255-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300930-Y4KW4V/quality/20261230-093640255-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300930-Y4KW4V/quality/20261230-093640255-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300930-Y4KW4V/blueprint/resolved-snapshot.json"
    - "13778a5962703f05a7755963a3eed8a8c5ca7288"
  findings:
    - "Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
commit:
  hash: "13778a5962703f05a7755963a3eed8a8c5ca7288"
  message: "🐛 Y4KW4V code: Use native shadow position icons in Writer and Calc border dialogs"
comments:
  -
    author: "CODER"
    body: "Start: Check shadow icon controls in Writer and Calc."
  -
    author: "CODER"
    body: "Verified: Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T09:31:14.753Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check shadow icon controls in Writer and Calc."
  -
    type: "verify"
    at: "2026-12-30T09:36:39.724Z"
    author: "CODER"
    state: "ok"
    note: "Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
  -
    type: "status"
    at: "2026-12-30T09:37:46.203Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T09:37:46.203Z"
doc_updated_by: "CODER"
description: "Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks."
sections:
  Summary: |-
    Align shared border shadow controls with native icon views

    Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.
  Scope: |-
    - In scope: Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.
    - Out of scope: unrelated refactors not required for "Align shared border shadow controls with native icon views".
  Plan: "Compare shared Writer and Calc border shadow controls with native CUI. Reuse icon navigation, bind the five native shadow images, validate mixed input, enabled state, draft edits and focus."
  Verify Steps: "Compare pinned CUI sources. Run affected Writer and Calc border tests and targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T09:36:39.724Z — VERIFY — ok

    By: CODER

    Note: Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:36:39.042Z, excerpt_hash=sha256:e4bbf2f69978e6a58c6d07b31b4477f985a2e74410052ccb90f81fab1c1cb55b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300930-Y4KW4V/blueprint/resolved-snapshot.json
    - old_digest: 9251789c601a4f92db308f636a8b699669dd774c80e613c882cfc08993967808
    - current_digest: 9251789c601a4f92db308f636a8b699669dd774c80e613c882cfc08993967808
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300930-Y4KW4V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300930-Y4KW4V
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
    Scope: shared border shadow controls. Pinned cui/inc/bitmaps.hlst, cui/source/tabpages/border.cxx, cui/uiconfig/ui/borderpage.ui and vcl/source/treelist/iconviewimpl.cxx. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.Y4KW4V.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y4KW4V.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts -g "Writer Page Style paints|shadow position"
    Result: fail before fix. Both pages returned zero of five shadow buttons.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y4KW4V.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts -g "native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y4KW4V.config.ts --project calc --workers=1 --timeout=60000 calc/dialog-surfaces.spec.ts -g "Calc delete dialogs stay opaque"
    Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass. Verified keyboard, draft retention, mixed cells, disabled controls, icon decoding and opaque Calc deletion panels at four viewport sizes. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Align shared border shadow controls with native icon views

Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.

## Scope

- In scope: Audit connected Writer and Calc shadow position controls against pinned CUI. Share existing border icon navigation, use native Colibre assets, preserve mixed states, focus and draft semantics. Cover affected consumers with targeted checks.
- Out of scope: unrelated refactors not required for "Align shared border shadow controls with native icon views".

## Plan

Compare shared Writer and Calc border shadow controls with native CUI. Reuse icon navigation, bind the five native shadow images, validate mixed input, enabled state, draft edits and focus.

## Verify Steps

Compare pinned CUI sources. Run affected Writer and Calc border tests and targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T09:36:39.724Z — VERIFY — ok

By: CODER

Note: Passed 49 targeted tests and 11 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier, SVG comparison and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:36:39.042Z, excerpt_hash=sha256:e4bbf2f69978e6a58c6d07b31b4477f985a2e74410052ccb90f81fab1c1cb55b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300930-Y4KW4V/blueprint/resolved-snapshot.json
- old_digest: 9251789c601a4f92db308f636a8b699669dd774c80e613c882cfc08993967808
- current_digest: 9251789c601a4f92db308f636a8b699669dd774c80e613c882cfc08993967808
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300930-Y4KW4V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300930-Y4KW4V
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

Scope: shared border shadow controls. Pinned cui/inc/bitmaps.hlst, cui/source/tabpages/border.cxx, cui/uiconfig/ui/borderpage.ui and vcl/source/treelist/iconviewimpl.cxx. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.Y4KW4V.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y4KW4V.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts -g "Writer Page Style paints|shadow position"
Result: fail before fix. Both pages returned zero of five shadow buttons.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y4KW4V.config.ts --project writer calc --workers=1 --timeout=60000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts -g "native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y4KW4V.config.ts --project calc --workers=1 --timeout=60000 calc/dialog-surfaces.spec.ts -g "Calc delete dialogs stay opaque"
Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass. Verified keyboard, draft retention, mixed cells, disabled controls, icon decoding and opaque Calc deletion panels at four viewport sizes. Removed temporary Chrome config.

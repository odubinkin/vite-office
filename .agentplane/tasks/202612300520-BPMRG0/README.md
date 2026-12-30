---
id: "202612300520-BPMRG0"
title: "Align Calc Options tree disclosure and keyboard navigation with VCL"
result_summary: "Restore Calc Options tree keyboard travel and native disclosure controls"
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
  updated_at: "2026-12-30T05:21:41.930Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:24:36.985Z"
  updated_by: "CODER"
  note: "Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:24:37.538Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc Options tree keyboard travel and native disclosure controls"
  evaluated_sha: "c25351f903292163c43cd487396eba3fdfd3a467"
  blueprint_digest: "722d18c272bf26d327eabd37da954a4a18de072f005bb872b28b02c81953bcd2"
  evidence_refs:
    - ".agentplane/tasks/202612300520-BPMRG0/README.md"
    - ".agentplane/tasks/202612300520-BPMRG0/quality/20261230-052437538-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300520-BPMRG0/quality/20261230-052437538-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300520-BPMRG0/quality/20261230-052437538-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300520-BPMRG0/blueprint/resolved-snapshot.json"
    - "c25351f903292163c43cd487396eba3fdfd3a467"
  findings:
    - "Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "c25351f903292163c43cd487396eba3fdfd3a467"
  message: "🐛 BPMRG0 code: Restore Calc Options tree keyboard travel and native disclosure controls"
comments:
  -
    author: "CODER"
    body: "Start: restore navigation and disclosure for the connected Calc Options category and pages, preserving invalid drafts and page transitions."
  -
    author: "CODER"
    body: "Verified: Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:21:42.290Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore navigation and disclosure for the connected Calc Options category and pages, preserving invalid drafts and page transitions."
  -
    type: "verify"
    at: "2026-12-30T05:24:36.985Z"
    author: "CODER"
    state: "ok"
    note: "Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:25:55.788Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:25:55.790Z"
doc_updated_by: "CODER"
description: "Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only."
sections:
  Summary: |-
    Align Calc Options tree disclosure and keyboard navigation with VCL

    Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.
  Scope: |-
    - In scope: Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.
    - Out of scope: unrelated refactors not required for "Align Calc Options tree disclosure and keyboard navigation with VCL".
  Plan: "1. CODER compare Options category and page selection with VCL. 2. Restore tree disclosure images, focus, arrow and boundary keys, reusing existing page validation and draft handling. 3. Verify in Chrome and targeted tests without expanding the available pages."
  Verify Steps: "Compare pinned treeopt and VCL sources. Check targeted Calc options and sort list tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:24:36.985Z — VERIFY — ok

    By: CODER

    Note: Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:24:36.168Z, excerpt_hash=sha256:1c9cf2aa6e8f791bcc8833cb28cd2037af8603ebfe193a4040cf7831c98e035d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300520-BPMRG0/blueprint/resolved-snapshot.json
    - old_digest: 722d18c272bf26d327eabd37da954a4a18de072f005bb872b28b02c81953bcd2
    - current_digest: 722d18c272bf26d327eabd37da954a4a18de072f005bb872b28b02c81953bcd2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300520-BPMRG0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300520-BPMRG0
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BPMRG0.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Options tree"
    Result: fail before fix. The selected Calculate row was inactive on entry.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BPMRG0.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
    Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx
    Result: pass. 38 Calc tests and 3 Chrome scenarios including visible row traversal, one tree tab stop, plus/minus, pointer disclosure, invalid draft focus and compact layouts.
    Evidence: Pinned cui/source/options/treeopt.cxx SelectHdl_Impl keeps the page for categories and restores selection on KeepPage. VCL svimpbox.cxx handles visible row travel, left/right, plus/minus and disclosure. vcl/inc/bitmaps.hlst maps both node symbols.
    Scope: Existing five Calc Options pages. With no search control connected, focus starts on the selected page instead of the native search entry. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc Options tree disclosure and keyboard navigation with VCL

Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.

## Scope

- In scope: Inspect the connected options tree and restore its native expanders, focus and navigation using existing sections only.
- Out of scope: unrelated refactors not required for "Align Calc Options tree disclosure and keyboard navigation with VCL".

## Plan

1. CODER compare Options category and page selection with VCL. 2. Restore tree disclosure images, focus, arrow and boundary keys, reusing existing page validation and draft handling. 3. Verify in Chrome and targeted tests without expanding the available pages.

## Verify Steps

Compare pinned treeopt and VCL sources. Check targeted Calc options and sort list tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:24:36.985Z — VERIFY — ok

By: CODER

Note: Passed 38 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:24:36.168Z, excerpt_hash=sha256:1c9cf2aa6e8f791bcc8833cb28cd2037af8603ebfe193a4040cf7831c98e035d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300520-BPMRG0/blueprint/resolved-snapshot.json
- old_digest: 722d18c272bf26d327eabd37da954a4a18de072f005bb872b28b02c81953bcd2
- current_digest: 722d18c272bf26d327eabd37da954a4a18de072f005bb872b28b02c81953bcd2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300520-BPMRG0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300520-BPMRG0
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.BPMRG0.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Options tree"
Result: fail before fix. The selected Calculate row was inactive on entry.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.BPMRG0.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx
Result: pass. 38 Calc tests and 3 Chrome scenarios including visible row traversal, one tree tab stop, plus/minus, pointer disclosure, invalid draft focus and compact layouts.
Evidence: Pinned cui/source/options/treeopt.cxx SelectHdl_Impl keeps the page for categories and restores selection on KeepPage. VCL svimpbox.cxx handles visible row travel, left/right, plus/minus and disclosure. vcl/inc/bitmaps.hlst maps both node symbols.
Scope: Existing five Calc Options pages. With no search control connected, focus starts on the selected page instead of the native search entry. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

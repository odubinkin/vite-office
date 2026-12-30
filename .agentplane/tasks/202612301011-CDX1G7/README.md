---
id: "202612301011-CDX1G7"
title: "Restore line style samples in connected Writer and Calc border pages"
result_summary: "Restore native line style samples in Writer and Calc border dialogs"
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
  updated_at: "2026-12-30T10:13:18.436Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:19:10.958Z"
  updated_by: "CODER"
  note: "Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:19:11.491Z"
  updated_by: "EVALUATOR"
  note: "Restore native line style samples in Writer and Calc border dialogs"
  evaluated_sha: "6d7f84f3754bb106a7273e72e8934fbe5cb0d5a2"
  blueprint_digest: "8bbcbdc84380d358e2115f89831310f64197a135cfde495fc6aed3de5362d86a"
  evidence_refs:
    - ".agentplane/tasks/202612301011-CDX1G7/README.md"
    - ".agentplane/tasks/202612301011-CDX1G7/quality/20261230-101911491-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612301011-CDX1G7/quality/20261230-101911491-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612301011-CDX1G7/quality/20261230-101911491-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612301011-CDX1G7/blueprint/resolved-snapshot.json"
    - "6d7f84f3754bb106a7273e72e8934fbe5cb0d5a2"
  findings:
    - "Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6d7f84f3754bb106a7273e72e8934fbe5cb0d5a2"
  message: "🐛 CDX1G7 code: Restore native line style samples in Writer and Calc border dialogs"
comments:
  -
    author: "CODER"
    body: "Start: Check line style previews and selection in both applications."
  -
    author: "CODER"
    body: "Verified: Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T10:13:18.798Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check line style previews and selection in both applications."
  -
    type: "verify"
    at: "2026-12-30T10:19:10.958Z"
    author: "CODER"
    state: "ok"
    note: "Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:20:21.523Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:20:21.524Z"
doc_updated_by: "CODER"
description: "Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set."
sections:
  Summary: |-
    Restore line style samples in connected Writer and Calc border pages

    Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.
  Scope: |-
    - In scope: Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.
    - Out of scope: unrelated refactors not required for "Restore line style samples in connected Writer and Calc border pages".
  Plan: "Compare SvtLineListBox and CUI resources. Restore selected and per-row samples for existing styles with native widths, dash patterns, colors and accessible names. Check keyboard and pointer handling."
  Verify Steps: "Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:19:10.958Z — VERIFY — ok

    By: CODER

    Note: Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:19:10.282Z, excerpt_hash=sha256:f0dc57d38f4f2794f154e13584ac370b2b6aff8a82c9130f31fa19425bc85348

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301011-CDX1G7/blueprint/resolved-snapshot.json
    - old_digest: 8bbcbdc84380d358e2115f89831310f64197a135cfde495fc6aed3de5362d86a
    - current_digest: 8bbcbdc84380d358e2115f89831310f64197a135cfde495fc6aed3de5362d86a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612301011-CDX1G7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612301011-CDX1G7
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
    Compared pinned svtools/source/control/ctrlbox.cxx (GetDashing, GetLineImage, UpdateEntries and UpdatePreview), svtools/inc/borderline.hrc, cui/source/tabpages/border.cxx and editeng/source/items/borderline.cxx. No desktop execution. Uses the existing style set and light window text color. Browsers without customizable select support keep text rows.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CDX1G7.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CDX1G7.config.ts --project writer calc --workers=1 --timeout=120000 writer-native-border-page.spec.ts calc/cell-text-fit.spec.ts -g "native six-line|Calc custom border thickness"
    Result: failed before fix. The selected field had no background image in either application. The first picker implementation leaked Escape to the table dialog. Local keyboard handling corrected it. Inspected screenshots at 390 and 1280 pixels.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CDX1G7.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts writer-table-border-common-state.spec.ts writer-native-collapsing-borders.spec.ts -g "native common border input|Calc custom border thickness|native coupled border|native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
    Command: cd apps/office && npm run test:shared -- line-style.test.ts border-line.test.ts native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- WriterTableDialog.test.tsx native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/svtools/browser/control/line-style.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/svtools/browser/control/line-style.test.ts apps/office/src/vcl/browser/styles.css
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/svtools/browser/control/line-style.test.ts
    Result: passed. Verified sample decoding, thickness change, dash lengths, relief lighting, pointer selection, Escape cancellation, Space reopening and Calc keyboard activation. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Restore line style samples in connected Writer and Calc border pages

Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.

## Scope

- In scope: Compare the existing line style selector to native CUI and SVTools. Correct sample rendering and interactions for available styles without changing the command set.
- Out of scope: unrelated refactors not required for "Restore line style samples in connected Writer and Calc border pages".

## Plan

Compare SvtLineListBox and CUI resources. Restore selected and per-row samples for existing styles with native widths, dash patterns, colors and accessible names. Check keyboard and pointer handling.

## Verify Steps

Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:19:10.958Z — VERIFY — ok

By: CODER

Note: Passed 111 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:19:10.282Z, excerpt_hash=sha256:f0dc57d38f4f2794f154e13584ac370b2b6aff8a82c9130f31fa19425bc85348

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301011-CDX1G7/blueprint/resolved-snapshot.json
- old_digest: 8bbcbdc84380d358e2115f89831310f64197a135cfde495fc6aed3de5362d86a
- current_digest: 8bbcbdc84380d358e2115f89831310f64197a135cfde495fc6aed3de5362d86a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612301011-CDX1G7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612301011-CDX1G7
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

Compared pinned svtools/source/control/ctrlbox.cxx (GetDashing, GetLineImage, UpdateEntries and UpdatePreview), svtools/inc/borderline.hrc, cui/source/tabpages/border.cxx and editeng/source/items/borderline.cxx. No desktop execution. Uses the existing style set and light window text color. Browsers without customizable select support keep text rows.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CDX1G7.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.CDX1G7.config.ts --project writer calc --workers=1 --timeout=120000 writer-native-border-page.spec.ts calc/cell-text-fit.spec.ts -g "native six-line|Calc custom border thickness"
Result: failed before fix. The selected field had no background image in either application. The first picker implementation leaked Escape to the table dialog. Local keyboard handling corrected it. Inspected screenshots at 390 and 1280 pixels.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.CDX1G7.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts writer-table-border-common-state.spec.ts writer-native-collapsing-borders.spec.ts -g "native common border input|Calc custom border thickness|native coupled border|native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
Command: cd apps/office && npm run test:shared -- line-style.test.ts border-line.test.ts native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- WriterTableDialog.test.tsx native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/svtools/browser/control/line-style.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/svtools/browser/control/line-style.test.ts apps/office/src/vcl/browser/styles.css
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svtools/browser/control/line-style.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/e2e/writer-native-border-page.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/svtools/browser/control/line-style.test.ts
Result: passed. Verified sample decoding, thickness change, dash lengths, relief lighting, pointer selection, Escape cancellation, Space reopening and Calc keyboard activation. Temporary Chrome config removed.

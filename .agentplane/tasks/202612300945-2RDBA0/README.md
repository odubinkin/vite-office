---
id: "202612300945-2RDBA0"
title: "Align existing Writer and Calc border line style and width edits"
result_summary: "Use native point increments for custom Writer and Calc border widths"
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
  updated_at: "2026-12-30T09:46:46.109Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:01:26.751Z"
  updated_by: "CODER"
  note: "Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:01:27.304Z"
  updated_by: "EVALUATOR"
  note: "Use native point increments for custom Writer and Calc border widths"
  evaluated_sha: "1b148b356300f0a629da85c1e0b04678eeba6ee9"
  blueprint_digest: "44157df6fdce188985bb6cf93e12086a1a8a38722da876282c87d59b212101c7"
  evidence_refs:
    - ".agentplane/tasks/202612300945-2RDBA0/README.md"
    - ".agentplane/tasks/202612300945-2RDBA0/quality/20261230-100127304-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300945-2RDBA0/quality/20261230-100127304-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300945-2RDBA0/quality/20261230-100127304-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300945-2RDBA0/blueprint/resolved-snapshot.json"
    - "1b148b356300f0a629da85c1e0b04678eeba6ee9"
  findings:
    - "Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "1b148b356300f0a629da85c1e0b04678eeba6ee9"
  message: "🐛 2RDBA0 code: Use native point increments for custom Writer and Calc border widths"
comments:
  -
    author: "CODER"
    body: "Start: Check custom border thickness, stepping and style transitions."
  -
    author: "CODER"
    body: "Verified: Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T09:46:46.764Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check custom border thickness, stepping and style transitions."
  -
    type: "verify"
    at: "2026-12-30T10:01:26.751Z"
    author: "CODER"
    state: "ok"
    note: "Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:02:35.358Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:02:35.359Z"
doc_updated_by: "CODER"
description: "Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests."
sections:
  Summary: |-
    Align existing Writer and Calc border line style and width edits

    Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.
  Scope: |-
    - In scope: Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.
    - Out of scope: unrelated refactors not required for "Align existing Writer and Calc border line style and width edits".
  Plan: "Compare native border width and style transitions, restore the normalized point spinner with keyboard, pointer, text and locale behavior in both connected applications."
  Verify Steps: "Compare pinned CUI sources. Run targeted shared and application border and metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:01:26.751Z — VERIFY — ok

    By: CODER

    Note: Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:01:26.029Z, excerpt_hash=sha256:4d7621797290807cfbcc482c61a7f1ac983ebd6e201e0d99113f730f08606133

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300945-2RDBA0/blueprint/resolved-snapshot.json
    - old_digest: 44157df6fdce188985bb6cf93e12086a1a8a38722da876282c87d59b212101c7
    - current_digest: 44157df6fdce188985bb6cf93e12086a1a8a38722da876282c87d59b212101c7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300945-2RDBA0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300945-2RDBA0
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
    Compared pinned cui/uiconfig/ui/borderpage.ui (adjustment1, linewidthmf) and cui/source/tabpages/border.cxx (SetLineWidth, ModifyWidthMFHdl_Impl, SelStyleHdl_Impl) without desktop execution. The shared browser metric binding now accepts an explicit scaled adjustment for this field. Existing physical fields retain their twip defaults.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.2RDBA0.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2RDBA0.config.ts --project writer calc --workers=1 --timeout=60000 writer-table-border-common-state.spec.ts calc/cell-text-fit.spec.ts -g "native common border input|Calc custom border thickness"
    Result: failed before fix. ArrowUp returned 2.01 in Writer and 0.76 in Calc instead of 2.25 pt and 1.00 pt.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.2RDBA0.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts writer-table-border-common-state.spec.ts writer-native-collapsing-borders.spec.ts -g "native common border input|Calc custom border thickness|native coupled border|native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
    Command: cd apps/office && npm run test:shared -- MetricSpinButton.test native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/metric-spin-binding.ts apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-table-border-common-state.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/metric-spin-binding.ts apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-table-border-common-state.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/metric-spin-binding.ts apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-table-border-common-state.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: passed. Verified localized hundredths, typed partial edits, keyboard steps, spin arrows, bounds, style changes and reopening applied values. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Align existing Writer and Calc border line style and width edits

Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.

## Scope

- In scope: Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.
- Out of scope: unrelated refactors not required for "Align existing Writer and Calc border line style and width edits".

## Plan

Compare native border width and style transitions, restore the normalized point spinner with keyboard, pointer, text and locale behavior in both connected applications.

## Verify Steps

Compare pinned CUI sources. Run targeted shared and application border and metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:01:26.751Z — VERIFY — ok

By: CODER

Note: Passed 114 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:01:26.029Z, excerpt_hash=sha256:4d7621797290807cfbcc482c61a7f1ac983ebd6e201e0d99113f730f08606133

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300945-2RDBA0/blueprint/resolved-snapshot.json
- old_digest: 44157df6fdce188985bb6cf93e12086a1a8a38722da876282c87d59b212101c7
- current_digest: 44157df6fdce188985bb6cf93e12086a1a8a38722da876282c87d59b212101c7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300945-2RDBA0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300945-2RDBA0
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

Compared pinned cui/uiconfig/ui/borderpage.ui (adjustment1, linewidthmf) and cui/source/tabpages/border.cxx (SetLineWidth, ModifyWidthMFHdl_Impl, SelStyleHdl_Impl) without desktop execution. The shared browser metric binding now accepts an explicit scaled adjustment for this field. Existing physical fields retain their twip defaults.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.2RDBA0.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.2RDBA0.config.ts --project writer calc --workers=1 --timeout=60000 writer-table-border-common-state.spec.ts calc/cell-text-fit.spec.ts -g "native common border input|Calc custom border thickness"
Result: failed before fix. ArrowUp returned 2.01 in Writer and 0.76 in Calc instead of 2.25 pt and 1.00 pt.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.2RDBA0.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts writer-table-border-common-state.spec.ts writer-native-collapsing-borders.spec.ts -g "native common border input|Calc custom border thickness|native coupled border|native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
Command: cd apps/office && npm run test:shared -- MetricSpinButton.test native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/metric-spin-binding.ts apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-table-border-common-state.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/metric-spin-binding.ts apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-table-border-common-state.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/svtools/browser/control/MetricSpinButton.tsx apps/office/src/svtools/browser/control/metric-spin-binding.ts apps/office/src/svtools/browser/control/MetricSpinButton.test.tsx apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-table-border-common-state.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: passed. Verified localized hundredths, typed partial edits, keyboard steps, spin arrows, bounds, style changes and reopening applied values. Removed temporary Chrome config.

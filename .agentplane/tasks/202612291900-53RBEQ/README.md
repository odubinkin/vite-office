---
id: "202612291900-53RBEQ"
title: "Align number format entry selection and editing with CUI"
result_summary: "Retain pending number format comments across code and option edits"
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
  updated_at: "2026-12-29T19:01:28.660Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:03:35.806Z"
  updated_by: "CODER"
  note: "Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:03:36.328Z"
  updated_by: "EVALUATOR"
  note: "Retain pending number format comments across code and option edits"
  evaluated_sha: "1c0b5c569364bf41958928431c958237a8abb4a1"
  blueprint_digest: "d03204416be16f6918f9c75d0f4460b92eb0e88206eabc3163870fad45075cfb"
  evidence_refs:
    - ".agentplane/tasks/202612291900-53RBEQ/README.md"
    - ".agentplane/tasks/202612291900-53RBEQ/quality/20261229-190336328-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291900-53RBEQ/quality/20261229-190336328-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291900-53RBEQ/quality/20261229-190336328-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291900-53RBEQ/blueprint/resolved-snapshot.json"
    - "1c0b5c569364bf41958928431c958237a8abb4a1"
  findings:
    - "Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "1c0b5c569364bf41958928431c958237a8abb4a1"
  message: "🐛 53RBEQ code: Retain pending number format comments across code and option edits"
comments:
  -
    author: "CODER"
    body: "Start: Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions."
  -
    author: "CODER"
    body: "Verified: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:01:29.017Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions."
  -
    type: "verify"
    at: "2026-12-29T19:03:35.806Z"
    author: "CODER"
    state: "ok"
    note: "Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:04:42.114Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:04:42.115Z"
doc_updated_by: "CODER"
description: "Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts."
sections:
  Summary: |-
    Align number format entry selection and editing with CUI

    Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.
  Scope: |-
    - In scope: Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.
    - Out of scope: unrelated refactors not required for "Align number format entry selection and editing with CUI".
  Plan: "Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions."
  Verify Steps: "Compare pinned CUI edit and option handlers with the shared page and both implicit Add paths. Run targeted format tests, Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:03:35.806Z — VERIFY — ok

    By: CODER

    Note: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:03:35.089Z, excerpt_hash=sha256:e0fdc6db8a543408828160a84880805a74c3785ea3b2f09d4f8671d59b1c1b61

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291900-53RBEQ/blueprint/resolved-snapshot.json
    - old_digest: d03204416be16f6918f9c75d0f4460b92eb0e88206eabc3163870fad45075cfb
    - current_digest: d03204416be16f6918f9c75d0f4460b92eb0e88206eabc3163870fad45075cfb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291900-53RBEQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291900-53RBEQ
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
    Command: cd apps/office && npm run test:calc -- calc-format-cells.test.tsx -t "rolls back a newly added format" --maxWorkers=1
    Result: fail before implementation, missing Reviewed after precision edit.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:shared -- numfmtsh.test.ts --maxWorkers=1 && npm run test:calc -- calc-format-cells.test.tsx -t "Numbers|spell-out|scientific|native Add|number format syntax|mixed untouched|rolls back a newly added format" --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx WriterDocInfoPage.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.53RBEQ.config.ts --workers=1 writer-native-table-tab.spec.ts calc/cell-text-fit.spec.ts --timeout=35000 -g "number format gallery|number format syntax|number format actions|red negative number"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/sc/browser/workflows/calc-cell-format-workflow.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/sc/browser/workflows/calc-cell-format-workflow.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/sc/browser/workflows/calc-cell-format-workflow.ts
    Result: pass
    Evidence: Compared pinned numfmt.cxx EditHdl_Impl, OptHdl_Impl, Click_Impl and LostFocusHdl_Impl. Calc retained the new comment through precision change and ODS round trip without overwriting the existing entry. Chrome verified Writer empty and retyped code, explicit Add, existing comment change and draft reset.
    Scope: Existing Numbers editor and Calc implicit Add only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align number format entry selection and editing with CUI

Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.

## Scope

- In scope: Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.
- Out of scope: unrelated refactors not required for "Align number format entry selection and editing with CUI".

## Plan

Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions.

## Verify Steps

Compare pinned CUI edit and option handlers with the shared page and both implicit Add paths. Run targeted format tests, Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:03:35.806Z — VERIFY — ok

By: CODER

Note: Passed 22 targeted tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:03:35.089Z, excerpt_hash=sha256:e0fdc6db8a543408828160a84880805a74c3785ea3b2f09d4f8671d59b1c1b61

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291900-53RBEQ/blueprint/resolved-snapshot.json
- old_digest: d03204416be16f6918f9c75d0f4460b92eb0e88206eabc3163870fad45075cfb
- current_digest: d03204416be16f6918f9c75d0f4460b92eb0e88206eabc3163870fad45075cfb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291900-53RBEQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291900-53RBEQ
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

Command: cd apps/office && npm run test:calc -- calc-format-cells.test.tsx -t "rolls back a newly added format" --maxWorkers=1
Result: fail before implementation, missing Reviewed after precision edit.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:shared -- numfmtsh.test.ts --maxWorkers=1 && npm run test:calc -- calc-format-cells.test.tsx -t "Numbers|spell-out|scientific|native Add|number format syntax|mixed untouched|rolls back a newly added format" --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx WriterDocInfoPage.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.53RBEQ.config.ts --workers=1 writer-native-table-tab.spec.ts calc/cell-text-fit.spec.ts --timeout=35000 -g "number format gallery|number format syntax|number format actions|red negative number"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/sc/browser/workflows/calc-cell-format-workflow.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/sc/browser/workflows/calc-cell-format-workflow.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/sc/browser/workflows/calc-cell-format-workflow.ts
Result: pass
Evidence: Compared pinned numfmt.cxx EditHdl_Impl, OptHdl_Impl, Click_Impl and LostFocusHdl_Impl. Calc retained the new comment through precision change and ODS round trip without overwriting the existing entry. Chrome verified Writer empty and retyped code, explicit Add, existing comment change and draft reset.
Scope: Existing Numbers editor and Calc implicit Add only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

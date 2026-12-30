---
id: "202612300454-ESW3R4"
title: "Align Calc filtered selection formatting state with GetTextAttrState"
result_summary: "Exclude filtered Calc rows from text formatting button state"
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
  updated_at: "2026-12-30T04:54:45.731Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:58:40.958Z"
  updated_by: "CODER"
  note: "Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:58:41.500Z"
  updated_by: "EVALUATOR"
  note: "Exclude filtered Calc rows from text formatting button state"
  evaluated_sha: "4a645781b1155e4beda6c8a7f296d10e572223d5"
  blueprint_digest: "fd13c2ac70ee8ce5444265dc76e9b4fd7ef6ad0ec7d216fe48f50f3300f9af19"
  evidence_refs:
    - ".agentplane/tasks/202612300454-ESW3R4/README.md"
    - ".agentplane/tasks/202612300454-ESW3R4/quality/20261230-045841500-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300454-ESW3R4/quality/20261230-045841500-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300454-ESW3R4/quality/20261230-045841500-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300454-ESW3R4/blueprint/resolved-snapshot.json"
    - "4a645781b1155e4beda6c8a7f296d10e572223d5"
  findings:
    - "Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "4a645781b1155e4beda6c8a7f296d10e572223d5"
  message: "🐛 ESW3R4 code: Exclude filtered Calc rows from text formatting button state"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc formatting states for filtered ranges."
  -
    author: "CODER"
    body: "Verified: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:54:46.103Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc formatting states for filtered ranges."
  -
    type: "verify"
    at: "2026-12-30T04:58:40.958Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:59:51.533Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:59:51.534Z"
doc_updated_by: "CODER"
description: "Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks."
sections:
  Summary: |-
    Align Calc filtered selection formatting state with GetTextAttrState

    Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.
  Scope: |-
    - In scope: Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.
    - Out of scope: unrelated refactors not required for "Align Calc filtered selection formatting state with GetTextAttrState".
  Plan: "Compare native filtered GetTextAttrState queries and execution. Correct affected whole-cell formatting checks on working marks, guard large selections and test filtering versus manual hiding, history and mark preservation."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc filtering and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:58:40.958Z — VERIFY — ok

    By: CODER

    Note: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:58:40.223Z, excerpt_hash=sha256:b3e4a7ab54f5331e4111b9303a944723d521b73e253bed5472fea592e63c8159

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300454-ESW3R4/blueprint/resolved-snapshot.json
    - old_digest: fd13c2ac70ee8ce5444265dc76e9b4fd7ef6ad0ec7d216fe48f50f3300f9af19
    - current_digest: fd13c2ac70ee8ce5444265dc76e9b4fd7ef6ad0ec7d216fe48f50f3300f9af19
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300454-ESW3R4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300454-ESW3R4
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
    Command: cd apps/office && npm run test:calc -- calc-filtered-formatting.test
    Result: fail before fix. Bold, italic, underline, double underline and both alignment axes reported mixed after formatting a filtered selection.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ESW3R4.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts calc/formatting-toolbar.spec.ts -g "AutoFilter|native cell formatting toolbar|toolbar press"
    Command: cd apps/office && npm run test:calc -- calc-filtered-formatting.test calc-alignment.test calc-character-format.test calc-script-emphasis.test calc-wrap-text.test paste-selection.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-filtered-formatting.test.ts apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/source/ui/view/viewfunc.ts apps/office/src/sc/source/ui/view/viewutil.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/sdi/scalc.ts apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-filtered-formatting.test.ts apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/source/ui/view/viewfunc.ts apps/office/src/sc/source/ui/view/viewutil.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/sdi/scalc.ts apps/office/e2e/calc/autofilter-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-filtered-formatting.test.ts apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/source/ui/view/viewfunc.ts apps/office/src/sc/source/ui/view/viewutil.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/sdi/scalc.ts apps/office/e2e/calc/autofilter-button.spec.ts
    Result: pass. 23 Calc tests include full columns, manual hiding, filtered rows, preserved live marks and history. 10 Chrome scenarios include real AutoFilter, visible bold text and undo/redo. Static checks clean.
    Evidence: Pinned sc/sdi/formatsh.sdi routes text toggles to GetTextAttrState. sc/source/ui/view/formatsh.cxx requests GetSelectionPattern(true) for these states and keeps the default for ExecuteTextAttr and GetAlignState. viewfunc.cxx subtracts filters on a copy after shrinking marks. sc/source/ui/undo/undoblk3.cxx ScUndoSelectionAttr::DoChange restores the affected marks, reflected in the history assertion. RowFiltered reports both visible and filtered span bounds.
    Scope: Connected Calc whole-cell formatting and filter state. Compared pinned sources without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc filtered selection formatting state with GetTextAttrState

Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.

## Scope

- In scope: Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.
- Out of scope: unrelated refactors not required for "Align Calc filtered selection formatting state with GetTextAttrState".

## Plan

Compare native filtered GetTextAttrState queries and execution. Correct affected whole-cell formatting checks on working marks, guard large selections and test filtering versus manual hiding, history and mark preservation.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc filtering and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:58:40.958Z — VERIFY — ok

By: CODER

Note: Passed 23 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:58:40.223Z, excerpt_hash=sha256:b3e4a7ab54f5331e4111b9303a944723d521b73e253bed5472fea592e63c8159

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300454-ESW3R4/blueprint/resolved-snapshot.json
- old_digest: fd13c2ac70ee8ce5444265dc76e9b4fd7ef6ad0ec7d216fe48f50f3300f9af19
- current_digest: fd13c2ac70ee8ce5444265dc76e9b4fd7ef6ad0ec7d216fe48f50f3300f9af19
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300454-ESW3R4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300454-ESW3R4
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

Command: cd apps/office && npm run test:calc -- calc-filtered-formatting.test
Result: fail before fix. Bold, italic, underline, double underline and both alignment axes reported mixed after formatting a filtered selection.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.ESW3R4.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts calc/formatting-toolbar.spec.ts -g "AutoFilter|native cell formatting toolbar|toolbar press"
Command: cd apps/office && npm run test:calc -- calc-filtered-formatting.test calc-alignment.test calc-character-format.test calc-script-emphasis.test calc-wrap-text.test paste-selection.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-filtered-formatting.test.ts apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/source/ui/view/viewfunc.ts apps/office/src/sc/source/ui/view/viewutil.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/sdi/scalc.ts apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-filtered-formatting.test.ts apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/source/ui/view/viewfunc.ts apps/office/src/sc/source/ui/view/viewutil.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/sdi/scalc.ts apps/office/e2e/calc/autofilter-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-filtered-formatting.test.ts apps/office/src/sc/source/ui/view/formatsh.ts apps/office/src/sc/source/ui/view/viewfunc.ts apps/office/src/sc/source/ui/view/viewutil.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/sdi/scalc.ts apps/office/e2e/calc/autofilter-button.spec.ts
Result: pass. 23 Calc tests include full columns, manual hiding, filtered rows, preserved live marks and history. 10 Chrome scenarios include real AutoFilter, visible bold text and undo/redo. Static checks clean.
Evidence: Pinned sc/sdi/formatsh.sdi routes text toggles to GetTextAttrState. sc/source/ui/view/formatsh.cxx requests GetSelectionPattern(true) for these states and keeps the default for ExecuteTextAttr and GetAlignState. viewfunc.cxx subtracts filters on a copy after shrinking marks. sc/source/ui/undo/undoblk3.cxx ScUndoSelectionAttr::DoChange restores the affected marks, reflected in the history assertion. RowFiltered reports both visible and filtered span bounds.
Scope: Connected Calc whole-cell formatting and filter state. Compared pinned sources without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

---
id: "202701011425-HJ0GVQ"
title: "Audit Calc Shift header anchors after changing selection surfaces"
result_summary: "honor physical modifiers on Calc formula header gestures"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T14:25:41.597Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:29:35.901Z"
  updated_by: "CODER"
  note: "Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:29:36.438Z"
  updated_by: "EVALUATOR"
  note: "honor physical modifiers on Calc formula header gestures"
  evaluated_sha: "fe55d6866ec35d271302ecad25c6782fa3641d96"
  blueprint_digest: "5d58ec9257c45ad75ce88780c716eac9f9459b6008c6020a887286e54ec3803c"
  evidence_refs:
    - ".agentplane/tasks/202701011425-HJ0GVQ/README.md"
    - ".agentplane/tasks/202701011425-HJ0GVQ/quality/20270101-142936438-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011425-HJ0GVQ/quality/20270101-142936438-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011425-HJ0GVQ/quality/20270101-142936438-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011425-HJ0GVQ/blueprint/resolved-snapshot.json"
    - "fe55d6866ec35d271302ecad25c6782fa3641d96"
  findings:
    - "Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "fe55d6866ec35d271302ecad25c6782fa3641d96"
  message: "🐛 HJ0GVQ code: honor physical modifiers on Calc formula header gestures"
comments:
  -
    author: "CODER"
    body: "Start: Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions."
  -
    author: "CODER"
    body: "Verified: Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:25:41.959Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions."
  -
    type: "verify"
    at: "2027-01-01T14:29:35.901Z"
    author: "CODER"
    state: "ok"
    note: "Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:30:43.930Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:30:43.930Z"
doc_updated_by: "CODER"
description: "Compare active Calc header selection with pinned native anchor handling when switching between cells, rows and columns, and fix demonstrated differences."
sections:
  Summary: |-
    Audit Calc Shift header anchors after changing selection surfaces

    Compare active Calc header selection with pinned native anchor handling when switching between cells, rows and columns, and fix demonstrated differences.
  Scope: "Existing Calc header anchor and mark handling across selection changes. Exclude new commands and intentional dialog differences."
  Plan: "Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions."
  Verify Steps: "Trace pinned header and selection engine methods. Run focused Calc Chrome and unit checks, scoped TS, lint, formatting, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:29:35.901Z — VERIFY — ok

    By: CODER

    Note: Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:29:35.197Z, excerpt_hash=sha256:278ead5b4ac8750d1bf1c5f80023cd9db2eb24e41761f60c1740dae7c9428adb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011425-HJ0GVQ/blueprint/resolved-snapshot.json
    - old_digest: 5d58ec9257c45ad75ce88780c716eac9f9459b6008c6020a887286e54ec3803c
    - current_digest: 5d58ec9257c45ad75ce88780c716eac9f9459b6008c6020a887286e54ec3803c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011425-HJ0GVQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011425-HJ0GVQ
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
    Scope: Compare pinned ScHeaderControl::MouseButtonDown, ScTabView::DoneRefMode and InitRefMode with mounted Chrome. The formula branch precedes SelectionEngine modifier locks. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.HJ0GVQ.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HJ0GVQ.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts -g "Calc formula headers"
    Result: both locked modes incorrectly affected a plain row click after pointing at column B. Extending returned B1:XFD3 and Adding appended A3:XFD3 to the previous reference. A separate cell deselection test used Control-click on macOS. Changed primary selection gestures to ControlOrMeta and kept the assertions.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/controller/calc-pointer-selection.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/controller/calc-pointer-selection.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/controller/calc-pointer-selection.ts
    Command: cd apps/office && npm run test:calc -- calc-selection-mode.test.tsx reference-input.test.ts mouse-block.test.ts calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HJ0GVQ.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts calc/status-controls.spec.ts -g "Calc formula headers|points formula references and cell/header|Calc clips formula references|Calc selection and summary|Calc scrolls a dragged formula|Calc follows the formula"
    Result: pass. 41 unit tests and 9 Chrome cases. Plain clicks replace the header reference, Shift extends and the primary modifier adds a separate argument in both locked modes. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Calc Shift header anchors after changing selection surfaces

Compare active Calc header selection with pinned native anchor handling when switching between cells, rows and columns, and fix demonstrated differences.

## Scope

Existing Calc header anchor and mark handling across selection changes. Exclude new commands and intentional dialog differences.

## Plan

Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions.

## Verify Steps

Trace pinned header and selection engine methods. Run focused Calc Chrome and unit checks, scoped TS, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:29:35.901Z — VERIFY — ok

By: CODER

Note: Passed 41 targeted Calc units and 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:29:35.197Z, excerpt_hash=sha256:278ead5b4ac8750d1bf1c5f80023cd9db2eb24e41761f60c1740dae7c9428adb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011425-HJ0GVQ/blueprint/resolved-snapshot.json
- old_digest: 5d58ec9257c45ad75ce88780c716eac9f9459b6008c6020a887286e54ec3803c
- current_digest: 5d58ec9257c45ad75ce88780c716eac9f9459b6008c6020a887286e54ec3803c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011425-HJ0GVQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011425-HJ0GVQ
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

Scope: Compare pinned ScHeaderControl::MouseButtonDown, ScTabView::DoneRefMode and InitRefMode with mounted Chrome. The formula branch precedes SelectionEngine modifier locks. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.HJ0GVQ.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.HJ0GVQ.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts -g "Calc formula headers"
Result: both locked modes incorrectly affected a plain row click after pointing at column B. Extending returned B1:XFD3 and Adding appended A3:XFD3 to the previous reference. A separate cell deselection test used Control-click on macOS. Changed primary selection gestures to ControlOrMeta and kept the assertions.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/controller/calc-pointer-selection.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/controller/calc-pointer-selection.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/formula-pointing.spec.ts apps/office/src/sc/browser/controller/calc-pointer-selection.ts
Command: cd apps/office && npm run test:calc -- calc-selection-mode.test.tsx reference-input.test.ts mouse-block.test.ts calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.HJ0GVQ.config.ts --project calc --workers=1 --timeout=35000 calc/formula-pointing.spec.ts calc/status-controls.spec.ts -g "Calc formula headers|points formula references and cell/header|Calc clips formula references|Calc selection and summary|Calc scrolls a dragged formula|Calc follows the formula"
Result: pass. 41 unit tests and 9 Chrome cases. Plain clicks replace the header reference, Shift extends and the primary modifier adds a separate argument in both locked modes. Removed temporary config.

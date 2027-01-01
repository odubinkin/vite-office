---
id: "202701011406-ND6FX1"
title: "Audit Calc context menu targeting on merged cells"
result_summary: "commit Calc edits before marked-cell menus and expose frozen editors"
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
  updated_at: "2027-01-01T14:07:07.962Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:11:39.483Z"
  updated_by: "CODER"
  note: "Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:11:40.018Z"
  updated_by: "EVALUATOR"
  note: "commit Calc edits before marked-cell menus and expose frozen editors"
  evaluated_sha: "a250d21857b99cbb97e9e93fdc75fcc4c1f46a91"
  blueprint_digest: "07235fb83196272d18df5b57b023a658ea686580362deed1b17836d82ce560cc"
  evidence_refs:
    - ".agentplane/tasks/202701011406-ND6FX1/README.md"
    - ".agentplane/tasks/202701011406-ND6FX1/quality/20270101-141140018-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011406-ND6FX1/quality/20270101-141140018-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011406-ND6FX1/quality/20270101-141140018-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011406-ND6FX1/blueprint/resolved-snapshot.json"
    - "a250d21857b99cbb97e9e93fdc75fcc4c1f46a91"
  findings:
    - "Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "a250d21857b99cbb97e9e93fdc75fcc4c1f46a91"
  message: "🐛 ND6FX1 code: commit Calc edits before marked-cell menus and expose frozen editors"
comments:
  -
    author: "CODER"
    body: "Start: Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases."
  -
    author: "CODER"
    body: "Verified: Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:07:08.325Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases."
  -
    type: "verify"
    at: "2027-01-01T14:11:39.483Z"
    author: "CODER"
    state: "ok"
    note: "Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:12:32.406Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:12:32.406Z"
doc_updated_by: "CODER"
description: "Compare right clicks on merged cells within and outside selections against pinned Calc, including scrolled panes. Correct demonstrated targeting or selection mismatches."
sections:
  Summary: |-
    Audit Calc context menu targeting on merged cells

    Compare right clicks on merged cells within and outside selections against pinned Calc, including scrolled panes. Correct demonstrated targeting or selection mismatches.
  Scope: "Existing Calc context menu selection, merged cell hit testing and ending edits when right clicking outside the active editor."
  Plan: "Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases."
  Verify Steps: "Compare native ScGridWindow::SelectForContextMenu. Focused Chrome, Calc Vitest, build, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:11:39.483Z — VERIFY — ok

    By: CODER

    Note: Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:11:38.800Z, excerpt_hash=sha256:5adfd6758fd972080fd7eea435db075b0529f8bb62efbe82662846e9f07422d8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011406-ND6FX1/blueprint/resolved-snapshot.json
    - old_digest: 07235fb83196272d18df5b57b023a658ea686580362deed1b17836d82ce560cc
    - current_digest: 07235fb83196272d18df5b57b023a658ea686580362deed1b17836d82ce560cc
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011406-ND6FX1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011406-ND6FX1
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
    Scope: Calc grid menu selection. Pinned sc/source/ui/view/gridwin.cxx Command and SelectForContextMenu commit outside edits before preserving a marked cell. Compared with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ND6FX1.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ND6FX1.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts -g "Calc merged context"
    Result: failed before changes. A1 remained in edit mode with its value missing when opening the context menu inside A1:D5 on the lower part of B2:C4. A frozen row also intercepted the edit menu request. The pane test now compares against the actual rendered cell ID.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-cell-selection.test.tsx calc-edit-clipboard.test.tsx calc-validation-input.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.ND6FX1.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/interrupted-tracking.spec.ts calc/comment-overlay.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc scrolls the live editor|Calc paints a frozen merge|Calc merged context|Calc merged mouse arrows|Calc cancels autofill before|Calc stops resizing before|Calc switches adjacent comments"
    Result: pass. Evidence: 38 Calc units and 10 Chrome cases including inside editor selection, outside commit, mark retention, new target selection, scrolled frozen panes, interrupted tracking and comments. Build and static checks passed.
id_source: "generated"
---
## Summary

Audit Calc context menu targeting on merged cells

Compare right clicks on merged cells within and outside selections against pinned Calc, including scrolled panes. Correct demonstrated targeting or selection mismatches.

## Scope

Existing Calc context menu selection, merged cell hit testing and ending edits when right clicking outside the active editor.

## Plan

Verify preserved marks, cursor changes and draft commitment over merged cells. Fix proven differences and check focused regression cases.

## Verify Steps

Compare native ScGridWindow::SelectForContextMenu. Focused Chrome, Calc Vitest, build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:11:39.483Z — VERIFY — ok

By: CODER

Note: Passed 38 targeted Calc units and 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:11:38.800Z, excerpt_hash=sha256:5adfd6758fd972080fd7eea435db075b0529f8bb62efbe82662846e9f07422d8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011406-ND6FX1/blueprint/resolved-snapshot.json
- old_digest: 07235fb83196272d18df5b57b023a658ea686580362deed1b17836d82ce560cc
- current_digest: 07235fb83196272d18df5b57b023a658ea686580362deed1b17836d82ce560cc
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011406-ND6FX1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011406-ND6FX1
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

Scope: Calc grid menu selection. Pinned sc/source/ui/view/gridwin.cxx Command and SelectForContextMenu commit outside edits before preserving a marked cell. Compared with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.ND6FX1.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.ND6FX1.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts -g "Calc merged context"
Result: failed before changes. A1 remained in edit mode with its value missing when opening the context menu inside A1:D5 on the lower part of B2:C4. A frozen row also intercepted the edit menu request. The pane test now compares against the actual rendered cell ID.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-cell-selection.test.tsx calc-edit-clipboard.test.tsx calc-validation-input.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.ND6FX1.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/interrupted-tracking.spec.ts calc/comment-overlay.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc scrolls the live editor|Calc paints a frozen merge|Calc merged context|Calc merged mouse arrows|Calc cancels autofill before|Calc stops resizing before|Calc switches adjacent comments"
Result: pass. Evidence: 38 Calc units and 10 Chrome cases including inside editor selection, outside commit, mark retention, new target selection, scrolled frozen panes, interrupted tracking and comments. Build and static checks passed.

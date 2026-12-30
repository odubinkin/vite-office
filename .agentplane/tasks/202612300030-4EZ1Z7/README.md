---
id: "202612300030-4EZ1Z7"
title: "Audit Calc single-line cell edit navigation and reveal"
result_summary: "Reveal the active Calc caret in overflowing single-line cell inputs"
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
  updated_at: "2026-12-30T00:30:22.021Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T00:34:58.085Z"
  updated_by: "CODER"
  note: "Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T00:34:58.606Z"
  updated_by: "EVALUATOR"
  note: "Reveal the active Calc caret in overflowing single-line cell inputs"
  evaluated_sha: "19134faac7f4700142f8d8430eb9c7b078d9ffcc"
  blueprint_digest: "954696a1bb20e30847bc6ed281dbf78ea3f969ef8929b42a565e3792d1fa7146"
  evidence_refs:
    - ".agentplane/tasks/202612300030-4EZ1Z7/README.md"
    - ".agentplane/tasks/202612300030-4EZ1Z7/quality/20261230-003458606-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300030-4EZ1Z7/quality/20261230-003458606-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300030-4EZ1Z7/quality/20261230-003458606-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300030-4EZ1Z7/blueprint/resolved-snapshot.json"
    - "19134faac7f4700142f8d8430eb9c7b078d9ffcc"
  findings:
    - "Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "19134faac7f4700142f8d8430eb9c7b078d9ffcc"
  message: "🐛 4EZ1Z7 code: Reveal the active Calc caret in overflowing single-line cell inputs"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing Calc single-line editor and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:30:22.382Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Calc single-line editor and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-30T00:34:58.085Z"
    author: "CODER"
    state: "ok"
    note: "Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T00:36:04.653Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T00:36:04.654Z"
doc_updated_by: "CODER"
description: "Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome."
sections:
  Summary: |-
    Audit Calc single-line cell edit navigation and reveal

    Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.
  Scope: |-
    - In scope: Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.
    - Out of scope: unrelated refactors not required for "Audit Calc single-line cell edit navigation and reveal".
  Plan: "Test single-line Calc F2, Home, End and word movement across overflowing LTR and RTL input. Compare visibility with EditEngine and fix confirmed differences. Verify selection direction, edits and sheet stability."
  Verify Steps: "Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T00:34:58.085Z — VERIFY — ok

    By: CODER

    Note: Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:34:57.438Z, excerpt_hash=sha256:e30c7a5c59d568880430e8420924bbc074c981fc4a992f64c9144fcd03911a44

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300030-4EZ1Z7/blueprint/resolved-snapshot.json
    - old_digest: 954696a1bb20e30847bc6ed281dbf78ea3f969ef8929b42a565e3792d1fa7146
    - current_digest: 954696a1bb20e30847bc6ed281dbf78ea3f969ef8929b42a565e3792d1fa7146
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300030-4EZ1Z7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300030-4EZ1Z7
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4EZ1Z7.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "single-line draft"
    Result: before implementation F2 placed the cursor at the end with a scroll gap of 4048 CSS pixels for LTR and 5223 for RTL. Both directions passed after correction.
    Command: cd apps/office && npm run test:calc -- calc-input-mode calc-input-traversal calc-cell-text-layout calc-wrap-text --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.4EZ1Z7.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "single-line draft|overflowing draft|EditEngine word|EditEngine character|mirrors input line|live IME|input line focus|edit caret at the double click|caret at edit line boundaries"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass
    Evidence: Pinned editeng/source/editeng/impedit.cxx ImpEditView::ShowCursor follows the moving selection endpoint. ImplGetCursorRectAndMaybeScroll follows both horizontal edges and returns to the origin for the first position. Chrome tests check F2, Home, End, Shift selections, word travel into the middle of the draft, replacement, and unchanged grid scroll.
    Scope: Existing Calc single-line edits. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc single-line cell edit navigation and reveal

Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.

## Scope

- In scope: Check active plain cell edit travel and selection visibility against EditEngine ShowCursor. Fix observed discrepancies without changing worksheet scroll or adding commands. Test actual keyboard editing in Chrome.
- Out of scope: unrelated refactors not required for "Audit Calc single-line cell edit navigation and reveal".

## Plan

Test single-line Calc F2, Home, End and word movement across overflowing LTR and RTL input. Compare visibility with EditEngine and fix confirmed differences. Verify selection direction, edits and sheet stability.

## Verify Steps

Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T00:34:58.085Z — VERIFY — ok

By: CODER

Note: Passed 28 Calc input and layout tests, 29 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:34:57.438Z, excerpt_hash=sha256:e30c7a5c59d568880430e8420924bbc074c981fc4a992f64c9144fcd03911a44

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300030-4EZ1Z7/blueprint/resolved-snapshot.json
- old_digest: 954696a1bb20e30847bc6ed281dbf78ea3f969ef8929b42a565e3792d1fa7146
- current_digest: 954696a1bb20e30847bc6ed281dbf78ea3f969ef8929b42a565e3792d1fa7146
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300030-4EZ1Z7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300030-4EZ1Z7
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.4EZ1Z7.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "single-line draft"
Result: before implementation F2 placed the cursor at the end with a scroll gap of 4048 CSS pixels for LTR and 5223 for RTL. Both directions passed after correction.
Command: cd apps/office && npm run test:calc -- calc-input-mode calc-input-traversal calc-cell-text-layout calc-wrap-text --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.4EZ1Z7.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "single-line draft|overflowing draft|EditEngine word|EditEngine character|mirrors input line|live IME|input line focus|edit caret at the double click|caret at edit line boundaries"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass
Evidence: Pinned editeng/source/editeng/impedit.cxx ImpEditView::ShowCursor follows the moving selection endpoint. ImplGetCursorRectAndMaybeScroll follows both horizontal edges and returns to the origin for the first position. Chrome tests check F2, Home, End, Shift selections, word travel into the middle of the draft, replacement, and unchanged grid scroll.
Scope: Existing Calc single-line edits. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

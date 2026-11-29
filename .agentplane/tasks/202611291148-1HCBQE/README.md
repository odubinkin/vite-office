---
id: "202611291148-1HCBQE"
title: "Connect Calc Insert and Append Sheet workflows"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on:
  - "202611291130-WXE3J2"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:49:00.102Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect native blank insertion and append from Calc sheet menus and tab controls."
events:
  -
    type: "status"
    at: "2026-11-29T11:49:00.690Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native blank insertion and append from Calc sheet menus and tab controls."
doc_version: 3
doc_updated_at: "2026-11-29T12:02:20.074Z"
doc_updated_by: "CODER"
description: "Route native Insert and Add from Calc menus and the tab strip. Implement blank sheet insertion and append as the native document and view commands, with grouped history, formula reference maintenance, and initial dialog state."
sections:
  Summary: |-
    Connect Calc Insert and Append Sheet workflows

    Route native Insert and Add from Calc menus and the tab strip. Implement blank sheet insertion and append as the native document and view commands, with grouped history, formula reference maintenance, and initial dialog state.
  Scope: "Blank-sheet insertion, append and the existing tab-strip shortcut. Include native dialog positions, counts and names, typed arguments, sheet reference owner updates, one action per insertion, keyboard or button entry and source evidence. The From File branch needs the separate cross-document sheet-transfer and link model and remains outside this task."
  Plan: "Extend native ScDocument tab creation and its sheet reference owner for contiguous insertion. Add the document and view operations and reusable insertion history, preserving native single and grouped selection on undo. Route Insert and Add to their native structure in the Sheet menu and context popup and route the existing plus button through the direct append operation. Render the original position, count and name controls, use native slot arguments, preserve native naming defaults, and cover source-backed UI scenarios and reference and history regressions. Verify affected tests only."
  Verify Steps: "Run one-worker Calc tests for the Insert and Add Sheet dialog controls, naming, direct and typed entry points, single and grouped history, scenario placement, sheet references and the adjacent sheet UI. Verify Office types, scoped Prettier, ESLint and JSDoc, routing, dependency rules, file size, Calc inventory and pinned-source provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-insert,calc-sheet-delete,calc-sheet-popup,calc-sheet-tab-dialogs,calc-scenarios,calc-sheet-rename,calc-goto-sheet,calc-workbench,calc-presenters,calc-sheet-protection}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/data/{document.sheet-names,document.references,document.formula,document.scalar,documentimport.formulas,reference-protocol}.test.ts -t '^(?!.*preserves compiler/runtime errors and explicit unsupported boundaries)'`
      Result: pass.
      Evidence: 105 passed, one unrelated baseline assertion excluded, 17 affected files, one worker.
      Scope: Native menus, plus button, insertion and append dialogs, name and Index contracts, cancellation, groups, scenarios, structural and reference history.
    - Command: `npm run typecheck --workspace @vite-office/office`
      Result: pass.
      Evidence: Office TypeScript passed.
      Scope: Office workspace.
    - Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/1HCBQE-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/1HCBQE-source-paths.txt && node output/calc-next/1HCBQE-jsdoc.mjs`
      Result: pass.
      Evidence: Diff check, Prettier, ESLint and scoped JSDoc passed for the changed paths.
      Scope: Changed implementation, tests and registry.
    - Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
      Result: pass.
      Evidence: Routing, dependencies and file-size policies passed.
      Scope: Repo policies and dependency boundaries.
    - Command: `node_modules/.bin/tsx output/calc-next/1HCBQE-provenance.ts && node_modules/.bin/tsx output/calc-next/1HCBQE-semantics.ts && npm run inventory:parity:calc`
      Result: pass.
      Evidence: Pinned provenance checked 18 runtime records, semantic verification and Calc inventory passed with zero semantic violations.
      Scope: Calc provenance, capability and semantic metadata.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-insert,calc-sheet-delete,calc-sheet-popup,calc-sheet-tab-dialogs,calc-scenarios,calc-sheet-rename,calc-goto-sheet,calc-workbench,calc-presenters,calc-sheet-protection}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/data/{document.sheet-names,document.references,document.formula,document.scalar,documentimport.formulas,reference-protocol}.test.ts`
      Result: fail on the initial run.
      Evidence: `document.formula.test.ts:80` expected a “not implemented” throw from a formula the compiler already supports. The other 104 assertions passed.
      Scope: Exploratory adjacent formula file included with the task suites.
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.1HCBQE-baseline.config.ts --project calc --maxWorkers 1 --reporter verbose src/sc/source/core/data/document.formula.test.ts -t 'preserves compiler/runtime errors'`
      Result: fail, same assertion on source revision `9fa5fb488` before this task.
      Evidence: `output/calc-next/1HCBQE-baseline.log` shows the identical assertion and compiler outcome. The final targeted run excludes that assertion only, while retaining the same file's structural sheet insertion checks.
      Scope: Isolated pre-existing compiler expectation outside the insertion acceptance criteria.

    CALC-934 through CALC-936 record native group limits, the highest-selected-tab edge case and request completion before document name admission. The From File controls depend on cross-document transfer and linked-sheet owners, outside this task's blank-sheet scope.
id_source: "generated"
---
## Summary

Connect Calc Insert and Append Sheet workflows

Route native Insert and Add from Calc menus and the tab strip. Implement blank sheet insertion and append as the native document and view commands, with grouped history, formula reference maintenance, and initial dialog state.

## Scope

Blank-sheet insertion, append and the existing tab-strip shortcut. Include native dialog positions, counts and names, typed arguments, sheet reference owner updates, one action per insertion, keyboard or button entry and source evidence. The From File branch needs the separate cross-document sheet-transfer and link model and remains outside this task.

## Plan

Extend native ScDocument tab creation and its sheet reference owner for contiguous insertion. Add the document and view operations and reusable insertion history, preserving native single and grouped selection on undo. Route Insert and Add to their native structure in the Sheet menu and context popup and route the existing plus button through the direct append operation. Render the original position, count and name controls, use native slot arguments, preserve native naming defaults, and cover source-backed UI scenarios and reference and history regressions. Verify affected tests only.

## Verify Steps

Run one-worker Calc tests for the Insert and Add Sheet dialog controls, naming, direct and typed entry points, single and grouped history, scenario placement, sheet references and the adjacent sheet UI. Verify Office types, scoped Prettier, ESLint and JSDoc, routing, dependency rules, file size, Calc inventory and pinned-source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-insert,calc-sheet-delete,calc-sheet-popup,calc-sheet-tab-dialogs,calc-scenarios,calc-sheet-rename,calc-goto-sheet,calc-workbench,calc-presenters,calc-sheet-protection}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/data/{document.sheet-names,document.references,document.formula,document.scalar,documentimport.formulas,reference-protocol}.test.ts -t '^(?!.*preserves compiler/runtime errors and explicit unsupported boundaries)'`
  Result: pass.
  Evidence: 105 passed, one unrelated baseline assertion excluded, 17 affected files, one worker.
  Scope: Native menus, plus button, insertion and append dialogs, name and Index contracts, cancellation, groups, scenarios, structural and reference history.
- Command: `npm run typecheck --workspace @vite-office/office`
  Result: pass.
  Evidence: Office TypeScript passed.
  Scope: Office workspace.
- Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/1HCBQE-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/1HCBQE-source-paths.txt && node output/calc-next/1HCBQE-jsdoc.mjs`
  Result: pass.
  Evidence: Diff check, Prettier, ESLint and scoped JSDoc passed for the changed paths.
  Scope: Changed implementation, tests and registry.
- Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
  Result: pass.
  Evidence: Routing, dependencies and file-size policies passed.
  Scope: Repo policies and dependency boundaries.
- Command: `node_modules/.bin/tsx output/calc-next/1HCBQE-provenance.ts && node_modules/.bin/tsx output/calc-next/1HCBQE-semantics.ts && npm run inventory:parity:calc`
  Result: pass.
  Evidence: Pinned provenance checked 18 runtime records, semantic verification and Calc inventory passed with zero semantic violations.
  Scope: Calc provenance, capability and semantic metadata.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-insert,calc-sheet-delete,calc-sheet-popup,calc-sheet-tab-dialogs,calc-scenarios,calc-sheet-rename,calc-goto-sheet,calc-workbench,calc-presenters,calc-sheet-protection}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/core/data/{document.sheet-names,document.references,document.formula,document.scalar,documentimport.formulas,reference-protocol}.test.ts`
  Result: fail on the initial run.
  Evidence: `document.formula.test.ts:80` expected a “not implemented” throw from a formula the compiler already supports. The other 104 assertions passed.
  Scope: Exploratory adjacent formula file included with the task suites.
- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.1HCBQE-baseline.config.ts --project calc --maxWorkers 1 --reporter verbose src/sc/source/core/data/document.formula.test.ts -t 'preserves compiler/runtime errors'`
  Result: fail, same assertion on source revision `9fa5fb488` before this task.
  Evidence: `output/calc-next/1HCBQE-baseline.log` shows the identical assertion and compiler outcome. The final targeted run excludes that assertion only, while retaining the same file's structural sheet insertion checks.
  Scope: Isolated pre-existing compiler expectation outside the insertion acceptance criteria.

CALC-934 through CALC-936 record native group limits, the highest-selected-tab edge case and request completion before document name admission. The From File controls depend on cross-document transfer and linked-sheet owners, outside this task's blank-sheet scope.

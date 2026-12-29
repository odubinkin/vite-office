---
id: "202612292038-DG4TP3"
title: "Audit Writer vertical arrow travel through uneven table content"
result_summary: "Keep Writer vertical caret travel aligned across manual line breaks"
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
  updated_at: "2026-12-29T20:39:36.563Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:46:28.085Z"
  updated_by: "CODER"
  note: "Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:46:28.602Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer vertical caret travel aligned across manual line breaks"
  evaluated_sha: "6a787446dabf0c73931871c3be150436912c4cac"
  blueprint_digest: "666de80baaee648f9640f57d1e6a67e43cb2debf8bdc4abb67c910ed278a7ad3"
  evidence_refs:
    - ".agentplane/tasks/202612292038-DG4TP3/README.md"
    - ".agentplane/tasks/202612292038-DG4TP3/quality/20261229-204628602-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292038-DG4TP3/quality/20261229-204628602-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292038-DG4TP3/quality/20261229-204628602-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292038-DG4TP3/blueprint/resolved-snapshot.json"
    - "6a787446dabf0c73931871c3be150436912c4cac"
  findings:
    - "Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "6a787446dabf0c73931871c3be150436912c4cac"
  message: "🐛 DG4TP3 code: Keep Writer vertical caret travel aligned across manual line breaks"
comments:
  -
    author: "CODER"
    body: "Start: Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys."
  -
    author: "CODER"
    body: "Verified: Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:39:36.934Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys."
  -
    type: "verify"
    at: "2026-12-29T20:46:28.085Z"
    author: "CODER"
    state: "ok"
    note: "Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:47:19.618Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:47:19.619Z"
doc_updated_by: "CODER"
description: "Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage."
sections:
  Summary: |-
    Audit Writer vertical arrow travel through uneven table content

    Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.
  Scope: |-
    - In scope: Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical arrow travel through uneven table content".
  Plan: "Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys."
  Verify Steps: "Compare pinned SwCursor UpDown and layout travel. Run targeted Writer cursor tests and Chrome table navigation tests for multiline content and boundaries, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:46:28.085Z — VERIFY — ok

    By: CODER

    Note: Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:46:27.439Z, excerpt_hash=sha256:c82fc8395cec44badca87132fd8bb92aa29c77470db889c01433f10c7ecf8d0d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292038-DG4TP3/blueprint/resolved-snapshot.json
    - old_digest: 666de80baaee648f9640f57d1e6a67e43cb2debf8bdc4abb67c910ed278a7ad3
    - current_digest: 666de80baaee648f9640f57d1e6a67e43cb2debf8bdc4abb67c910ed278a7ad3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292038-DG4TP3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292038-DG4TP3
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines centered"
    Result: fail before implementation. Up stayed on the blank line when the centered cell was offscreen.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines centered|Writer screen travel retains|Shift page selection from body|empty line after a trailing break|moves down from End at a soft wrap"
    Result: fail before empty line origin correction. Both Down cases landed before W rather than between W and i. Collapsed DOM range returned zero rectangles.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines keep the centered final"
    Result: fail before using terminal BR geometry. Up from the last blank line missed the centered inline origin.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-line-margin.test.tsx writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=2 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines|vertical travel preserves|table arrows retain|wrapped cell|Shift arrows preserve|Writer screen travel retains|Shift page selection from body|empty line after a trailing break|moves down from End at a soft wrap|vertical travel keeps"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Result: pass
    Evidence: Compared pinned swcrsr.cxx UpDown, trvlfrm.cxx lcl_UpDown, frmcrsr.cxx UnitUp and UnitDown and itrcrsr.cxx IsBreakPortion. Verified forced breaks and final empty lines, centered caret projection both visible and manually scrolled away, soft wrapping, Shift, screen travel and cell boundaries.
    Scope: Shared Writer inline caret and line projection with connected keyboard tests. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer vertical arrow travel through uneven table content

Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.

## Scope

- In scope: Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.
- Out of scope: unrelated refactors not required for "Audit Writer vertical arrow travel through uneven table content".

## Plan

Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys.

## Verify Steps

Compare pinned SwCursor UpDown and layout travel. Run targeted Writer cursor tests and Chrome table navigation tests for multiline content and boundaries, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:46:28.085Z — VERIFY — ok

By: CODER

Note: Passed 17 targeted Writer tests, 20 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:46:27.439Z, excerpt_hash=sha256:c82fc8395cec44badca87132fd8bb92aa29c77470db889c01433f10c7ecf8d0d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292038-DG4TP3/blueprint/resolved-snapshot.json
- old_digest: 666de80baaee648f9640f57d1e6a67e43cb2debf8bdc4abb67c910ed278a7ad3
- current_digest: 666de80baaee648f9640f57d1e6a67e43cb2debf8bdc4abb67c910ed278a7ad3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292038-DG4TP3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292038-DG4TP3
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines centered"
Result: fail before implementation. Up stayed on the blank line when the centered cell was offscreen.
Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines centered|Writer screen travel retains|Shift page selection from body|empty line after a trailing break|moves down from End at a soft wrap"
Result: fail before empty line origin correction. Both Down cases landed before W rather than between W and i. Collapsed DOM range returned zero rectangles.
Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines keep the centered final"
Result: fail before using terminal BR geometry. Up from the last blank line missed the centered inline origin.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-line-margin.test.tsx writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.DG4TP3.config.ts --workers=2 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer forced lines|vertical travel preserves|table arrows retain|wrapped cell|Shift arrows preserve|Writer screen travel retains|Shift page selection from body|empty line after a trailing break|moves down from End at a soft wrap|vertical travel keeps"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Result: pass
Evidence: Compared pinned swcrsr.cxx UpDown, trvlfrm.cxx lcl_UpDown, frmcrsr.cxx UnitUp and UnitDown and itrcrsr.cxx IsBreakPortion. Verified forced breaks and final empty lines, centered caret projection both visible and manually scrolled away, soft wrapping, Shift, screen travel and cell boundaries.
Scope: Shared Writer inline caret and line projection with connected keyboard tests. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

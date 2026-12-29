---
id: "202612292047-943YS9"
title: "Align Writer caret travel at formatted line boundaries"
result_summary: "Resolve Writer line starts across formatted text runs"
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
  updated_at: "2026-12-29T20:48:00.373Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:51:35.714Z"
  updated_by: "CODER"
  note: "Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:51:36.225Z"
  updated_by: "EVALUATOR"
  note: "Resolve Writer line starts across formatted text runs"
  evaluated_sha: "ebf4699cc1218a8cc997f029eb84fd03cc627295"
  blueprint_digest: "278dcf832c2b8dcaf09a1b1e9bbc8f2d07214dc028eed7eec204e985d01c5639"
  evidence_refs:
    - ".agentplane/tasks/202612292047-943YS9/README.md"
    - ".agentplane/tasks/202612292047-943YS9/quality/20261229-205136225-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292047-943YS9/quality/20261229-205136225-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292047-943YS9/quality/20261229-205136225-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292047-943YS9/blueprint/resolved-snapshot.json"
    - "ebf4699cc1218a8cc997f029eb84fd03cc627295"
  findings:
    - "Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "ebf4699cc1218a8cc997f029eb84fd03cc627295"
  message: "🐛 943YS9 code: Resolve Writer line starts across formatted text runs"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope."
  -
    author: "CODER"
    body: "Verified: Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:48:00.732Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope."
  -
    type: "verify"
    at: "2026-12-29T20:51:35.714Z"
    author: "CODER"
    state: "ok"
    note: "Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:52:40.556Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:52:40.557Z"
doc_updated_by: "CODER"
description: "Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches."
sections:
  Summary: |-
    Align Writer caret travel at formatted line boundaries

    Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.
  Scope: |-
    - In scope: Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.
    - Out of scope: unrelated refactors not required for "Align Writer caret travel at formatted line boundaries".
  Plan: "Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope."
  Verify Steps: "Compare pinned CharCursorToLine and SwCursor UpDown. Run Writer geometry and margin tests plus Chrome formatted line and table arrow scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:51:35.714Z — VERIFY — ok

    By: CODER

    Note: Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:51:35.066Z, excerpt_hash=sha256:8d216f06f12eac2b143cfea14020803a91d7d4bac08e41e77a4cd5da17782497

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292047-943YS9/blueprint/resolved-snapshot.json
    - old_digest: 278dcf832c2b8dcaf09a1b1e9bbc8f2d07214dc028eed7eec204e985d01c5639
    - current_digest: 278dcf832c2b8dcaf09a1b1e9bbc8f2d07214dc028eed7eec204e985d01c5639
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292047-943YS9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292047-943YS9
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.943YS9.config.ts --workers=2 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer formatted boundary"
    Result: fail before implementation. Four failures at boundaries after Control+B. Up stayed at the wrap or missed the centered origin of an empty line, both visible and scrolled away.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-line-margin.test.tsx writer-geometry.test.ts writer-selection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.943YS9.config.ts --workers=2 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer formatted boundary|Writer forced lines|steps across a .*cell wrap|vertical travel preserves|table arrows retain|wrapped cell|Shift arrows preserve|Writer screen travel retains|Shift page selection from body|empty line after a trailing break|moves down from End at a soft wrap|vertical travel keeps"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
    Result: pass
    Evidence: Compared pinned itrtxt.cxx CharCursorToLine and swcrsr.cxx UpDown. Verified automatic wraps and consecutive and single manual breaks across different character runs, Shift selection reversal and typing after scrolling, cell boundaries and page travel.
    Scope: Writer line projection and opt-in text portion resolution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer caret travel at formatted line boundaries

Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.

## Scope

- In scope: Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.
- Out of scope: unrelated refactors not required for "Align Writer caret travel at formatted line boundaries".

## Plan

Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope.

## Verify Steps

Compare pinned CharCursorToLine and SwCursor UpDown. Run Writer geometry and margin tests plus Chrome formatted line and table arrow scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:51:35.714Z — VERIFY — ok

By: CODER

Note: Passed 28 targeted Writer tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:51:35.066Z, excerpt_hash=sha256:8d216f06f12eac2b143cfea14020803a91d7d4bac08e41e77a4cd5da17782497

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292047-943YS9/blueprint/resolved-snapshot.json
- old_digest: 278dcf832c2b8dcaf09a1b1e9bbc8f2d07214dc028eed7eec204e985d01c5639
- current_digest: 278dcf832c2b8dcaf09a1b1e9bbc8f2d07214dc028eed7eec204e985d01c5639
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292047-943YS9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292047-943YS9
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.943YS9.config.ts --workers=2 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer formatted boundary"
Result: fail before implementation. Four failures at boundaries after Control+B. Up stayed at the wrap or missed the centered origin of an empty line, both visible and scrolled away.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-line-margin.test.tsx writer-geometry.test.ts writer-selection.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.943YS9.config.ts --workers=2 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=50000 -g "Writer formatted boundary|Writer forced lines|steps across a .*cell wrap|vertical travel preserves|table arrows retain|wrapped cell|Shift arrows preserve|Writer screen travel retains|Shift page selection from body|empty line after a trailing break|moves down from End at a soft wrap|vertical travel keeps"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-navigation.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-selection.test.ts apps/office/src/sw/browser/editor/writer-selection.ts
Result: pass
Evidence: Compared pinned itrtxt.cxx CharCursorToLine and swcrsr.cxx UpDown. Verified automatic wraps and consecutive and single manual breaks across different character runs, Shift selection reversal and typing after scrolling, cell boundaries and page travel.
Scope: Writer line projection and opt-in text portion resolution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

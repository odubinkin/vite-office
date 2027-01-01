---
id: "202701011254-6K1C94"
title: "Audit Writer table arrow navigation and selection"
result_summary: "keep Writer horizontal travel inside text at outer table boundaries"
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
  updated_at: "2027-01-01T12:56:54.661Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:00:10.078Z"
  updated_by: "CODER"
  note: "Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:00:10.609Z"
  updated_by: "EVALUATOR"
  note: "keep Writer horizontal travel inside text at outer table boundaries"
  evaluated_sha: "8bbc6f47ab2a0d6c1b9353310e4d32de200d3bcb"
  blueprint_digest: "ccdfce59a3080e49a84f6e3426beb911d76ecac94212255808197d65945f29f9"
  evidence_refs:
    - ".agentplane/tasks/202701011254-6K1C94/README.md"
    - ".agentplane/tasks/202701011254-6K1C94/quality/20270101-130010609-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011254-6K1C94/quality/20270101-130010609-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011254-6K1C94/quality/20270101-130010609-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011254-6K1C94/blueprint/resolved-snapshot.json"
    - "8bbc6f47ab2a0d6c1b9353310e4d32de200d3bcb"
  findings:
    - "Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build."
commit:
  hash: "8bbc6f47ab2a0d6c1b9353310e4d32de200d3bcb"
  message: "🐛 6K1C94 code: keep Writer horizontal travel inside text at outer table boundaries"
comments:
  -
    author: "CODER"
    body: "Start: Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior."
  -
    author: "CODER"
    body: "Verified: Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build."
events:
  -
    type: "status"
    at: "2027-01-01T12:56:55.020Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior."
  -
    type: "verify"
    at: "2027-01-01T13:00:10.078Z"
    author: "CODER"
    state: "ok"
    note: "Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build."
  -
    type: "status"
    at: "2027-01-01T13:01:03.179Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build."
doc_version: 3
doc_updated_at: "2027-01-01T13:01:03.179Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table cursor movement and selection against pinned native code, correct verified mismatches and add targeted tests."
sections:
  Summary: |-
    Audit Writer table arrow navigation and selection

    Compare connected Writer table cursor movement and selection against pinned native code, correct verified mismatches and add targeted tests.
  Scope: "Writer existing horizontal and vertical arrow handling at table and paragraph boundaries including text and box selection. No new commands or dialogs."
  Plan: "Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior."
  Verify Steps: "Compare pinned SwEditWin and SwCursor behavior. Exercise real Writer documents with focused Chrome tests and geometry Vitest tests. Check TypeScript, lint, formatting, diff and Office build for fixes."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:00:10.078Z — VERIFY — ok

    By: CODER

    Note: Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:00:09.391Z, excerpt_hash=sha256:dd470b020f12d94c57dc197ab7b144d261c79a1ab016ae545a23cfe422a3412a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011254-6K1C94/blueprint/resolved-snapshot.json
    - old_digest: ccdfce59a3080e49a84f6e3426beb911d76ecac94212255808197d65945f29f9
    - current_digest: ccdfce59a3080e49a84f6e3426beb911d76ecac94212255808197d65945f29f9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011254-6K1C94

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011254-6K1C94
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
    Scope: Compared pinned SwEditWin::KeyInput, SwCursorShell::LeftRight and SwCursor::LeftRight with Writer DOM geometry. Native desktop was not run.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.6K1C94.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6K1C94.config.ts --project writer --workers=1 --timeout=30000 writer-table-travel.spec.ts -g "outer cell boundary"
    Result: fail before fix. Evidence: left at first cell left all paragraph frames. Probe on a last table found a genuine empty trailing paragraph in imported ODT, so the second case was corrected to verify legitimate travel to and from an empty paragraph. Unit coverage checks both absolute boundaries without an adjacent text frame.
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-label-affinity.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6K1C94.config.ts --project writer --workers=1 --timeout=30000 writer-table-travel.spec.ts -g "outer cell boundary|final cell into|vertical travel keeps the column|physical arrows follow|moves in logical order|Shift arrows extend|word travel crosses leading|Navigator Shift activation|headline arrows retain"
    Result: pass. Evidence: 26 unit and 13 Chrome cases including typing, Shift, bidi, rotated cells, adjacent tables and repeated headings. Scoped diagnostics, lint and formatting passed. Vite built with chunk size warning. Temporary config removed.
id_source: "generated"
---
## Summary

Audit Writer table arrow navigation and selection

Compare connected Writer table cursor movement and selection against pinned native code, correct verified mismatches and add targeted tests.

## Scope

Writer existing horizontal and vertical arrow handling at table and paragraph boundaries including text and box selection. No new commands or dialogs.

## Plan

Probe Writer table boundary travel, selection and follow-up typing. Correct demonstrated divergence and verify surrounding keyboard behavior.

## Verify Steps

Compare pinned SwEditWin and SwCursor behavior. Exercise real Writer documents with focused Chrome tests and geometry Vitest tests. Check TypeScript, lint, formatting, diff and Office build for fixes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:00:10.078Z — VERIFY — ok

By: CODER

Note: Passed 26 targeted Writer unit tests and 13 Chrome cases, scoped TypeScript, ESLint, Prettier, diff and Vite build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:00:09.391Z, excerpt_hash=sha256:dd470b020f12d94c57dc197ab7b144d261c79a1ab016ae545a23cfe422a3412a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011254-6K1C94/blueprint/resolved-snapshot.json
- old_digest: ccdfce59a3080e49a84f6e3426beb911d76ecac94212255808197d65945f29f9
- current_digest: ccdfce59a3080e49a84f6e3426beb911d76ecac94212255808197d65945f29f9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011254-6K1C94

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011254-6K1C94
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

Scope: Compared pinned SwEditWin::KeyInput, SwCursorShell::LeftRight and SwCursor::LeftRight with Writer DOM geometry. Native desktop was not run.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.6K1C94.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.6K1C94.config.ts --project writer --workers=1 --timeout=30000 writer-table-travel.spec.ts -g "outer cell boundary"
Result: fail before fix. Evidence: left at first cell left all paragraph frames. Probe on a last table found a genuine empty trailing paragraph in imported ODT, so the second case was corrected to verify legitimate travel to and from an empty paragraph. Unit coverage checks both absolute boundaries without an adjacent text frame.
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-travel.spec.ts
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-label-affinity.test.tsx --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.6K1C94.config.ts --project writer --workers=1 --timeout=30000 writer-table-travel.spec.ts -g "outer cell boundary|final cell into|vertical travel keeps the column|physical arrows follow|moves in logical order|Shift arrows extend|word travel crosses leading|Navigator Shift activation|headline arrows retain"
Result: pass. Evidence: 26 unit and 13 Chrome cases including typing, Shift, bidi, rotated cells, adjacent tables and repeated headings. Scoped diagnostics, lint and formatting passed. Vite built with chunk size warning. Temporary config removed.

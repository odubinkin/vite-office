---
id: "202701010927-F93T55"
title: "Include fixed nested heading cells in Writer content measurement"
result_summary: "Measure fixed nested Writer heading content for keyboard resizing"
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
  updated_at: "2027-01-01T09:27:30.817Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:28:52.707Z"
  updated_by: "CODER"
  note: "Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:28:53.234Z"
  updated_by: "EVALUATOR"
  note: "Measure fixed nested Writer heading content for keyboard resizing"
  evaluated_sha: "50a0ebba6603a6fb5f7b6b156b69b6b5b3c419ec"
  blueprint_digest: "c55101d41d93c62e9ca6de52de96e981974455b377ba98e203abb4bf2a99e9a5"
  evidence_refs:
    - ".agentplane/tasks/202701010927-F93T55/README.md"
    - ".agentplane/tasks/202701010927-F93T55/quality/20270101-092853234-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010927-F93T55/quality/20270101-092853234-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010927-F93T55/quality/20270101-092853234-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010927-F93T55/blueprint/resolved-snapshot.json"
    - "50a0ebba6603a6fb5f7b6b156b69b6b5b3c419ec"
  findings:
    - "Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "50a0ebba6603a6fb5f7b6b156b69b6b5b3c419ec"
  message: "🐛 F93T55 code: Measure fixed nested Writer heading content for keyboard resizing"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement."
  -
    author: "CODER"
    body: "Verified: Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:27:31.179Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement."
  -
    type: "verify"
    at: "2027-01-01T09:28:52.707Z"
    author: "CODER"
    state: "ok"
    note: "Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:29:45.592Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:29:45.593Z"
doc_updated_by: "CODER"
description: "Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked."
sections:
  Summary: |-
    Include fixed nested heading cells in Writer content measurement

    Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.
  Scope: |-
    - In scope: Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.
    - Out of scope: unrelated refactors not required for "Include fixed nested heading cells in Writer content measurement".
  Plan: "Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement."
  Verify Steps: "Check Alt+Up rejection for a fixed nested heading and undo in Chrome, focused row measurement and keyboard tests, build, scoped TypeScript, lint and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:28:52.707Z — VERIFY — ok

    By: CODER

    Note: Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:28:52.040Z, excerpt_hash=sha256:fad16a0517b7ef56d572f6ada4b22d784908ee426ac8abdace4267a6702ef3f4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010927-F93T55/blueprint/resolved-snapshot.json
    - old_digest: c55101d41d93c62e9ca6de52de96e981974455b377ba98e203abb4bf2a99e9a5
    - current_digest: c55101d41d93c62e9ca6de52de96e981974455b377ba98e203abb4bf2a99e9a5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010927-F93T55

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010927-F93T55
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
    Compared pinned sw/source/core/layout/frmtool.cxx lcl_CalcCellRstHeight and doc/tblrwcl.cxx lcl_SetSelLineHeight without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.F93T55.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F93T55.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "fixed nested heading"
    Result: fail before fix. Evidence: undo after Alt+Up did not undo the inserted X in the two-paragraph fixed heading.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-row-measurement.test.tsx writer-line-measurement.test.ts native-table-pointer.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F93T55.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "fixed nested heading|keyboard resizing|enclosing row|paginates outer rows"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass. Evidence: 39 tests, 5 Chrome cases including preserved 40px fixed height and undo of prior text entry. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Include fixed nested heading cells in Writer content measurement

Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.

## Scope

- In scope: Check that Alt+Up respects natural multi-paragraph content for fixed nested table headings and preserves undo history when blocked.
- Out of scope: unrelated refactors not required for "Include fixed nested heading cells in Writer content measurement".

## Plan

Reproduce fixed nested heading shrink through content and match native row sizing for header and ordinary cells without affecting parent measurement.

## Verify Steps

Check Alt+Up rejection for a fixed nested heading and undo in Chrome, focused row measurement and keyboard tests, build, scoped TypeScript, lint and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:28:52.707Z — VERIFY — ok

By: CODER

Note: Passed 39 focused Writer tests and 5 Chrome nested table scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:28:52.040Z, excerpt_hash=sha256:fad16a0517b7ef56d572f6ada4b22d784908ee426ac8abdace4267a6702ef3f4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010927-F93T55/blueprint/resolved-snapshot.json
- old_digest: c55101d41d93c62e9ca6de52de96e981974455b377ba98e203abb4bf2a99e9a5
- current_digest: c55101d41d93c62e9ca6de52de96e981974455b377ba98e203abb4bf2a99e9a5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010927-F93T55

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010927-F93T55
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

Compared pinned sw/source/core/layout/frmtool.cxx lcl_CalcCellRstHeight and doc/tblrwcl.cxx lcl_SetSelLineHeight without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.F93T55.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.F93T55.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "fixed nested heading"
Result: fail before fix. Evidence: undo after Alt+Up did not undo the inserted X in the two-paragraph fixed heading.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-row-measurement.test.tsx writer-line-measurement.test.ts native-table-pointer.test.ts newfrm.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.F93T55.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "fixed nested heading|keyboard resizing|enclosing row|paginates outer rows"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-line-measurement.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass. Evidence: 39 tests, 5 Chrome cases including preserved 40px fixed height and undo of prior text entry. Temporary Chrome config removed.

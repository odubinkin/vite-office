---
id: "202701010906-A7FAXA"
title: "Align Writer paragraph travel into a trailing merged table cell"
result_summary: "Resolve covered Writer paragraph destinations from body text"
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
  updated_at: "2027-01-01T09:06:26.931Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:08:19.752Z"
  updated_by: "CODER"
  note: "Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:08:20.290Z"
  updated_by: "EVALUATOR"
  note: "Resolve covered Writer paragraph destinations from body text"
  evaluated_sha: "737c43587a79d5fe296b620577246ec419991bb7"
  blueprint_digest: "cc034ff0177a16c651aaa5dd01df45b790aa607bde97ee2f8b198dcb6bb733a0"
  evidence_refs:
    - ".agentplane/tasks/202701010906-A7FAXA/README.md"
    - ".agentplane/tasks/202701010906-A7FAXA/quality/20270101-090820290-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010906-A7FAXA/quality/20270101-090820290-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010906-A7FAXA/quality/20270101-090820290-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010906-A7FAXA/blueprint/resolved-snapshot.json"
    - "737c43587a79d5fe296b620577246ec419991bb7"
  findings:
    - "Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "737c43587a79d5fe296b620577246ec419991bb7"
  message: "🐛 A7FAXA code: Resolve covered Writer paragraph destinations from body text"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases."
  -
    author: "CODER"
    body: "Verified: Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:06:27.308Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases."
  -
    type: "verify"
    at: "2027-01-01T09:08:19.752Z"
    author: "CODER"
    state: "ok"
    note: "Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:09:12.728Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:09:12.728Z"
doc_updated_by: "CODER"
description: "Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination."
sections:
  Summary: |-
    Align Writer paragraph travel into a trailing merged table cell

    Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.
  Scope: |-
    - In scope: Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.
    - Out of scope: unrelated refactors not required for "Align Writer paragraph travel into a trailing merged table cell".
  Plan: "Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases."
  Verify Steps: "Run focused Writer cursor tests and Chrome table travel cases, build and check changed files with TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:08:19.752Z — VERIFY — ok

    By: CODER

    Note: Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:08:19.076Z, excerpt_hash=sha256:b1029f98ddd128152b956212d82c547dcbb027780caad65f703d65b9e25fdda1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010906-A7FAXA/blueprint/resolved-snapshot.json
    - old_digest: cc034ff0177a16c651aaa5dd01df45b790aa607bde97ee2f8b198dcb6bb733a0
    - current_digest: cc034ff0177a16c651aaa5dd01df45b790aa607bde97ee2f8b198dcb6bb733a0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010906-A7FAXA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010906-A7FAXA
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
    Compared pinned sw/source/core/crsr/swcrsr.cxx MovePara and IsInProtectTable without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.A7FAXA.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.A7FAXA.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "trailing merge"
    Result: fail before fix. Evidence: received Second instead of First.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-traversal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.A7FAXA.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "paragraph arrows|adjacent Writer tables|Shift travel from body|Shift travel stays|last covered box"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/e2e/writer-table-travel.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass. Evidence: 46 unit tests, 8 browser scenarios including return to Outside and unchanged adjacent table selection. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Align Writer paragraph travel into a trailing merged table cell

Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.

## Scope

- In scope: Check backward paragraph movement from body text through a covered final box against SwCursor and correct the caret destination.
- Out of scope: unrelated refactors not required for "Align Writer paragraph travel into a trailing merged table cell".

## Plan

Reproduce backward travel from body text, compare native cursor rules, align covered box traversal and verify focused cases.

## Verify Steps

Run focused Writer cursor tests and Chrome table travel cases, build and check changed files with TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:08:19.752Z — VERIFY — ok

By: CODER

Note: Passed 46 targeted Writer tests and 8 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:08:19.076Z, excerpt_hash=sha256:b1029f98ddd128152b956212d82c547dcbb027780caad65f703d65b9e25fdda1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010906-A7FAXA/blueprint/resolved-snapshot.json
- old_digest: cc034ff0177a16c651aaa5dd01df45b790aa607bde97ee2f8b198dcb6bb733a0
- current_digest: cc034ff0177a16c651aaa5dd01df45b790aa607bde97ee2f8b198dcb6bb733a0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010906-A7FAXA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010906-A7FAXA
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

Compared pinned sw/source/core/crsr/swcrsr.cxx MovePara and IsInProtectTable without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.A7FAXA.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.A7FAXA.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "trailing merge"
Result: fail before fix. Evidence: received Second instead of First.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-traversal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.A7FAXA.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "paragraph arrows|adjacent Writer tables|Shift travel from body|Shift travel stays|last covered box"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/e2e/writer-table-travel.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/e2e/writer-table-travel.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass. Evidence: 46 unit tests, 8 browser scenarios including return to Outside and unchanged adjacent table selection. Temporary Chrome config removed.

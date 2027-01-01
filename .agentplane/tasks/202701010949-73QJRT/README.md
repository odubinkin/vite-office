---
id: "202701010949-73QJRT"
title: "Invalidate Writer page cursor history on viewport resize"
result_summary: "Discard stale Writer page cursor positions after canvas resize"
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
  updated_at: "2027-01-01T09:49:10.738Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:52:40.382Z"
  updated_by: "CODER"
  note: "Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:52:40.908Z"
  updated_by: "EVALUATOR"
  note: "Discard stale Writer page cursor positions after canvas resize"
  evaluated_sha: "6c5ceaf25e353aa11e89923edbd33e84a9d5cc4b"
  blueprint_digest: "3c5b61db5a2c255c381458f85d3572f7c2ff7e7c250f09ee9873c42bc1b78e09"
  evidence_refs:
    - ".agentplane/tasks/202701010949-73QJRT/README.md"
    - ".agentplane/tasks/202701010949-73QJRT/quality/20270101-095240908-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010949-73QJRT/quality/20270101-095240908-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010949-73QJRT/quality/20270101-095240908-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010949-73QJRT/blueprint/resolved-snapshot.json"
    - "6c5ceaf25e353aa11e89923edbd33e84a9d5cc4b"
  findings:
    - "Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6c5ceaf25e353aa11e89923edbd33e84a9d5cc4b"
  message: "🐛 73QJRT code: Discard stale Writer page cursor positions after canvas resize"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks."
  -
    author: "CODER"
    body: "Verified: Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:49:11.095Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks."
  -
    type: "verify"
    at: "2027-01-01T09:52:40.382Z"
    author: "CODER"
    state: "ok"
    note: "Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:53:32.337Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:53:32.338Z"
doc_updated_by: "CODER"
description: "Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes."
sections:
  Summary: |-
    Invalidate Writer page cursor history on viewport resize

    Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.
  Scope: |-
    - In scope: Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.
    - Out of scope: unrelated refactors not required for "Invalidate Writer page cursor history on viewport resize".
  Plan: "Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks."
  Verify Steps: "Run focused Writer screen travel browser tests before and after correction, related Writer unit tests, build, scoped types, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:52:40.382Z — VERIFY — ok

    By: CODER

    Note: Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:52:39.698Z, excerpt_hash=sha256:0e659d90c50d4f8307624dead8f198e85fdd9763edf15f1e75841f7ab306e4db

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010949-73QJRT/blueprint/resolved-snapshot.json
    - old_digest: 3c5b61db5a2c255c381458f85d3572f7c2ff7e7c250f09ee9873c42bc1b78e09
    - current_digest: 3c5b61db5a2c255c381458f85d3572f7c2ff7e7c250f09ee9873c42bc1b78e09
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010949-73QJRT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010949-73QJRT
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
    Compared pinned sw/source/uibase/uiview/viewport.cxx SwView::OuterResizePixel and GetPageScrollUpOffset without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.73QJRT.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.73QJRT.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel follows"
    Result: fail before fix. Evidence: after growing the window from 560 to 820 the cursor returned to 449.140625 instead of moving above 432.140625.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.73QJRT.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel|physical page shortcut|visible line in place|document shortcuts reveal"
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.73QJRT.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel follows" --repeat-each=2
    Result: pass. Evidence: 5 Chrome scenarios and both repeats with predicted new position, 24 Writer unit tests and scoped static checks passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Invalidate Writer page cursor history on viewport resize

Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.

## Scope

- In scope: Compare SwView resize handling and prevent stale PageUp or PageDown restoration across Writer canvas size changes.
- Out of scope: unrelated refactors not required for "Invalidate Writer page cursor history on viewport resize".

## Plan

Reproduce stale page reversal after resize, compare SwView reset behavior, align Writer cursor history and verify focused checks.

## Verify Steps

Run focused Writer screen travel browser tests before and after correction, related Writer unit tests, build, scoped types, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:52:40.382Z — VERIFY — ok

By: CODER

Note: Passed 24 focused Writer tests, 5 Chrome scenarios and 2 repeated resize checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:52:39.698Z, excerpt_hash=sha256:0e659d90c50d4f8307624dead8f198e85fdd9763edf15f1e75841f7ab306e4db

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010949-73QJRT/blueprint/resolved-snapshot.json
- old_digest: 3c5b61db5a2c255c381458f85d3572f7c2ff7e7c250f09ee9873c42bc1b78e09
- current_digest: 3c5b61db5a2c255c381458f85d3572f7c2ff7e7c250f09ee9873c42bc1b78e09
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010949-73QJRT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010949-73QJRT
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

Compared pinned sw/source/uibase/uiview/viewport.cxx SwView::OuterResizePixel and GetPageScrollUpOffset without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.73QJRT.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.73QJRT.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel follows"
Result: fail before fix. Evidence: after growing the window from 560 to 820 the cursor returned to 449.140625 instead of moving above 432.140625.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.73QJRT.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel|physical page shortcut|visible line in place|document shortcuts reveal"
Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.73QJRT.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "screen travel follows" --repeat-each=2
Result: pass. Evidence: 5 Chrome scenarios and both repeats with predicted new position, 24 Writer unit tests and scoped static checks passed. Temporary Chrome config removed.

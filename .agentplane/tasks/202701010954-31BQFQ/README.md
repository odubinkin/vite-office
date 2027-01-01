---
id: "202701010954-31BQFQ"
title: "Respect the Writer document height for PageDown"
result_summary: "Respect Writer page bounds and retain table return points across contextual toolbar changes"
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
  updated_at: "2027-01-01T09:54:16.561Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:00:06.662Z"
  updated_by: "CODER"
  note: "Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:00:07.193Z"
  updated_by: "EVALUATOR"
  note: "Respect Writer page bounds and retain table return points across contextual toolbar changes"
  evaluated_sha: "6a150372cf0c1968c544756b89e0370bda2e0334"
  blueprint_digest: "d6988088111d65d38a3fd25272bf9a1dafd286c7cefc8122897adf26da5aba33"
  evidence_refs:
    - ".agentplane/tasks/202701010954-31BQFQ/README.md"
    - ".agentplane/tasks/202701010954-31BQFQ/quality/20270101-100007193-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010954-31BQFQ/quality/20270101-100007193-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010954-31BQFQ/quality/20270101-100007193-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010954-31BQFQ/blueprint/resolved-snapshot.json"
    - "6a150372cf0c1968c544756b89e0370bda2e0334"
  findings:
    - "Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6a150372cf0c1968c544756b89e0370bda2e0334"
  message: "🐛 31BQFQ code: Respect Writer page bounds and retain table return points across contextual toolbar changes"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios."
  -
    author: "CODER"
    body: "Verified: Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:54:16.924Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios."
  -
    type: "verify"
    at: "2027-01-01T10:00:06.662Z"
    author: "CODER"
    state: "ok"
    note: "Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:00:59.029Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:00:59.030Z"
doc_updated_by: "CODER"
description: "Check screen travel and selection when the entire document is visible and match SwView page movement limits."
sections:
  Summary: |-
    Respect the Writer document height for PageDown

    Check screen travel and selection when the entire document is visible and match SwView page movement limits.
  Scope: |-
    - In scope: Check screen travel and selection when the entire document is visible and match SwView page movement limits.
    - Out of scope: unrelated refactors not required for "Respect the Writer document height for PageDown".
  Plan: "Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios."
  Verify Steps: "Run focused Writer page travel tests including a fully visible document and table selection, scoped TypeScript, lint, format, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:00:06.662Z — VERIFY — ok

    By: CODER

    Note: Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:00:05.990Z, excerpt_hash=sha256:8dd94879a351d74427e66928edb2e5dd60d0789df8343a53ff82da7e9ac55e3c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010954-31BQFQ/blueprint/resolved-snapshot.json
    - old_digest: d6988088111d65d38a3fd25272bf9a1dafd286c7cefc8122897adf26da5aba33
    - current_digest: d6988088111d65d38a3fd25272bf9a1dafd286c7cefc8122897adf26da5aba33
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010954-31BQFQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010954-31BQFQ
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
    Compared pinned sw/source/uibase/uiview/viewport.cxx SwView::GetPageScrollDownOffset with Writer geometry. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.31BQFQ.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "entire document fits"
    Result: fail before fix. Shift+PageDown extended a one-character selection across 45 lines although the complete document fit.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "saved return position|restores a vertical-rl"
    Observation: entering a table changed canvas height from 359 to 322 at constant window height 550. Distinguish the contextual toolbar from an outer height resize when reversing a page step. One initial vertical cell insertion failure did not reproduce in isolation or subsequent checks. Diagnostic logging removed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "screen travel|Shift page selection|physical page shortcut"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "restores a vertical-rl" --repeat-each=4
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Evidence: 16 Chrome scenarios including table entry and reversal and window resize, four extra vertical cell runs, 24 Writer unit tests and scoped static checks. Temporary config removed.
id_source: "generated"
---
## Summary

Respect the Writer document height for PageDown

Check screen travel and selection when the entire document is visible and match SwView page movement limits.

## Scope

- In scope: Check screen travel and selection when the entire document is visible and match SwView page movement limits.
- Out of scope: unrelated refactors not required for "Respect the Writer document height for PageDown".

## Plan

Reproduce an unwanted PageDown movement when all content fits, compare SwView limits, correct Writer screen travel and verify focused scenarios.

## Verify Steps

Run focused Writer page travel tests including a fully visible document and table selection, scoped TypeScript, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:00:06.662Z — VERIFY — ok

By: CODER

Note: Passed 16 focused Chrome scenarios plus 4 repeated vertical cell cases, 24 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:00:05.990Z, excerpt_hash=sha256:8dd94879a351d74427e66928edb2e5dd60d0789df8343a53ff82da7e9ac55e3c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010954-31BQFQ/blueprint/resolved-snapshot.json
- old_digest: d6988088111d65d38a3fd25272bf9a1dafd286c7cefc8122897adf26da5aba33
- current_digest: d6988088111d65d38a3fd25272bf9a1dafd286c7cefc8122897adf26da5aba33
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010954-31BQFQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010954-31BQFQ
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

Compared pinned sw/source/uibase/uiview/viewport.cxx SwView::GetPageScrollDownOffset with Writer geometry. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.31BQFQ.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "entire document fits"
Result: fail before fix. Shift+PageDown extended a one-character selection across 45 lines although the complete document fit.
Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "saved return position|restores a vertical-rl"
Observation: entering a table changed canvas height from 359 to 322 at constant window height 550. Distinguish the contextual toolbar from an outer height resize when reversing a page step. One initial vertical cell insertion failure did not reproduce in isolation or subsequent checks. Diagnostic logging removed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "screen travel|Shift page selection|physical page shortcut"
Command: node_modules/.bin/playwright test --config apps/office/playwright.31BQFQ.config.ts --project writer --workers=1 --timeout=90000 writer-table-travel.spec.ts -g "restores a vertical-rl" --repeat-each=4
Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/writer-screen-travel.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Evidence: 16 Chrome scenarios including table entry and reversal and window resize, four extra vertical cell runs, 24 Writer unit tests and scoped static checks. Temporary config removed.

---
id: "202701011044-6QVXF3"
title: "Keep Calc on the current sheet when a hidden sheet name is entered"
result_summary: "Reject hidden Calc sheet names before tab fallback clears the selection"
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
  updated_at: "2027-01-01T10:44:48.156Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:46:31.395Z"
  updated_by: "CODER"
  note: "Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:46:31.930Z"
  updated_by: "EVALUATOR"
  note: "Reject hidden Calc sheet names before tab fallback clears the selection"
  evaluated_sha: "73feea775de4d0540e11eb8f0501165981a1da55"
  blueprint_digest: "9a98f0b988bf0e790c35f6ad62758af2d3774d8d7221e8df96633279156aa1cb"
  evidence_refs:
    - ".agentplane/tasks/202701011044-6QVXF3/README.md"
    - ".agentplane/tasks/202701011044-6QVXF3/quality/20270101-104631930-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011044-6QVXF3/quality/20270101-104631930-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011044-6QVXF3/quality/20270101-104631930-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011044-6QVXF3/blueprint/resolved-snapshot.json"
    - "73feea775de4d0540e11eb8f0501165981a1da55"
  findings:
    - "Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "73feea775de4d0540e11eb8f0501165981a1da55"
  message: "🐛 6QVXF3 code: Reject hidden Calc sheet names before tab fallback clears the selection"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit."
  -
    author: "CODER"
    body: "Verified: Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:44:48.518Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit."
  -
    type: "verify"
    at: "2027-01-01T10:46:31.395Z"
    author: "CODER"
    state: "ok"
    note: "Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:47:23.432Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:47:23.432Z"
doc_updated_by: "CODER"
description: "Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps."
sections:
  Summary: |-
    Keep Calc on the current sheet when a hidden sheet name is entered

    Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.
  Scope: |-
    - In scope: Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.
    - Out of scope: unrelated refactors not required for "Keep Calc on the current sheet when a hidden sheet name is entered".
  Plan: "Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit."
  Verify Steps: "Run focused Name Box Chrome scenarios, Calc controller and tab navigation tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:46:31.395Z — VERIFY — ok

    By: CODER

    Note: Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:46:30.722Z, excerpt_hash=sha256:732e44b7b5980e8a2e377c86c9ede3eae9121219beb8519162e49d0d4f825def

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011044-6QVXF3/blueprint/resolved-snapshot.json
    - old_digest: 9a98f0b988bf0e790c35f6ad62758af2d3774d8d7221e8df96633279156aa1cb
    - current_digest: 9a98f0b988bf0e790c35f6ad62758af2d3774d8d7221e8df96633279156aa1cb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011044-6QVXF3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011044-6QVXF3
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
    Compared pinned sc/source/ui/view/tabvwsh3.cxx SID_CURRENTCELL and sc/inc/globstr.hrc STR_ERR_HIDDEN_SHEET without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.6QVXF3.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6QVXF3.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts -g "hidden sheet"
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts -t "Name Box" --maxWorkers=1
    Result: fail before fix. Evidence: Chrome did not show the hidden sheet warning. Controller moved from C3 on Sheet1 to A1 on Sheet3 on a Sheet2 request.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts tabview3.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.6QVXF3.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts calc/sheet-tabs.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
    Result: pass. Evidence: 20 targeted tests and 13 Chrome scenarios including hide via Sheet menu, modal dismissal, preserved Sheet1 C3:D5 selection and Tab to D3. Scope: direct sheet names in existing address dispatch. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Keep Calc on the current sheet when a hidden sheet name is entered

Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.

## Scope

- In scope: Match SID_CURRENTCELL hidden sheet diagnostics and preserve the active tab, range and navigation on direct sheet-name jumps.
- Out of scope: unrelated refactors not required for "Keep Calc on the current sheet when a hidden sheet name is entered".

## Plan

Reproduce hidden sheet fallback via Name Box, compare native SID_CURRENTCELL, reject hidden sheet names before selecting a tab, verify error, selection and visible sheet travel and commit.

## Verify Steps

Run focused Name Box Chrome scenarios, Calc controller and tab navigation tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:46:31.395Z — VERIFY — ok

By: CODER

Note: Passed 20 targeted Calc tests and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:46:30.722Z, excerpt_hash=sha256:732e44b7b5980e8a2e377c86c9ede3eae9121219beb8519162e49d0d4f825def

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011044-6QVXF3/blueprint/resolved-snapshot.json
- old_digest: 9a98f0b988bf0e790c35f6ad62758af2d3774d8d7221e8df96633279156aa1cb
- current_digest: 9a98f0b988bf0e790c35f6ad62758af2d3774d8d7221e8df96633279156aa1cb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011044-6QVXF3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011044-6QVXF3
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

Compared pinned sc/source/ui/view/tabvwsh3.cxx SID_CURRENTCELL and sc/inc/globstr.hrc STR_ERR_HIDDEN_SHEET without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.6QVXF3.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.6QVXF3.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts -g "hidden sheet"
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts -t "Name Box" --maxWorkers=1
Result: fail before fix. Evidence: Chrome did not show the hidden sheet warning. Controller moved from C3 on Sheet1 to A1 on Sheet3 on a Sheet2 request.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts tabview3.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.6QVXF3.config.ts --project calc --workers=1 --timeout=45000 calc/name-box.spec.ts calc/sheet-tabs.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/name-box.spec.ts
Result: pass. Evidence: 20 targeted tests and 13 Chrome scenarios including hide via Sheet menu, modal dismissal, preserved Sheet1 C3:D5 selection and Tab to D3. Scope: direct sheet names in existing address dispatch. Temporary Chrome config removed.

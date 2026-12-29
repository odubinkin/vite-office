---
id: "202612291518-5SFA8Q"
title: "Audit Calc cursor travel through marked cells"
result_summary: "Cover Calc marked travel across input modes and block extension"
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
  updated_at: "2026-12-29T15:18:48.978Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:23:46.639Z"
  updated_by: "CODER"
  note: "Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:23:47.148Z"
  updated_by: "EVALUATOR"
  note: "Cover Calc marked travel across input modes and block extension"
  evaluated_sha: "3d5d395e63ce65f93b881240684d476bd223ffde"
  blueprint_digest: "e4005fb405807054a251ce32008a6ebb042a3df2a6bdbfff704b9f7731780b1b"
  evidence_refs:
    - ".agentplane/tasks/202612291518-5SFA8Q/README.md"
    - ".agentplane/tasks/202612291518-5SFA8Q/quality/20261229-152347148-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291518-5SFA8Q/quality/20261229-152347148-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291518-5SFA8Q/quality/20261229-152347148-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291518-5SFA8Q/blueprint/resolved-snapshot.json"
    - "3d5d395e63ce65f93b881240684d476bd223ffde"
  findings:
    - "Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "3d5d395e63ce65f93b881240684d476bd223ffde"
  message: "🧪 5SFA8Q code: Cover Calc marked travel across input modes and block extension"
comments:
  -
    author: "CODER"
    body: "Start: Review selected range keyboard travel against pinned Calc source and exercise actual grid."
  -
    author: "CODER"
    body: "Verified: Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:18:49.419Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Review selected range keyboard travel against pinned Calc source and exercise actual grid."
  -
    type: "verify"
    at: "2026-12-29T15:23:46.639Z"
    author: "CODER"
    state: "ok"
    note: "Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:24:15.867Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:24:15.868Z"
doc_updated_by: "CODER"
description: "Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests."
sections:
  Summary: |-
    Audit Calc cursor travel through marked cells

    Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.
  Scope: |-
    - In scope: Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel through marked cells".
  Plan: "Trace native marked cell travel and browser entry points. Reproduce confirmed mismatches, fix cursor and selection state, and verify direction changes and ordinary travel."
  Verify Steps: |-
    1. Compare pinned tabview3.cxx and marked cell traversal implementations.
    2. Run targeted Calc tests and Chrome scenarios for keyboard travel.
    3. Run ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:23:46.639Z — VERIFY — ok

    By: CODER

    Note: Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:23:45.991Z, excerpt_hash=sha256:79c80d227d79d19f056c46c8eebdbcfb4361bb5e868d959e91c358ce08362dca

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291518-5SFA8Q/blueprint/resolved-snapshot.json
    - old_digest: e4005fb405807054a251ce32008a6ebb042a3df2a6bdbfff704b9f7731780b1b
    - current_digest: e4005fb405807054a251ce32008a6ebb042a3df2a6bdbfff704b9f7731780b1b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291518-5SFA8Q

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291518-5SFA8Q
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
    Command: cd apps/office && npm run test:calc -- calc-input-traversal tabview2-protection table1.cursor --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.5SFA8Q.config.ts --workers=1 --project=calc calc/cell-selection.spec.ts -g "Calc traversal|Calc marked travel"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass
    Evidence: ScInputHandler::KeyInput in inputhdl.cxx distinguishes Shift Enter in the input line from cell travel. MoveCursorAbs in tabview3.cxx keeps block mode inside marks and ExpandBlock in tabview2.cxx uses the previous endpoint. GetNextPos in table1.cxx matches reverse wrap in the tested ranges. Both new cases passed without runtime changes. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc selection and input traversal only.
id_source: "generated"
---
## Summary

Audit Calc cursor travel through marked cells

Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.

## Scope

- In scope: Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel through marked cells".

## Plan

Trace native marked cell travel and browser entry points. Reproduce confirmed mismatches, fix cursor and selection state, and verify direction changes and ordinary travel.

## Verify Steps

1. Compare pinned tabview3.cxx and marked cell traversal implementations.
2. Run targeted Calc tests and Chrome scenarios for keyboard travel.
3. Run ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:23:46.639Z — VERIFY — ok

By: CODER

Note: Passed 40 targeted Calc tests, 6 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:23:45.991Z, excerpt_hash=sha256:79c80d227d79d19f056c46c8eebdbcfb4361bb5e868d959e91c358ce08362dca

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291518-5SFA8Q/blueprint/resolved-snapshot.json
- old_digest: e4005fb405807054a251ce32008a6ebb042a3df2a6bdbfff704b9f7731780b1b
- current_digest: e4005fb405807054a251ce32008a6ebb042a3df2a6bdbfff704b9f7731780b1b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291518-5SFA8Q

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291518-5SFA8Q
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

Command: cd apps/office && npm run test:calc -- calc-input-traversal tabview2-protection table1.cursor --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.5SFA8Q.config.ts --workers=1 --project=calc calc/cell-selection.spec.ts -g "Calc traversal|Calc marked travel"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts
Result: pass
Evidence: ScInputHandler::KeyInput in inputhdl.cxx distinguishes Shift Enter in the input line from cell travel. MoveCursorAbs in tabview3.cxx keeps block mode inside marks and ExpandBlock in tabview2.cxx uses the previous endpoint. GetNextPos in table1.cxx matches reverse wrap in the tested ranges. Both new cases passed without runtime changes. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc selection and input traversal only.

---
id: "202612291314-R9E8ZY"
title: "Align Writer viewport during formatting reset and style changes"
result_summary: "Cover Writer viewport and direct formatting resets on style reapplication"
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
  updated_at: "2026-12-29T13:14:37.650Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:18:28.329Z"
  updated_by: "CODER"
  note: "Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:18:28.846Z"
  updated_by: "EVALUATOR"
  note: "Cover Writer viewport and direct formatting resets on style reapplication"
  evaluated_sha: "29836962eef1d496253b55498ecd277fd429be47"
  blueprint_digest: "99d9f100cfbd82d78bd4c7b131e07cac1b267f7d9ebae3d708e9d1078ecc964f"
  evidence_refs:
    - ".agentplane/tasks/202612291314-R9E8ZY/README.md"
    - ".agentplane/tasks/202612291314-R9E8ZY/quality/20261229-131828846-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291314-R9E8ZY/quality/20261229-131828846-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291314-R9E8ZY/quality/20261229-131828846-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291314-R9E8ZY/blueprint/resolved-snapshot.json"
    - "29836962eef1d496253b55498ecd277fd429be47"
  findings:
    - "Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "29836962eef1d496253b55498ecd277fd429be47"
  message: "🧪 R9E8ZY code: Cover Writer viewport and direct formatting resets on style reapplication"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer viewport changes during formatting reset and history."
  -
    author: "CODER"
    body: "Verified: Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:14:38.016Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer viewport changes during formatting reset and history."
  -
    type: "verify"
    at: "2026-12-29T13:18:28.329Z"
    author: "CODER"
    state: "ok"
    note: "Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:19:34.674Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:19:34.675Z"
doc_updated_by: "CODER"
description: "Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests."
sections:
  Summary: |-
    Align Writer viewport during formatting reset and style changes

    Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.
  Scope: |-
    - In scope: Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.
    - Out of scope: unrelated refactors not required for "Align Writer viewport during formatting reset and style changes".
  Plan: "Compare Writer style and reset behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing viewport and focus restoration, run targeted checks and close."
  Verify Steps: |-
    1. Compare formatting viewport behavior with pinned Writer cursor and layout source.
    2. Run targeted Writer formatting tests including a long document browser regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:18:28.329Z — VERIFY — ok

    By: CODER

    Note: Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:18:27.657Z, excerpt_hash=sha256:92a0ad2296150fa4f659fab65ad25e77ddf72d75917c3c474145bd6e74c7ad14

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291314-R9E8ZY/blueprint/resolved-snapshot.json
    - old_digest: 99d9f100cfbd82d78bd4c7b131e07cac1b267f7d9ebae3d708e9d1078ecc964f
    - current_digest: 99d9f100cfbd82d78bd4c7b131e07cac1b267f7d9ebae3d708e9d1078ecc964f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291314-R9E8ZY

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291314-R9E8ZY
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
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal edfcol native-tab-page-acceptance --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.R9E8ZY.config.ts --workers=1 --project=writer writer-viewport.spec.ts --timeout=120000 -g "reapplying its style|caret after paragraph|restored .*selection after scrolling|formats the interior"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts
    Result: pass
    Evidence: SwEditShell::SetTextFormatColl in sw/source/core/edit/edfcol.cxx resets direct paragraph formatting and full-node hints before EndAllAction. SwCursorShell::EndAction requests SCROLLWIN for non-idle actions. Both body and table tests confirmed viewport return, focus and actual tab stop and italic reset across undo and redo. An initial test moved beyond the cell with ArrowRight. Explicitly placing the point within the original paragraph resolved the fixture issue. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Writer Styles menu and paragraph dialog. No production change needed for these cases.
id_source: "generated"
---
## Summary

Align Writer viewport during formatting reset and style changes

Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.

## Scope

- In scope: Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.
- Out of scope: unrelated refactors not required for "Align Writer viewport during formatting reset and style changes".

## Plan

Compare Writer style and reset behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing viewport and focus restoration, run targeted checks and close.

## Verify Steps

1. Compare formatting viewport behavior with pinned Writer cursor and layout source.
2. Run targeted Writer formatting tests including a long document browser regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:18:28.329Z — VERIFY — ok

By: CODER

Note: Passed 121 targeted Writer tests, 10 Chrome scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:18:27.657Z, excerpt_hash=sha256:92a0ad2296150fa4f659fab65ad25e77ddf72d75917c3c474145bd6e74c7ad14

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291314-R9E8ZY/blueprint/resolved-snapshot.json
- old_digest: 99d9f100cfbd82d78bd4c7b131e07cac1b267f7d9ebae3d708e9d1078ecc964f
- current_digest: 99d9f100cfbd82d78bd4c7b131e07cac1b267f7d9ebae3d708e9d1078ecc964f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291314-R9E8ZY

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291314-R9E8ZY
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

Command: cd apps/office && npm run test:writer -- writer-cursor-reveal edfcol native-tab-page-acceptance --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.R9E8ZY.config.ts --workers=1 --project=writer writer-viewport.spec.ts --timeout=120000 -g "reapplying its style|caret after paragraph|restored .*selection after scrolling|formats the interior"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts
Result: pass
Evidence: SwEditShell::SetTextFormatColl in sw/source/core/edit/edfcol.cxx resets direct paragraph formatting and full-node hints before EndAllAction. SwCursorShell::EndAction requests SCROLLWIN for non-idle actions. Both body and table tests confirmed viewport return, focus and actual tab stop and italic reset across undo and redo. An initial test moved beyond the cell with ArrowRight. Explicitly placing the point within the original paragraph resolved the fixture issue. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Writer Styles menu and paragraph dialog. No production change needed for these cases.

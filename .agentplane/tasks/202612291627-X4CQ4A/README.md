---
id: "202612291627-X4CQ4A"
title: "Audit Writer table arrow travel across cell boundaries"
result_summary: "Limit Writer covered-row arrow replay to cells within the same table"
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
  updated_at: "2026-12-29T16:27:29.233Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T16:30:58.027Z"
  updated_by: "CODER"
  note: "Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T16:30:58.535Z"
  updated_by: "EVALUATOR"
  note: "Limit Writer covered-row arrow replay to cells within the same table"
  evaluated_sha: "2f2289e6779ab3947f54e65c8dbb4641225042ff"
  blueprint_digest: "0a2a8a806a9b86c2e3d1c465989d1d8a25efe57c0c118d226827dd15f37e4d23"
  evidence_refs:
    - ".agentplane/tasks/202612291627-X4CQ4A/README.md"
    - ".agentplane/tasks/202612291627-X4CQ4A/quality/20261229-163058535-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291627-X4CQ4A/quality/20261229-163058535-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291627-X4CQ4A/quality/20261229-163058535-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291627-X4CQ4A/blueprint/resolved-snapshot.json"
    - "2f2289e6779ab3947f54e65c8dbb4641225042ff"
  findings:
    - "Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "2f2289e6779ab3947f54e65c8dbb4641225042ff"
  message: "🐛 X4CQ4A code: Limit Writer covered-row arrow replay to cells within the same table"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Writer table cursor travel across selections and cell boundaries."
  -
    author: "CODER"
    body: "Verified: Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T16:27:29.594Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Writer table cursor travel across selections and cell boundaries."
  -
    type: "verify"
    at: "2026-12-29T16:30:58.027Z"
    author: "CODER"
    state: "ok"
    note: "Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T16:31:50.800Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T16:31:50.801Z"
doc_updated_by: "CODER"
description: "Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests."
sections:
  Summary: |-
    Audit Writer table arrow travel across cell boundaries

    Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.
  Scope: |-
    - In scope: Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.
    - Out of scope: unrelated refactors not required for "Audit Writer table arrow travel across cell boundaries".
  Plan: "Inspect Writer table cursor travel rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Writer table cursor travel with pinned Writer cursor handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T16:30:58.027Z — VERIFY — ok

    By: CODER

    Note: Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:30:57.383Z, excerpt_hash=sha256:6a161beac292a27b4ed621852fc4ad13ad02083fced21236f40da52dda380c77

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291627-X4CQ4A/blueprint/resolved-snapshot.json
    - old_digest: 0a2a8a806a9b86c2e3d1c465989d1d8a25efe57c0c118d226827dd15f37e4d23
    - current_digest: 0a2a8a806a9b86c2e3d1c465989d1d8a25efe57c0c118d226827dd15f37e4d23
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291627-X4CQ4A

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291627-X4CQ4A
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-cursor-stack native-table-selection-ownership --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.X4CQ4A.config.ts --workers=1 --project=writer writer-table-travel.spec.ts -g "merged master|covered row|merged column|covered position|nested table in text order|Shift arrows extend|horizontal travel visits|last covered box" --timeout=60000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
    Result: pass
    Evidence: Compared SwCursor::LeftRight bCellChanged in pinned sw/source/core/crsr/swcrsr.cxx. Both new ODT scenarios initially landed in neighboring outer cells. Verified caret and typing in the nested table and preceding body after correction, plus Shift selection, RTL, vertical text, Tab and same-table covered row travel. Updated the prior first-box reverse expectation to leave the ordinary body move intact. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Writer horizontal span target resolution and focused table traversal tests.
id_source: "generated"
---
## Summary

Audit Writer table arrow travel across cell boundaries

Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.

## Scope

- In scope: Check connected Writer table keyboard travel against pinned Writer, including selections and merged cells. Correct discrepancies and verify in focused tests.
- Out of scope: unrelated refactors not required for "Audit Writer table arrow travel across cell boundaries".

## Plan

Inspect Writer table cursor travel rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Writer table cursor travel with pinned Writer cursor handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T16:30:58.027Z — VERIFY — ok

By: CODER

Note: Passed 29 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:30:57.383Z, excerpt_hash=sha256:6a161beac292a27b4ed621852fc4ad13ad02083fced21236f40da52dda380c77

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291627-X4CQ4A/blueprint/resolved-snapshot.json
- old_digest: 0a2a8a806a9b86c2e3d1c465989d1d8a25efe57c0c118d226827dd15f37e4d23
- current_digest: 0a2a8a806a9b86c2e3d1c465989d1d8a25efe57c0c118d226827dd15f37e4d23
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291627-X4CQ4A

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291627-X4CQ4A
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-traversal native-table-cursor-stack native-table-selection-ownership --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.X4CQ4A.config.ts --workers=1 --project=writer writer-table-travel.spec.ts -g "merged master|covered row|merged column|covered position|nested table in text order|Shift arrows extend|horizontal travel visits|last covered box" --timeout=60000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
Result: pass
Evidence: Compared SwCursor::LeftRight bCellChanged in pinned sw/source/core/crsr/swcrsr.cxx. Both new ODT scenarios initially landed in neighboring outer cells. Verified caret and typing in the nested table and preceding body after correction, plus Shift selection, RTL, vertical text, Tab and same-table covered row travel. Updated the prior first-box reverse expectation to leave the ordinary body move intact. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Writer horizontal span target resolution and focused table traversal tests.

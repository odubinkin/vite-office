---
id: "202612291258-MRPB2R"
title: "Audit Calc cursor travel across merged and hidden cells"
result_summary: "Clamp Calc data runs at hidden worksheet edges for Ctrl arrow travel"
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
  updated_at: "2026-12-29T12:59:23.063Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:04:48.276Z"
  updated_by: "CODER"
  note: "Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:04:49.523Z"
  updated_by: "EVALUATOR"
  note: "Clamp Calc data runs at hidden worksheet edges for Ctrl arrow travel"
  evaluated_sha: "94c41429408fd4520b95a52eaa701e41a19c5a40"
  blueprint_digest: "a386ce3ccc7e78ba42586a81359210cfa58f4dcb7adc1c589e9db6c955d60f43"
  evidence_refs:
    - ".agentplane/tasks/202612291258-MRPB2R/README.md"
    - ".agentplane/tasks/202612291258-MRPB2R/quality/20261229-130449523-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291258-MRPB2R/quality/20261229-130449523-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291258-MRPB2R/quality/20261229-130449523-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291258-MRPB2R/blueprint/resolved-snapshot.json"
    - "94c41429408fd4520b95a52eaa701e41a19c5a40"
  findings:
    - "Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "94c41429408fd4520b95a52eaa701e41a19c5a40"
  message: "🐛 MRPB2R code: Clamp Calc data runs at hidden worksheet edges for Ctrl arrow travel"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Calc merged and hidden cell tracking in existing arrow navigation."
  -
    author: "CODER"
    body: "Verified: Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T12:59:24.674Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc merged and hidden cell tracking in existing arrow navigation."
  -
    type: "verify"
    at: "2026-12-29T13:04:48.276Z"
    author: "CODER"
    state: "ok"
    note: "Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:06:53.269Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:06:53.270Z"
doc_updated_by: "CODER"
description: "Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions."
sections:
  Summary: |-
    Audit Calc cursor travel across merged and hidden cells

    Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.
  Scope: |-
    - In scope: Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".
  Plan: "Compare Calc cell transitions to pinned ScTabView, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare arrow travel with pinned Calc cursor and merge source.
    2. Run targeted Calc navigation tests including merged or hidden cell regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:04:48.276Z — VERIFY — ok

    By: CODER

    Note: Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:04:46.804Z, excerpt_hash=sha256:cc6dca2a4a883890ea12eb93d555ccd73614fcb228a99db80929de52aaa70e75

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291258-MRPB2R/blueprint/resolved-snapshot.json
    - old_digest: a386ce3ccc7e78ba42586a81359210cfa58f4dcb7adc1c589e9db6c955d60f43
    - current_digest: a386ce3ccc7e78ba42586a81359210cfa58f4dcb7adc1c589e9db6c955d60f43
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291258-MRPB2R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291258-MRPB2R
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
    Command: cd apps/office && npm run test:calc -- table1.cursor calc-page-cursor tabview2-protection calc-formula-pointing --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/core/data/table1.cursor.ts apps/office/src/sc/source/core/data/table1.cursor.test.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/source/core/data/table1.cursor.ts apps/office/src/sc/source/core/data/table1.cursor.test.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/source/core/data/table1.cursor.ts apps/office/src/sc/source/core/data/table1.cursor.test.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
    Result: pass
    Evidence: Compared ScTabView::GetAreaMoveEndPosition and MoveCursorRel, ScTable::FindNextVisibleCol and ScColumn::FindNextVisibleRow in pinned Calc. Both regressions failed before the fix. With hidden leading column A and populated A7:G7, Shift+Left then Ctrl+Left from G7 incorrectly reached C7. The mounted workbench now reaches B7 and the vertical counterpart G2. Tested empty and occupied ends of hidden runs in all four directions. Existing merged traversal tests pass.
    Scope: Calc block jump endpoints and keyboard routing in Vitest. No full suite or browser automation.
id_source: "generated"
---
## Summary

Audit Calc cursor travel across merged and hidden cells

Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.

## Scope

- In scope: Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".

## Plan

Compare Calc cell transitions to pinned ScTabView, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close.

## Verify Steps

1. Compare arrow travel with pinned Calc cursor and merge source.
2. Run targeted Calc navigation tests including merged or hidden cell regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:04:48.276Z — VERIFY — ok

By: CODER

Note: Passed 63 Calc cursor, merged selection, protection and formula pointing tests, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:04:46.804Z, excerpt_hash=sha256:cc6dca2a4a883890ea12eb93d555ccd73614fcb228a99db80929de52aaa70e75

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291258-MRPB2R/blueprint/resolved-snapshot.json
- old_digest: a386ce3ccc7e78ba42586a81359210cfa58f4dcb7adc1c589e9db6c955d60f43
- current_digest: a386ce3ccc7e78ba42586a81359210cfa58f4dcb7adc1c589e9db6c955d60f43
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291258-MRPB2R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291258-MRPB2R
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

Command: cd apps/office && npm run test:calc -- table1.cursor calc-page-cursor tabview2-protection calc-formula-pointing --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/core/data/table1.cursor.ts apps/office/src/sc/source/core/data/table1.cursor.test.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/source/core/data/table1.cursor.ts apps/office/src/sc/source/core/data/table1.cursor.test.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/source/core/data/table1.cursor.ts apps/office/src/sc/source/core/data/table1.cursor.test.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
Result: pass
Evidence: Compared ScTabView::GetAreaMoveEndPosition and MoveCursorRel, ScTable::FindNextVisibleCol and ScColumn::FindNextVisibleRow in pinned Calc. Both regressions failed before the fix. With hidden leading column A and populated A7:G7, Shift+Left then Ctrl+Left from G7 incorrectly reached C7. The mounted workbench now reaches B7 and the vertical counterpart G2. Tested empty and occupied ends of hidden runs in all four directions. Existing merged traversal tests pass.
Scope: Calc block jump endpoints and keyboard routing in Vitest. No full suite or browser automation.

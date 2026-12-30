---
id: "202612300113-1KF9NV"
title: "Preserve Calc fixed-width preview state during ruler edits"
result_summary: "Preserve fixed-width Calc preview types and selection during ruler edits"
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
  updated_at: "2026-12-30T01:14:28.701Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:17:51.091Z"
  updated_by: "CODER"
  note: "Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:17:51.611Z"
  updated_by: "EVALUATOR"
  note: "Preserve fixed-width Calc preview types and selection during ruler edits"
  evaluated_sha: "a4ebf6ab6be9d9da072a369de23c7dc5fc2be446"
  blueprint_digest: "dcb5b0601883d3564eec5c94b68ca1d8e7908b5709548dbda06c23a267c598b7"
  evidence_refs:
    - ".agentplane/tasks/202612300113-1KF9NV/README.md"
    - ".agentplane/tasks/202612300113-1KF9NV/quality/20261230-011751611-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300113-1KF9NV/quality/20261230-011751611-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300113-1KF9NV/quality/20261230-011751611-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300113-1KF9NV/blueprint/resolved-snapshot.json"
    - "a4ebf6ab6be9d9da072a369de23c7dc5fc2be446"
  findings:
    - "Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a4ebf6ab6be9d9da072a369de23c7dc5fc2be446"
  message: "🐛 1KF9NV code: Preserve fixed-width Calc preview types and selection during ruler edits"
comments:
  -
    author: "CODER"
    body: "Start: Restore fixed column state and split movement with targeted preview and clipboard evidence."
  -
    author: "CODER"
    body: "Verified: Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:14:29.060Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Restore fixed column state and split movement with targeted preview and clipboard evidence."
  -
    type: "verify"
    at: "2026-12-30T01:17:51.091Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:18:57.374Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:18:57.375Z"
doc_updated_by: "CODER"
description: "Compare split insertion, movement and deletion in the existing Calc clipboard import ruler to upstream. Verify type and selection continuity and resulting worksheet values."
sections:
  Summary: |-
    Preserve Calc fixed-width preview state during ruler edits

    Compare split insertion, movement and deletion in the existing Calc clipboard import ruler to upstream. Verify type and selection continuity and resulting worksheet values.
  Scope: "Calc fixed-width clipboard import ruler, preview selection and type state, helper for split transitions, targeted unit and browser cases. No document open/save changes."
  Plan: "Preserve adjacent types and selection on split moves, inherit or merge state on insert and remove. Follow ruler modifier rules and verify imported leading zeros and undo in Chrome."
  Verify Steps: "Compare pinned csvgrid.cxx and csvruler.cxx. Run targeted Calc import Chrome scenarios, split and clipboard/Text to Columns units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:17:51.091Z — VERIFY — ok

    By: CODER

    Note: Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:17:50.437Z, excerpt_hash=sha256:e95eb82ef275c5c213aedcee418ff38e0f2141f8d056faa811e6f033b7a76bde

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300113-1KF9NV/blueprint/resolved-snapshot.json
    - old_digest: dcb5b0601883d3564eec5c94b68ca1d8e7908b5709548dbda06c23a267c598b7
    - current_digest: dcb5b0601883d3564eec5c94b68ca1d8e7908b5709548dbda06c23a267c598b7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300113-1KF9NV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300113-1KF9NV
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1KF9NV.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc fixed ruler"
    Result: Before the fix, moving a boundary changed the right column from Text to Standard. Passed after the fix.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1KF9NV.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc fixed ruler|Calc text import|Calc clipboard format"
    Command: cd apps/office && npm run test:calc -- csv-splits calc-cell-clipboard calc-clipboard-text-import calc-text-to-columns --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/ScCsvRuler.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/csv-splits.ts apps/office/src/sc/browser/presentation/csv-splits.test.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/ScCsvRuler.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/csv-splits.ts apps/office/src/sc/browser/presentation/csv-splits.test.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/ScCsvRuler.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/csv-splits.ts apps/office/src/sc/browser/presentation/csv-splits.test.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass after replacing findLastIndex with a lookup supported by the current TypeScript target.
    Evidence: sc/source/ui/dbgui/csvgrid.cxx MoveSplit, ImplInsertSplit, ImplRemoveSplit and ImplClearSplits plus csvruler.cxx FindEmptyPos, KeyInput and MoveMouseTracking. Tests covered inherited formats, selection union, crossing, removal, keyboard jump, pointer drag, paste of 0034 and 0078 as text, and undo.
    Scope: Existing fixed-width preview only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Preserve Calc fixed-width preview state during ruler edits

Compare split insertion, movement and deletion in the existing Calc clipboard import ruler to upstream. Verify type and selection continuity and resulting worksheet values.

## Scope

Calc fixed-width clipboard import ruler, preview selection and type state, helper for split transitions, targeted unit and browser cases. No document open/save changes.

## Plan

Preserve adjacent types and selection on split moves, inherit or merge state on insert and remove. Follow ruler modifier rules and verify imported leading zeros and undo in Chrome.

## Verify Steps

Compare pinned csvgrid.cxx and csvruler.cxx. Run targeted Calc import Chrome scenarios, split and clipboard/Text to Columns units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:17:51.091Z — VERIFY — ok

By: CODER

Note: Passed 35 targeted Calc unit tests, 4 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:17:50.437Z, excerpt_hash=sha256:e95eb82ef275c5c213aedcee418ff38e0f2141f8d056faa811e6f033b7a76bde

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300113-1KF9NV/blueprint/resolved-snapshot.json
- old_digest: dcb5b0601883d3564eec5c94b68ca1d8e7908b5709548dbda06c23a267c598b7
- current_digest: dcb5b0601883d3564eec5c94b68ca1d8e7908b5709548dbda06c23a267c598b7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300113-1KF9NV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300113-1KF9NV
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.1KF9NV.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc fixed ruler"
Result: Before the fix, moving a boundary changed the right column from Text to Standard. Passed after the fix.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.1KF9NV.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc fixed ruler|Calc text import|Calc clipboard format"
Command: cd apps/office && npm run test:calc -- csv-splits calc-cell-clipboard calc-clipboard-text-import calc-text-to-columns --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/ScCsvRuler.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/csv-splits.ts apps/office/src/sc/browser/presentation/csv-splits.test.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/ScCsvRuler.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/csv-splits.ts apps/office/src/sc/browser/presentation/csv-splits.test.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/ScCsvRuler.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/csv-splits.ts apps/office/src/sc/browser/presentation/csv-splits.test.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass after replacing findLastIndex with a lookup supported by the current TypeScript target.
Evidence: sc/source/ui/dbgui/csvgrid.cxx MoveSplit, ImplInsertSplit, ImplRemoveSplit and ImplClearSplits plus csvruler.cxx FindEmptyPos, KeyInput and MoveMouseTracking. Tests covered inherited formats, selection union, crossing, removal, keyboard jump, pointer drag, paste of 0034 and 0078 as text, and undo.
Scope: Existing fixed-width preview only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

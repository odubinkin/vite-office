---
id: "202701011420-3SCCWB"
title: "Audit Calc header selection travel on scrolled sheets"
result_summary: "retain partial scroll offsets during Calc header selection"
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
  updated_at: "2027-01-01T14:20:41.363Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:24:01.724Z"
  updated_by: "CODER"
  note: "Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:24:02.256Z"
  updated_by: "EVALUATOR"
  note: "retain partial scroll offsets during Calc header selection"
  evaluated_sha: "f30e81615d67b07f81d9b9ff6eaa7d91ec8e92e0"
  blueprint_digest: "03334f0bfd9ce69a0f8375115e98d4a06e6fbb0d7e7350e6d65c79abae74c85e"
  evidence_refs:
    - ".agentplane/tasks/202701011420-3SCCWB/README.md"
    - ".agentplane/tasks/202701011420-3SCCWB/quality/20270101-142402256-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011420-3SCCWB/quality/20270101-142402256-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011420-3SCCWB/quality/20270101-142402256-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011420-3SCCWB/blueprint/resolved-snapshot.json"
    - "f30e81615d67b07f81d9b9ff6eaa7d91ec8e92e0"
  findings:
    - "Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "f30e81615d67b07f81d9b9ff6eaa7d91ec8e92e0"
  message: "🐛 3SCCWB code: retain partial scroll offsets during Calc header selection"
comments:
  -
    author: "CODER"
    body: "Start: Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios."
  -
    author: "CODER"
    body: "Verified: Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:20:41.726Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios."
  -
    type: "verify"
    at: "2027-01-01T14:24:01.724Z"
    author: "CODER"
    state: "ok"
    note: "Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:25:08.831Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:25:08.831Z"
doc_updated_by: "CODER"
description: "Compare existing mouse and keyboard header selection and cursor visibility with pinned Calc and correct confirmed discrepancies without adding commands."
sections:
  Summary: |-
    Audit Calc header selection travel on scrolled sheets

    Compare existing mouse and keyboard header selection and cursor visibility with pinned Calc and correct confirmed discrepancies without adding commands.
  Scope: "Existing Calc row and column header selection on scrolled sheets and subsequent keyboard travel. Exclude new commands and dialogs."
  Plan: "Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios."
  Verify Steps: "Compare pinned header selection code with Calc. Run targeted Chrome and Calc tests, scoped TS, lint, format, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:24:01.724Z — VERIFY — ok

    By: CODER

    Note: Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:24:01.047Z, excerpt_hash=sha256:0ffd05f2405a31b22f88574c89ed35adecff4cded383d9b0bd621b26906fbfbd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011420-3SCCWB/blueprint/resolved-snapshot.json
    - old_digest: 03334f0bfd9ce69a0f8375115e98d4a06e6fbb0d7e7350e6d65c79abae74c85e
    - current_digest: 03334f0bfd9ce69a0f8375115e98d4a06e6fbb0d7e7350e6d65c79abae74c85e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011420-3SCCWB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011420-3SCCWB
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
    Scope: Compare pinned ScHeaderFunctionSet::SetCursorAtPoint (select.cxx) with mounted Chrome. Native aligns only when tracking outside the client and uses the first visible cell in the orthogonal pane. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.3SCCWB.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3SCCWB.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "Calc header (click|keyboard) for a scrolled"
    Result: four failures. Click and Enter shifted scrollTop from 200 to 199 or scrollLeft from 600 to 549. Let grid tracking own scrolling while selecting headers.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
    Command: cd apps/office && npm run test:calc -- calc-row-edit.test.tsx calc-column-edit.test.tsx calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3SCCWB.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts calc/interrupted-tracking.spec.ts calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc header |Calc sizes |Calc drags |Calc tracks |Calc stops resizing before|Calc merged context|Calc selects fixed headers|Calc row and column selection|Calc frozen corner retains"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3SCCWB.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "for a scrolled"
    Result: pass. 48 unit tests and 24 Chrome cases, then 8 targeted scrolled cases with expanded drag coverage (6 overlapping). Both axes retain partial offsets and keyboard travel starts from the correct position. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Calc header selection travel on scrolled sheets

Compare existing mouse and keyboard header selection and cursor visibility with pinned Calc and correct confirmed discrepancies without adding commands.

## Scope

Existing Calc row and column header selection on scrolled sheets and subsequent keyboard travel. Exclude new commands and dialogs.

## Plan

Trace header selection from pointer and keyboard through cursor alignment. Reproduce confirmed differences on both axes, fix and verify with targeted scenarios.

## Verify Steps

Compare pinned header selection code with Calc. Run targeted Chrome and Calc tests, scoped TS, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:24:01.724Z — VERIFY — ok

By: CODER

Note: Passed 48 targeted Calc units, 26 distinct Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:24:01.047Z, excerpt_hash=sha256:0ffd05f2405a31b22f88574c89ed35adecff4cded383d9b0bd621b26906fbfbd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011420-3SCCWB/blueprint/resolved-snapshot.json
- old_digest: 03334f0bfd9ce69a0f8375115e98d4a06e6fbb0d7e7350e6d65c79abae74c85e
- current_digest: 03334f0bfd9ce69a0f8375115e98d4a06e6fbb0d7e7350e6d65c79abae74c85e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011420-3SCCWB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011420-3SCCWB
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

Scope: Compare pinned ScHeaderFunctionSet::SetCursorAtPoint (select.cxx) with mounted Chrome. Native aligns only when tracking outside the client and uses the first visible cell in the orthogonal pane. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.3SCCWB.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.3SCCWB.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "Calc header (click|keyboard) for a scrolled"
Result: four failures. Click and Enter shifted scrollTop from 200 to 199 or scrollLeft from 600 to 549. Let grid tracking own scrolling while selecting headers.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx && node_modules/.bin/prettier --check apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/header-gestures.spec.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx
Command: cd apps/office && npm run test:calc -- calc-row-edit.test.tsx calc-column-edit.test.tsx calc-pointer-selection.test.tsx calc-cell-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.3SCCWB.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts calc/interrupted-tracking.spec.ts calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc header |Calc sizes |Calc drags |Calc tracks |Calc stops resizing before|Calc merged context|Calc selects fixed headers|Calc row and column selection|Calc frozen corner retains"
Command: node_modules/.bin/playwright test --config apps/office/playwright.3SCCWB.config.ts --project calc --workers=1 --timeout=35000 calc/header-gestures.spec.ts -g "for a scrolled"
Result: pass. 48 unit tests and 24 Chrome cases, then 8 targeted scrolled cases with expanded drag coverage (6 overlapping). Both axes retain partial offsets and keyboard travel starts from the correct position. Removed temporary config.

---
id: "202612292111-226EFA"
title: "Align shared character dialog navigation and compact layout"
result_summary: "Align character picker search focus and glyph visibility"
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
  updated_at: "2026-12-29T21:12:04.137Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:15:10.591Z"
  updated_by: "CODER"
  note: "Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:15:11.105Z"
  updated_by: "EVALUATOR"
  note: "Align character picker search focus and glyph visibility"
  evaluated_sha: "02f64c7609dc1f431a1a3d9f1abd6a5d2322a911"
  blueprint_digest: "6617a045e3b088db45fdd4cec51366d464dac66304f99d3ecd444e3f9d7f2315"
  evidence_refs:
    - ".agentplane/tasks/202612292111-226EFA/README.md"
    - ".agentplane/tasks/202612292111-226EFA/quality/20261229-211511105-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292111-226EFA/quality/20261229-211511105-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292111-226EFA/quality/20261229-211511105-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292111-226EFA/blueprint/resolved-snapshot.json"
    - "02f64c7609dc1f431a1a3d9f1abd6a5d2322a911"
  findings:
    - "Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "02f64c7609dc1f431a1a3d9f1abd6a5d2322a911"
  message: "🐛 226EFA code: Align character picker search focus and glyph visibility"
comments:
  -
    author: "CODER"
    body: "Start: Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions."
  -
    author: "CODER"
    body: "Verified: Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:12:04.493Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions."
  -
    type: "verify"
    at: "2026-12-29T21:15:10.591Z"
    author: "CODER"
    state: "ok"
    note: "Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:16:15.528Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:16:15.529Z"
doc_updated_by: "CODER"
description: "Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies."
sections:
  Summary: |-
    Align shared character dialog navigation and compact layout

    Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.
  Scope: |-
    - In scope: Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.
    - Out of scope: unrelated refactors not required for "Align shared character dialog navigation and compact layout".
  Plan: "Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions."
  Verify Steps: "Compare pinned cuicharmap.cxx and charmap.cxx. Run Calc and Writer targeted character unit tests, Chrome character search and navigation checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:15:10.591Z — VERIFY — ok

    By: CODER

    Note: Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:15:09.958Z, excerpt_hash=sha256:1531302113be9d346cd0da2fbffd78bb71020f70493c3daf9ff688f1f72ddb7c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292111-226EFA/blueprint/resolved-snapshot.json
    - old_digest: 6617a045e3b088db45fdd4cec51366d464dac66304f99d3ecd444e3f9d7f2315
    - current_digest: 6617a045e3b088db45fdd4cec51366d464dac66304f99d3ecd444e3f9d7f2315
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292111-226EFA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292111-226EFA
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.226EFA.config.ts --workers=1 calc/standard-toolbar.spec.ts --timeout=40000 -g "Calc character picker"
    Result: fail before implementation. Insert stayed enabled on search focus, U+004F was horizontally clipped at 320px and a missing character left its name blank.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-character-map.test.tsx --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchTwoLinesPage.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.226EFA.config.ts --workers=1 calc/standard-toolbar.spec.ts --timeout=40000 -g "Calc Symbol|Calc character|Calc history"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
    Result: pass
    Evidence: Compared pinned cuicharmap.cxx SearchFieldGetFocusHdl, CharPreSelectHdl and selectCharByCode and charmap.cxx SelectIndex. Chrome confirmed search focus gating, selection recovery, missing character feedback and grid visibility at 320x420 with 22px root text.
    Scope: Shared character dialog in Calc and Writer. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align shared character dialog navigation and compact layout

Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.

## Scope

- In scope: Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.
- Out of scope: unrelated refactors not required for "Align shared character dialog navigation and compact layout".

## Plan

Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions.

## Verify Steps

Compare pinned cuicharmap.cxx and charmap.cxx. Run Calc and Writer targeted character unit tests, Chrome character search and navigation checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:15:10.591Z — VERIFY — ok

By: CODER

Note: Passed 10 targeted Calc and Writer tests, 10 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:15:09.958Z, excerpt_hash=sha256:1531302113be9d346cd0da2fbffd78bb71020f70493c3daf9ff688f1f72ddb7c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292111-226EFA/blueprint/resolved-snapshot.json
- old_digest: 6617a045e3b088db45fdd4cec51366d464dac66304f99d3ecd444e3f9d7f2315
- current_digest: 6617a045e3b088db45fdd4cec51366d464dac66304f99d3ecd444e3f9d7f2315
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292111-226EFA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292111-226EFA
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.226EFA.config.ts --workers=1 calc/standard-toolbar.spec.ts --timeout=40000 -g "Calc character picker"
Result: fail before implementation. Insert stayed enabled on search focus, U+004F was horizontally clipped at 320px and a missing character left its name blank.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-character-map.test.tsx --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchTwoLinesPage.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.226EFA.config.ts --workers=1 calc/standard-toolbar.spec.ts --timeout=40000 -g "Calc Symbol|Calc character|Calc history"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
Result: pass
Evidence: Compared pinned cuicharmap.cxx SearchFieldGetFocusHdl, CharPreSelectHdl and selectCharByCode and charmap.cxx SelectIndex. Chrome confirmed search focus gating, selection recovery, missing character feedback and grid visibility at 320x420 with 22px root text.
Scope: Shared character dialog in Calc and Writer. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

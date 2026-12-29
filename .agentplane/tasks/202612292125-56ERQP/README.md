---
id: "202612292125-56ERQP"
title: "Align Calc arrow navigation across hidden and merged ranges"
result_summary: "Anchor Calc address jumps and subsequent arrows at merged cell origins"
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
  updated_at: "2026-12-29T21:28:29.957Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:31:01.389Z"
  updated_by: "CODER"
  note: "Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:31:01.911Z"
  updated_by: "EVALUATOR"
  note: "Anchor Calc address jumps and subsequent arrows at merged cell origins"
  evaluated_sha: "5d7ba9f2e924535cad6cd5cf2ccc3ecb219f838d"
  blueprint_digest: "f1d8bd22e522ae2fbcbbd351806ecd6385ae4eb1684ce786d7c64a4f1f203240"
  evidence_refs:
    - ".agentplane/tasks/202612292125-56ERQP/README.md"
    - ".agentplane/tasks/202612292125-56ERQP/quality/20261229-213101911-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292125-56ERQP/quality/20261229-213101911-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292125-56ERQP/quality/20261229-213101911-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292125-56ERQP/blueprint/resolved-snapshot.json"
    - "5d7ba9f2e924535cad6cd5cf2ccc3ecb219f838d"
  findings:
    - "Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5d7ba9f2e924535cad6cd5cf2ccc3ecb219f838d"
  message: "🐛 56ERQP code: Anchor Calc address jumps and subsequent arrows at merged cell origins"
comments:
  -
    author: "CODER"
    body: "Start: align cursor anchors and viewport following for keyboard jumps to merged cells."
  -
    author: "CODER"
    body: "Verified: Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:28:30.319Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align cursor anchors and viewport following for keyboard jumps to merged cells."
  -
    type: "verify"
    at: "2026-12-29T21:31:01.389Z"
    author: "CODER"
    state: "ok"
    note: "Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:32:05.521Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:32:05.522Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests."
sections:
  Summary: |-
    Align Calc arrow navigation across hidden and merged ranges

    Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.
  Scope: |-
    - In scope: Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc arrow navigation across hidden and merged ranges".
  Plan: "Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box entry into merged cells, verify arrow navigation, selection and viewport alignment. No additional commands."
  Verify Steps: "Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:31:01.389Z — VERIFY — ok

    By: CODER

    Note: Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:31:00.741Z, excerpt_hash=sha256:6d188dd5157bb82b9578345bdd164279191b4eacc189de3e3e12ea4abebf45b6

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292125-56ERQP/blueprint/resolved-snapshot.json
    - old_digest: f1d8bd22e522ae2fbcbbd351806ecd6385ae4eb1684ce786d7c64a4f1f203240
    - current_digest: f1d8bd22e522ae2fbcbbd351806ecd6385ae4eb1684ce786d7c64a4f1f203240
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292125-56ERQP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292125-56ERQP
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.56ERQP.config.ts --workers=1 calc/cell-selection.spec.ts --timeout=40000 -g "Calc address jumps"
    Result: fail before implementation. D4 remained D4 inside C3:D4 and Right after D4:F7 moved to E4 instead of E3.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-name-box.test.tsx calc-named-ranges.test.tsx calc-cursor-commands.test.tsx calc-page-cursor.test.tsx calc-merge-cells.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-name-box.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.56ERQP.config.ts --workers=1 calc/cell-selection.spec.ts --timeout=40000 -g "Calc address jumps|Calc arrows preserve|Calc restores the incoming|Calc Shift Home|Calc Shift arrows"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/calc-name-box.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/calc-name-box.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/calc-name-box.test.tsx
    Result: pass after removing unsupported exact option from the Testing Library role lookup and repeating scoped diagnostics and the 6 Name Box tests.
    Evidence: Pinned tabvwsh3.cxx SID_CURRENTCELL separates requested marks from SkipOverlapped cursor, tabview3.cxx MoveCursorRel uses that origin. Chrome verified direct and range addresses, AZ500 round trip, visibility and subsequent arrows. Mounted test confirms preserved D4:F7 bounds and skipping hidden E and row 5.
    Scope: Existing Calc Name Box navigation. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Existing viewport following worked without modification.
id_source: "generated"
---
## Summary

Align Calc arrow navigation across hidden and merged ranges

Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.

## Scope

- In scope: Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc arrow navigation across hidden and merged ranges".

## Plan

Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box entry into merged cells, verify arrow navigation, selection and viewport alignment. No additional commands.

## Verify Steps

Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:31:01.389Z — VERIFY — ok

By: CODER

Note: Passed 50 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:31:00.741Z, excerpt_hash=sha256:6d188dd5157bb82b9578345bdd164279191b4eacc189de3e3e12ea4abebf45b6

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292125-56ERQP/blueprint/resolved-snapshot.json
- old_digest: f1d8bd22e522ae2fbcbbd351806ecd6385ae4eb1684ce786d7c64a4f1f203240
- current_digest: f1d8bd22e522ae2fbcbbd351806ecd6385ae4eb1684ce786d7c64a4f1f203240
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292125-56ERQP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292125-56ERQP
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.56ERQP.config.ts --workers=1 calc/cell-selection.spec.ts --timeout=40000 -g "Calc address jumps"
Result: fail before implementation. D4 remained D4 inside C3:D4 and Right after D4:F7 moved to E4 instead of E3.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-name-box.test.tsx calc-named-ranges.test.tsx calc-cursor-commands.test.tsx calc-page-cursor.test.tsx calc-merge-cells.test.tsx --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-name-box.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.56ERQP.config.ts --workers=1 calc/cell-selection.spec.ts --timeout=40000 -g "Calc address jumps|Calc arrows preserve|Calc restores the incoming|Calc Shift Home|Calc Shift arrows"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/calc-name-box.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/calc-name-box.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/presentation/calc-name-box.test.tsx
Result: pass after removing unsupported exact option from the Testing Library role lookup and repeating scoped diagnostics and the 6 Name Box tests.
Evidence: Pinned tabvwsh3.cxx SID_CURRENTCELL separates requested marks from SkipOverlapped cursor, tabview3.cxx MoveCursorRel uses that origin. Chrome verified direct and range addresses, AZ500 round trip, visibility and subsequent arrows. Mounted test confirms preserved D4:F7 bounds and skipping hidden E and row 5.
Scope: Existing Calc Name Box navigation. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed. Existing viewport following worked without modification.

---
id: "202612292226-FMCT8C"
title: "Audit Calc cell to formula line selection and focus transitions"
result_summary: "Reveal the end of long Calc drafts when focusing the formula bar"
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
  updated_at: "2026-12-29T22:26:48.818Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:31:11.481Z"
  updated_by: "CODER"
  note: "Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:31:12.002Z"
  updated_by: "EVALUATOR"
  note: "Reveal the end of long Calc drafts when focusing the formula bar"
  evaluated_sha: "34f96a6875eb36776b2d712f49f1c46ababf7cbc"
  blueprint_digest: "abbd888a1967730d5f29460711fd48b15c054adc6b3aca1612f74ce5a30a6bb6"
  evidence_refs:
    - ".agentplane/tasks/202612292226-FMCT8C/README.md"
    - ".agentplane/tasks/202612292226-FMCT8C/quality/20261229-223112002-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292226-FMCT8C/quality/20261229-223112002-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292226-FMCT8C/quality/20261229-223112002-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292226-FMCT8C/blueprint/resolved-snapshot.json"
    - "34f96a6875eb36776b2d712f49f1c46ababf7cbc"
  findings:
    - "Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "34f96a6875eb36776b2d712f49f1c46ababf7cbc"
  message: "🐛 FMCT8C code: Reveal the end of long Calc drafts when focusing the formula bar"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and test in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:26:49.179Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and test in Chrome."
  -
    type: "verify"
    at: "2026-12-29T22:31:11.481Z"
    author: "CODER"
    state: "ok"
    note: "Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:32:04.670Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:32:04.670Z"
doc_updated_by: "CODER"
description: "Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling."
sections:
  Summary: |-
    Audit Calc cell to formula line selection and focus transitions

    Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.
  Scope: |-
    - In scope: Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.
    - Out of scope: unrelated refactors not required for "Audit Calc cell to formula line selection and focus transitions".
  Plan: "Compare cell to input line selection and focus against pinned ScInputHandler. Reproduce differences in the Calc editing. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc editing unit tests and Calc editing Chrome scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:31:11.481Z — VERIFY — ok

    By: CODER

    Note: Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:31:10.836Z, excerpt_hash=sha256:b9edae5e87c0de3bffada0a28a12aa8a1060f1bf6dfa7fcbba7e556f9ed8161b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292226-FMCT8C/blueprint/resolved-snapshot.json
    - old_digest: abbd888a1967730d5f29460711fd48b15c054adc6b3aca1612f74ce5a30a6bb6
    - current_digest: abbd888a1967730d5f29460711fd48b15c054adc6b3aca1612f74ce5a30a6bb6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292226-FMCT8C

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292226-FMCT8C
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FMCT8C.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc input line focus"
    Result: fail before implementation. Ctrl+Shift+F2 left the last line 600 and 60 pixels below the visible input for multiline and wrapped text.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-page-cursor.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FMCT8C.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts xlsx-split-grid.spec.ts cell-selection.spec.ts -g "live draft|Formula bar|input line|top editor|worksheet limit|blank paragraphs|edit line boundaries|soft-wrapped|mirrors the cell cursor|edit caret"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScInputWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScInputWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScInputWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts
    Result: pass
    Evidence: Compared pinned inputwin.cxx SwitchToTextWin setting ESelection::AtEnd and StopEditEngine removing the previous edit view. Input handler UpdateActiveView keeps pTopView only during top editing. Checked real Chrome keyboard transitions and scroll offsets.
    Scope: Existing Calc formula bar and grid editing. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc cell to formula line selection and focus transitions

Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.

## Scope

- In scope: Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.
- Out of scope: unrelated refactors not required for "Audit Calc cell to formula line selection and focus transitions".

## Plan

Compare cell to input line selection and focus against pinned ScInputHandler. Reproduce differences in the Calc editing. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc editing unit tests and Calc editing Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:31:11.481Z — VERIFY — ok

By: CODER

Note: Passed 68 targeted Calc tests, 29 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:31:10.836Z, excerpt_hash=sha256:b9edae5e87c0de3bffada0a28a12aa8a1060f1bf6dfa7fcbba7e556f9ed8161b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292226-FMCT8C/blueprint/resolved-snapshot.json
- old_digest: abbd888a1967730d5f29460711fd48b15c054adc6b3aca1612f74ce5a30a6bb6
- current_digest: abbd888a1967730d5f29460711fd48b15c054adc6b3aca1612f74ce5a30a6bb6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292226-FMCT8C

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292226-FMCT8C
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.FMCT8C.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc input line focus"
Result: fail before implementation. Ctrl+Shift+F2 left the last line 600 and 60 pixels below the visible input for multiline and wrapped text.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-page-cursor.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.FMCT8C.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts xlsx-split-grid.spec.ts cell-selection.spec.ts -g "live draft|Formula bar|input line|top editor|worksheet limit|blank paragraphs|edit line boundaries|soft-wrapped|mirrors the cell cursor|edit caret"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScInputWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScInputWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScInputWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts
Result: pass
Evidence: Compared pinned inputwin.cxx SwitchToTextWin setting ESelection::AtEnd and StopEditEngine removing the previous edit view. Input handler UpdateActiveView keeps pTopView only during top editing. Checked real Chrome keyboard transitions and scroll offsets.
Scope: Existing Calc formula bar and grid editing. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

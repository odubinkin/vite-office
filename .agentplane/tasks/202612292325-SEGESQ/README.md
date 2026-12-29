---
id: "202612292325-SEGESQ"
title: "Align Calc visual line boundary navigation"
result_summary: "Respect visual line boundaries for Home and End in the Calc formula bar"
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
  updated_at: "2026-12-29T23:25:22.446Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T23:29:20.747Z"
  updated_by: "CODER"
  note: "Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T23:29:21.267Z"
  updated_by: "EVALUATOR"
  note: "Respect visual line boundaries for Home and End in the Calc formula bar"
  evaluated_sha: "a915ddd30deb87e23d4fda582203a3126915ed43"
  blueprint_digest: "2ffb2ae014255304e23411dde07686caae6f1c6aa8dcb5580f59ad78cbede95d"
  evidence_refs:
    - ".agentplane/tasks/202612292325-SEGESQ/README.md"
    - ".agentplane/tasks/202612292325-SEGESQ/quality/20261229-232921267-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292325-SEGESQ/quality/20261229-232921267-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292325-SEGESQ/quality/20261229-232921267-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292325-SEGESQ/blueprint/resolved-snapshot.json"
    - "a915ddd30deb87e23d4fda582203a3126915ed43"
  findings:
    - "Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a915ddd30deb87e23d4fda582203a3126915ed43"
  message: "🐛 SEGESQ code: Respect visual line boundaries for Home and End in the Calc formula bar"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce Calc line start and end navigation in both edit surfaces."
  -
    author: "CODER"
    body: "Verified: Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T23:25:22.806Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc line start and end navigation in both edit surfaces."
  -
    type: "verify"
    at: "2026-12-29T23:29:20.747Z"
    author: "CODER"
    state: "ok"
    note: "Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T23:30:26.263Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T23:30:26.264Z"
doc_updated_by: "CODER"
description: "Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests."
sections:
  Summary: |-
    Align Calc visual line boundary navigation

    Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.
  Scope: |-
    - In scope: Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc visual line boundary navigation".
  Plan: "Compare existing Calc draft Home and End commands with pinned ImpEditEngine. Reproduce and correct line boundaries with automatic wrapping and explicit paragraphs. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine line boundaries. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T23:29:20.747Z — VERIFY — ok

    By: CODER

    Note: Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:29:20.093Z, excerpt_hash=sha256:7cb0f7b155c2d27d5ca9b6517d386c349a33af7c6c851ff4ab241bae507fd181

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292325-SEGESQ/blueprint/resolved-snapshot.json
    - old_digest: 2ffb2ae014255304e23411dde07686caae6f1c6aa8dcb5580f59ad78cbede95d
    - current_digest: 2ffb2ae014255304e23411dde07686caae6f1c6aa8dcb5580f59ad78cbede95d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292325-SEGESQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292325-SEGESQ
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SEGESQ.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc input line boundaries"
    Result: fail before implementation. Both expanded and compact input lines selected to offset 253 rather than 71 after Ctrl+Home then Shift+End. All three cases passed after implementation, including an unspaced emoji run.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SEGESQ.config.ts --workers=2 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts -g "EditEngine character travel|EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
    Result: pass
    Evidence: Pinned editeng/source/editeng/impedit2.cxx MoveCursor, CursorStartOfLine and CursorEndOfLine use the line containing the moving endpoint and step back over a single space only for automatic wraps. Checked reverse selection, paragraph-end spaces, blank final paragraph, soft wrap boundaries, in-cell travel and formula-line scrolling.
    Scope: Existing Home and End key handling in Calc. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc visual line boundary navigation

Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.

## Scope

- In scope: Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc visual line boundary navigation".

## Plan

Compare existing Calc draft Home and End commands with pinned ImpEditEngine. Reproduce and correct line boundaries with automatic wrapping and explicit paragraphs. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine line boundaries. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T23:29:20.747Z — VERIFY — ok

By: CODER

Note: Passed 56 targeted Calc unit tests, 48 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T23:29:20.093Z, excerpt_hash=sha256:7cb0f7b155c2d27d5ca9b6517d386c349a33af7c6c851ff4ab241bae507fd181

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292325-SEGESQ/blueprint/resolved-snapshot.json
- old_digest: 2ffb2ae014255304e23411dde07686caae6f1c6aa8dcb5580f59ad78cbede95d
- current_digest: 2ffb2ae014255304e23411dde07686caae6f1c6aa8dcb5580f59ad78cbede95d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292325-SEGESQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292325-SEGESQ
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.SEGESQ.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc input line boundaries"
Result: fail before implementation. Both expanded and compact input lines selected to offset 253 rather than 71 after Ctrl+Home then Shift+End. All three cases passed after implementation, including an unspaced emoji run.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-edit-font.test.tsx calc-cell-clipboard.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.SEGESQ.config.ts --workers=2 --timeout=45000 cell-selection.spec.ts formula-bar-resize.spec.ts -g "EditEngine character travel|EditEngine vertical travel|EditEngine word|edit line boundaries|top editor|blank paragraphs|input line|Formula bar|soft-wrapped|edit caret|AutoInput prefix|second line|input and reverse|original input column"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/formula-bar-resize.spec.ts
Result: pass
Evidence: Pinned editeng/source/editeng/impedit2.cxx MoveCursor, CursorStartOfLine and CursorEndOfLine use the line containing the moving endpoint and step back over a single space only for automatic wraps. Checked reverse selection, paragraph-end spaces, blank final paragraph, soft wrap boundaries, in-cell travel and formula-line scrolling.
Scope: Existing Home and End key handling in Calc. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

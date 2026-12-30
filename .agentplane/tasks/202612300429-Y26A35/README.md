---
id: "202612300429-Y26A35"
title: "Align Writer row pagination command viewport behavior"
result_summary: "Reveal mixed Writer table selections after changing row splitting"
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
  updated_at: "2026-12-30T04:30:00.052Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:33:05.782Z"
  updated_by: "CODER"
  note: "Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:33:06.327Z"
  updated_by: "EVALUATOR"
  note: "Reveal mixed Writer table selections after changing row splitting"
  evaluated_sha: "48e6eeed929dedfc9f021bb9621c03f9f97659ad"
  blueprint_digest: "e9d691d57ee708797e9233b3ce72534b25173ee526c641ffa0299c75a09579bb"
  evidence_refs:
    - ".agentplane/tasks/202612300429-Y26A35/README.md"
    - ".agentplane/tasks/202612300429-Y26A35/quality/20261230-043306327-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300429-Y26A35/quality/20261230-043306327-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300429-Y26A35/quality/20261230-043306327-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300429-Y26A35/blueprint/resolved-snapshot.json"
    - "48e6eeed929dedfc9f021bb9621c03f9f97659ad"
  findings:
    - "Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "48e6eeed929dedfc9f021bb9621c03f9f97659ad"
  message: "🐛 Y26A35 code: Reveal mixed Writer table selections after changing row splitting"
comments:
  -
    author: "CODER"
    body: "Start: Check Writer row pagination changes and history on later pages."
  -
    author: "CODER"
    body: "Verified: Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:30:00.434Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer row pagination changes and history on later pages."
  -
    type: "verify"
    at: "2026-12-30T04:33:05.782Z"
    author: "CODER"
    state: "ok"
    note: "Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:34:13.786Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:34:13.787Z"
doc_updated_by: "CODER"
description: "Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history."
sections:
  Summary: |-
    Align Writer row pagination command viewport behavior

    Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.
  Scope: |-
    - In scope: Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.
    - Out of scope: unrelated refactors not required for "Align Writer row pagination command viewport behavior".
  Plan: "Compare row split and repeating header command paths with upstream. Reproduce viewport mismatches and correct command and history behavior."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table pagination tests and Chrome pagination scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:33:05.782Z — VERIFY — ok

    By: CODER

    Note: Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:33:05.102Z, excerpt_hash=sha256:df5ec3ee93616c051b1f306d4fb12190e749a3be1349957ed4ac9b272b61d59a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300429-Y26A35/blueprint/resolved-snapshot.json
    - old_digest: e9d691d57ee708797e9233b3ce72534b25173ee526c641ffa0299c75a09579bb
    - current_digest: e9d691d57ee708797e9233b3ce72534b25173ee526c641ffa0299c75a09579bb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300429-Y26A35

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300429-Y26A35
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y26A35.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "pagination command"
    Result: pass before fix for single row splitting and repeating headings with history.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y26A35.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "mixed row pagination"
    Result: fail before fix for column and whole table. Viewport ratio zero after applying to a mixed selection. Adjusted an independent menu expectation to match the binary checked presentation on undo.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y26A35.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "pagination command|mixed row pagination"
    Command: cd apps/office && npm run test:writer -- native-row-split-core-items.test native-row-split-dialog-input.test native-table-text-flow-split.test native-table-headline-counter.test native-table-attribute-headline.test native-table-flow-controls.test native-headline-selection.test native-table-property-output.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts
    Result: pass. 4 Chrome scenarios, 120 tests in 15 Writer files. No static diagnostics.
    Evidence: Pinned sw/source/core/frmedt/fetab.cxx SetRowSplit and SetRowsToRepeat call EndAllActionAndCall. sw/source/uibase/shells/tabsh.cxx applies true to mixed rows. The first row can retain its value, so the active cell snapshot alone cannot request cursor reveal. RunTableFormatCommand now covers the operation and history.
    Scope: Existing Writer pagination commands, no change to repeating headers. Compared pinned sources without desktop execution. Temporary config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer row pagination command viewport behavior

Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.

## Scope

- In scope: Compare connected row split and repeating heading commands with pinned Writer and correct confirmed cursor reveal differences including history.
- Out of scope: unrelated refactors not required for "Align Writer row pagination command viewport behavior".

## Plan

Compare row split and repeating header command paths with upstream. Reproduce viewport mismatches and correct command and history behavior.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table pagination tests and Chrome pagination scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:33:05.782Z — VERIFY — ok

By: CODER

Note: Passed 4 targeted Chrome scenarios, 120 Writer tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:33:05.102Z, excerpt_hash=sha256:df5ec3ee93616c051b1f306d4fb12190e749a3be1349957ed4ac9b272b61d59a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300429-Y26A35/blueprint/resolved-snapshot.json
- old_digest: e9d691d57ee708797e9233b3ce72534b25173ee526c641ffa0299c75a09579bb
- current_digest: e9d691d57ee708797e9233b3ce72534b25173ee526c641ffa0299c75a09579bb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300429-Y26A35

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300429-Y26A35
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.Y26A35.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "pagination command"
Result: pass before fix for single row splitting and repeating headings with history.
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y26A35.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "mixed row pagination"
Result: fail before fix for column and whole table. Viewport ratio zero after applying to a mixed selection. Adjusted an independent menu expectation to match the binary checked presentation on undo.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y26A35.config.ts --project writer --workers=1 --timeout=30000 writer-viewport.spec.ts -g "pagination command|mixed row pagination"
Command: cd apps/office && npm run test:writer -- native-row-split-core-items.test native-row-split-dialog-input.test native-table-text-flow-split.test native-table-headline-counter.test native-table-attribute-headline.test native-table-flow-controls.test native-headline-selection.test native-table-property-output.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/source/core/frmedt/fetab.ts
Result: pass. 4 Chrome scenarios, 120 tests in 15 Writer files. No static diagnostics.
Evidence: Pinned sw/source/core/frmedt/fetab.cxx SetRowSplit and SetRowsToRepeat call EndAllActionAndCall. sw/source/uibase/shells/tabsh.cxx applies true to mixed rows. The first row can retain its value, so the active cell snapshot alone cannot request cursor reveal. RunTableFormatCommand now covers the operation and history.
Scope: Existing Writer pagination commands, no change to repeating headers. Compared pinned sources without desktop execution. Temporary config copied from .agentplane/tmp/playwright.local.config.ts and removed.

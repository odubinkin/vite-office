---
id: "202612300811-8EXF3D"
title: "Retain Writer table and page travel across modifier keys"
result_summary: "Keep Writer table and page travel across modifier presses"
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
  updated_at: "2026-12-30T08:12:08.914Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:16:34.057Z"
  updated_by: "CODER"
  note: "Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:16:34.588Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer table and page travel across modifier presses"
  evaluated_sha: "9801e2554b7d516567665ddfa75224e5373c0f2e"
  blueprint_digest: "477bd8d87c769266367ad402c6dde46a96e2b8ce8e83efe7ab9ec6fd9cc098bd"
  evidence_refs:
    - ".agentplane/tasks/202612300811-8EXF3D/README.md"
    - ".agentplane/tasks/202612300811-8EXF3D/quality/20261230-081634588-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300811-8EXF3D/quality/20261230-081634588-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300811-8EXF3D/quality/20261230-081634588-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300811-8EXF3D/blueprint/resolved-snapshot.json"
    - "9801e2554b7d516567665ddfa75224e5373c0f2e"
  findings:
    - "Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "9801e2554b7d516567665ddfa75224e5373c0f2e"
  message: "🐛 8EXF3D code: Keep Writer table and page travel across modifier presses"
comments:
  -
    author: "CODER"
    body: "Start: Compare VCL modifier handling and reproduce inline position loss using the existing Writer table and page scenarios."
  -
    author: "CODER"
    body: "Verified: Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:12:09.284Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare VCL modifier handling and reproduce inline position loss using the existing Writer table and page scenarios."
  -
    type: "verify"
    at: "2026-12-30T08:16:34.057Z"
    author: "CODER"
    state: "ok"
    note: "Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:17:28.462Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:17:28.463Z"
doc_updated_by: "CODER"
description: "Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts."
sections:
  Summary: |-
    Retain Writer table and page travel across modifier keys

    Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.
  Scope: |-
    - In scope: Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.
    - Out of scope: unrelated refactors not required for "Retain Writer table and page travel across modifier keys".
  Plan: "Reproduce lost inline position through short text and navigation stack invalidation. Keep standalone modifier changes outside Writer editing key dispatch per VCL and verify real combinations still work."
  Verify Steps: "Compare VCL KeyModChange and Writer command handling. Verify table crossing, retained position, page reversal and actual command dispatch in Chrome and targeted Writer edit window tests. Run build, scoped TS, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:16:34.057Z — VERIFY — ok

    By: CODER

    Note: Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:16:33.375Z, excerpt_hash=sha256:3d76f544ba511f9482e4fac534ea108eb279affdc2865b3f33028fe1668bd972

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300811-8EXF3D/blueprint/resolved-snapshot.json
    - old_digest: 477bd8d87c769266367ad402c6dde46a96e2b8ce8e83efe7ab9ec6fd9cc098bd
    - current_digest: 477bd8d87c769266367ad402c6dde46a96e2b8ce8e83efe7ab9ec6fd9cc098bd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300811-8EXF3D

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300811-8EXF3D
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
    Evidence: VCL winproc.cxx ImplHandleSalKeyMod, Writer edtwin.cxx ModKeyChange and wrtsh/move.cxx PushCursor and PopCursor. Reviewed pinned sources without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8EXF3D.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8EXF3D.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "vertical travel preserves the inline|screen travel follows"
    Command: cd apps/office && npm run test:writer -- browser-writer-edit-window.test native-table-traversal.test --maxWorkers=1 --testTimeout=120000
    Result: failed before implementation. A bare Control key reduced the inline destination from 5 to 1 and page return from 15 to 2. Four modifier keys reset the pending list edit.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8EXF3D.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "vertical travel|screen travel|body line travel|Shift arrows|paragraph arrows|word travel|physical page shortcut|table metric keys"
    Command: cd apps/office && npm run test:writer -- browser-writer-edit-window.test native-table-traversal.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.test.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.test.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Preserved table coordinates across Control and Meta and exact page reversal through short lines. Real arrow combinations and boundary resets covered. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Retain Writer table and page travel across modifier keys

Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.

## Scope

- In scope: Compare Writer vertical travel and reversible screen travel with VCL modifier events. Preserve cursor travel across standalone modifier presses without changing command shortcuts.
- Out of scope: unrelated refactors not required for "Retain Writer table and page travel across modifier keys".

## Plan

Reproduce lost inline position through short text and navigation stack invalidation. Keep standalone modifier changes outside Writer editing key dispatch per VCL and verify real combinations still work.

## Verify Steps

Compare VCL KeyModChange and Writer command handling. Verify table crossing, retained position, page reversal and actual command dispatch in Chrome and targeted Writer edit window tests. Run build, scoped TS, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:16:34.057Z — VERIFY — ok

By: CODER

Note: Passed 36 Writer unit tests, 33 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:16:33.375Z, excerpt_hash=sha256:3d76f544ba511f9482e4fac534ea108eb279affdc2865b3f33028fe1668bd972

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300811-8EXF3D/blueprint/resolved-snapshot.json
- old_digest: 477bd8d87c769266367ad402c6dde46a96e2b8ce8e83efe7ab9ec6fd9cc098bd
- current_digest: 477bd8d87c769266367ad402c6dde46a96e2b8ce8e83efe7ab9ec6fd9cc098bd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300811-8EXF3D

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300811-8EXF3D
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

Evidence: VCL winproc.cxx ImplHandleSalKeyMod, Writer edtwin.cxx ModKeyChange and wrtsh/move.cxx PushCursor and PopCursor. Reviewed pinned sources without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8EXF3D.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.8EXF3D.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "vertical travel preserves the inline|screen travel follows"
Command: cd apps/office && npm run test:writer -- browser-writer-edit-window.test native-table-traversal.test --maxWorkers=1 --testTimeout=120000
Result: failed before implementation. A bare Control key reduced the inline destination from 5 to 1 and page return from 15 to 2. Four modifier keys reset the pending list edit.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.8EXF3D.config.ts --project writer --workers=1 --timeout=120000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "vertical travel|screen travel|body line travel|Shift arrows|paragraph arrows|word travel|physical page shortcut|table metric keys"
Command: cd apps/office && npm run test:writer -- browser-writer-edit-window.test native-table-traversal.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.test.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.test.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Preserved table coordinates across Control and Meta and exact page reversal through short lines. Real arrow combinations and boundary resets covered. Temporary Chrome config removed.

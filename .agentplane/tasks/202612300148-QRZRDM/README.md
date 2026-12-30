---
id: "202612300148-QRZRDM"
title: "Audit Writer viewport stability after edits on later pages"
result_summary: "Reveal the active end of multi-page Writer search matches"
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
  updated_at: "2026-12-30T01:48:34.743Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:52:15.834Z"
  updated_by: "CODER"
  note: "Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:52:16.357Z"
  updated_by: "EVALUATOR"
  note: "Reveal the active end of multi-page Writer search matches"
  evaluated_sha: "cac87a57934a55bbffdc893bd1d151a4aee77ea8"
  blueprint_digest: "9090572b4bde005a9a01f8f4e7d6e775a6dbec685a9e62fd7747cb2448dd4e32"
  evidence_refs:
    - ".agentplane/tasks/202612300148-QRZRDM/README.md"
    - ".agentplane/tasks/202612300148-QRZRDM/quality/20261230-015216357-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300148-QRZRDM/quality/20261230-015216357-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300148-QRZRDM/quality/20261230-015216357-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300148-QRZRDM/blueprint/resolved-snapshot.json"
    - "cac87a57934a55bbffdc893bd1d151a4aee77ea8"
  findings:
    - "Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "cac87a57934a55bbffdc893bd1d151a4aee77ea8"
  message: "🐛 QRZRDM code: Reveal the active end of multi-page Writer search matches"
comments:
  -
    author: "CODER"
    body: "Start: Audit Writer edit and focus restoration on later pages."
  -
    author: "CODER"
    body: "Verified: Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:48:35.105Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Writer edit and focus restoration on later pages."
  -
    type: "verify"
    at: "2026-12-30T01:52:15.834Z"
    author: "CODER"
    state: "ok"
    note: "Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:53:20.882Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:53:20.883Z"
doc_updated_by: "CODER"
description: "Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage."
sections:
  Summary: |-
    Audit Writer viewport stability after edits on later pages

    Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.
  Scope: |-
    - In scope: Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport stability after edits on later pages".
  Plan: "Inspect Writer focus restoration paths and upstream cursor visibility. Exercise edits and dialog returns on later pages, fix verified scroll jumps and preserve intentional cursor moves."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer unit tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:52:15.834Z — VERIFY — ok

    By: CODER

    Note: Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:52:15.135Z, excerpt_hash=sha256:5995db975c5beb03985dcac8f8079fbf23818084b464172395bfd6ba4fe9c607

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300148-QRZRDM/blueprint/resolved-snapshot.json
    - old_digest: 9090572b4bde005a9a01f8f4e7d6e775a6dbec685a9e62fd7747cb2448dd4e32
    - current_digest: 9090572b4bde005a9a01f8f4e7d6e775a6dbec685a9e62fd7747cb2448dd4e32
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300148-QRZRDM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300148-QRZRDM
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QRZRDM.config.ts --project writer --workers=1 --timeout=45000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "long Find match"
    Result: fail before fix. Last match line was at y=2483.5 with canvas bottom 498 and scrollTop 128.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QRZRDM.config.ts --project writer --workers=1 --timeout=45000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "long Find match|distant Find|distant matches|Replace All keeps|editing and formatting|document shortcuts|Find toolbar keeps"
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal WriterSearch.test WriterSearchRedlines --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-search-toolbar.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-search-toolbar.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-search-toolbar.spec.ts
    Result: pass. Unit environment reports unavailable canvas getContext. Geometry verified in Chrome.
    Evidence: findtxt.cxx sets the point at match end and exchanges it for backward search. SwCursorShell UpdateCursor and MakeSelVisible in crsrsh.cxx follow the character rectangle. Verified forward, backward and forward over a wrapped multi-page match, retained query focus, closing and editing on the final page. Checked ordinary search, Replace All, formatting, document shortcuts.
    Scope: Writer Find viewport only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer viewport stability after edits on later pages

Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.

## Scope

- In scope: Compare connected Writer editor focus, scrolling and caret restoration on multi-page edits with pinned Writer, fix confirmed jumps and add regression coverage.
- Out of scope: unrelated refactors not required for "Audit Writer viewport stability after edits on later pages".

## Plan

Inspect Writer focus restoration paths and upstream cursor visibility. Exercise edits and dialog returns on later pages, fix verified scroll jumps and preserve intentional cursor moves.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer unit tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:52:15.834Z — VERIFY — ok

By: CODER

Note: Passed 37 targeted Writer tests, seven Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:52:15.135Z, excerpt_hash=sha256:5995db975c5beb03985dcac8f8079fbf23818084b464172395bfd6ba4fe9c607

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300148-QRZRDM/blueprint/resolved-snapshot.json
- old_digest: 9090572b4bde005a9a01f8f4e7d6e775a6dbec685a9e62fd7747cb2448dd4e32
- current_digest: 9090572b4bde005a9a01f8f4e7d6e775a6dbec685a9e62fd7747cb2448dd4e32
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300148-QRZRDM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300148-QRZRDM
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.QRZRDM.config.ts --project writer --workers=1 --timeout=45000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "long Find match"
Result: fail before fix. Last match line was at y=2483.5 with canvas bottom 498 and scrollTop 128.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.QRZRDM.config.ts --project writer --workers=1 --timeout=45000 writer-search-toolbar.spec.ts writer-viewport.spec.ts -g "long Find match|distant Find|distant matches|Replace All keeps|editing and formatting|document shortcuts|Find toolbar keeps"
Command: cd apps/office && npm run test:writer -- writer-cursor-reveal WriterSearch.test WriterSearchRedlines --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-search-toolbar.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-search-toolbar.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-search-toolbar.spec.ts
Result: pass. Unit environment reports unavailable canvas getContext. Geometry verified in Chrome.
Evidence: findtxt.cxx sets the point at match end and exchanges it for backward search. SwCursorShell UpdateCursor and MakeSelVisible in crsrsh.cxx follow the character rectangle. Verified forward, backward and forward over a wrapped multi-page match, retained query focus, closing and editing on the final page. Checked ordinary search, Replace All, formatting, document shortcuts.
Scope: Writer Find viewport only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

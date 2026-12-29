---
id: "202612291931-XG4SK3"
title: "Review Writer viewport when resizing table rows and columns"
result_summary: "Reveal the Writer caret at keyboard table sizing limits"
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
  updated_at: "2026-12-29T19:33:01.148Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:38:07.128Z"
  updated_by: "CODER"
  note: "Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:38:07.647Z"
  updated_by: "EVALUATOR"
  note: "Reveal the Writer caret at keyboard table sizing limits"
  evaluated_sha: "781f17d6e479eded3a38a1a59de69358d3ed02c5"
  blueprint_digest: "1f04c4affef9aa55d98d650ad2119ce5290fa7f298d904036e0b0347e895b3f8"
  evidence_refs:
    - ".agentplane/tasks/202612291931-XG4SK3/README.md"
    - ".agentplane/tasks/202612291931-XG4SK3/quality/20261229-193807647-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291931-XG4SK3/quality/20261229-193807647-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291931-XG4SK3/quality/20261229-193807647-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291931-XG4SK3/blueprint/resolved-snapshot.json"
    - "781f17d6e479eded3a38a1a59de69358d3ed02c5"
  findings:
    - "Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "781f17d6e479eded3a38a1a59de69358d3ed02c5"
  message: "🐛 XG4SK3 code: Reveal the Writer caret at keyboard table sizing limits"
comments:
  -
    author: "CODER"
    body: "Start: Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries."
  -
    author: "CODER"
    body: "Verified: Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:33:01.503Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries."
  -
    type: "verify"
    at: "2026-12-29T19:38:07.128Z"
    author: "CODER"
    state: "ok"
    note: "Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:38:59.143Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:38:59.143Z"
doc_updated_by: "CODER"
description: "Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior."
sections:
  Summary: |-
    Review Writer viewport when resizing table rows and columns

    Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.
  Scope: |-
    - In scope: Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.
    - Out of scope: unrelated refactors not required for "Review Writer viewport when resizing table rows and columns".
  Plan: "Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries."
  Verify Steps: "Compare pinned SwEditWin keyboard sizing, SetColRowWidthHeight and EndAllActionAndCall with the browser route. Run focused Chrome checks for sizing limits, successful changes, dialogs, history and drag behavior. Run targeted Writer command tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:38:07.128Z — VERIFY — ok

    By: CODER

    Note: Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:38:06.489Z, excerpt_hash=sha256:78537fa378039f96940e8a18fcfd3b15a184e04adee67f9142e79aeb48ba8fb7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291931-XG4SK3/blueprint/resolved-snapshot.json
    - old_digest: 1f04c4affef9aa55d98d650ad2119ce5290fa7f298d904036e0b0347e895b3f8
    - current_digest: 1f04c4affef9aa55d98d650ad2119ce5290fa7f298d904036e0b0347e895b3f8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291931-XG4SK3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291931-XG4SK3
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XG4SK3.config.ts --workers=1 writer-table-travel.spec.ts writer-table-navigation.spec.ts --timeout=35000 -g "keyboard sizing limit"
    Result: failed before implementation and with the host-only focus guard. Passed both directions after admitting the active Writer paragraph in the current editing host.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-pointer.test.ts native-table-row-drag.test.ts writer-geometry.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XG4SK3.config.ts --workers=1 writer-viewport.spec.ts writer-table-travel.spec.ts writer-table-navigation.spec.ts --timeout=35000 -g "adding a comment to a long paragraph|stationary cell after number formatting|keyboard sizing limit|reveals the current cell after|keyboard resizing|captured row drag|stationary row drag|rotated shortcuts"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
    Result: pass
    Evidence: Pinned edtwin.cxx, fetab.cxx SetColRowWidthHeight, fews.cxx EndAllActionAndCall and crsrsh.cxx EndAction request cursor visibility even when ndtbl.cxx records no size change. Verified a minimum row and outer cell edge, stable caret and empty undo history, genuine changes and history, dialogs, comments and drags.
    Scope: Existing Writer sizing shortcuts and focused paragraph reveal. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Review Writer viewport when resizing table rows and columns

Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.

## Scope

- In scope: Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.
- Out of scope: unrelated refactors not required for "Review Writer viewport when resizing table rows and columns".

## Plan

Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries.

## Verify Steps

Compare pinned SwEditWin keyboard sizing, SetColRowWidthHeight and EndAllActionAndCall with the browser route. Run focused Chrome checks for sizing limits, successful changes, dialogs, history and drag behavior. Run targeted Writer command tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:38:07.128Z — VERIFY — ok

By: CODER

Note: Passed 52 targeted tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:38:06.489Z, excerpt_hash=sha256:78537fa378039f96940e8a18fcfd3b15a184e04adee67f9142e79aeb48ba8fb7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291931-XG4SK3/blueprint/resolved-snapshot.json
- old_digest: 1f04c4affef9aa55d98d650ad2119ce5290fa7f298d904036e0b0347e895b3f8
- current_digest: 1f04c4affef9aa55d98d650ad2119ce5290fa7f298d904036e0b0347e895b3f8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291931-XG4SK3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291931-XG4SK3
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.XG4SK3.config.ts --workers=1 writer-table-travel.spec.ts writer-table-navigation.spec.ts --timeout=35000 -g "keyboard sizing limit"
Result: failed before implementation and with the host-only focus guard. Passed both directions after admitting the active Writer paragraph in the current editing host.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-pointer.test.ts native-table-row-drag.test.ts writer-geometry.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.XG4SK3.config.ts --workers=1 writer-viewport.spec.ts writer-table-travel.spec.ts writer-table-navigation.spec.ts --timeout=35000 -g "adding a comment to a long paragraph|stationary cell after number formatting|keyboard sizing limit|reveals the current cell after|keyboard resizing|captured row drag|stationary row drag|rotated shortcuts"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
Result: pass
Evidence: Pinned edtwin.cxx, fetab.cxx SetColRowWidthHeight, fews.cxx EndAllActionAndCall and crsrsh.cxx EndAction request cursor visibility even when ndtbl.cxx records no size change. Verified a minimum row and outer cell edge, stable caret and empty undo history, genuine changes and history, dialogs, comments and drags.
Scope: Existing Writer sizing shortcuts and focused paragraph reveal. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

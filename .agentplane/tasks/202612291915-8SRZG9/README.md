---
id: "202612291915-8SRZG9"
title: "Align Writer modified Shift arrow movement through table paragraphs"
result_summary: "Keep Writer word movement in the logical row across vertical merges"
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
  updated_at: "2026-12-29T19:16:25.894Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:18:54.524Z"
  updated_by: "CODER"
  note: "Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:18:55.037Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer word movement in the logical row across vertical merges"
  evaluated_sha: "ba2f2b71cd839c0f207ed78440796fb938a5acab"
  blueprint_digest: "cd882ed1c063f49e7fdaba0a9497f225c027a76a2f34d314af942d305cd5c024"
  evidence_refs:
    - ".agentplane/tasks/202612291915-8SRZG9/README.md"
    - ".agentplane/tasks/202612291915-8SRZG9/quality/20261229-191855037-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291915-8SRZG9/quality/20261229-191855037-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291915-8SRZG9/quality/20261229-191855037-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291915-8SRZG9/blueprint/resolved-snapshot.json"
    - "ba2f2b71cd839c0f207ed78440796fb938a5acab"
  findings:
    - "Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "ba2f2b71cd839c0f207ed78440796fb938a5acab"
  message: "🐛 8SRZG9 code: Keep Writer word movement in the logical row across vertical merges"
comments:
  -
    author: "CODER"
    body: "Start: Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection."
  -
    author: "CODER"
    body: "Verified: Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:16:26.251Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection."
  -
    type: "verify"
    at: "2026-12-29T19:18:54.524Z"
    author: "CODER"
    state: "ok"
    note: "Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:20:00.869Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:20:00.870Z"
doc_updated_by: "CODER"
description: "Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation."
sections:
  Summary: |-
    Align Writer modified Shift arrow movement through table paragraphs

    Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.
  Scope: |-
    - In scope: Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.
    - Out of scope: unrelated refactors not required for "Align Writer modified Shift arrow movement through table paragraphs".
  Plan: "Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection."
  Verify Steps: "Compare pinned SwWrtShell NxtWrd and PrvWrd with SwCursor LeftRight. Test Ctrl and Ctrl Shift word travel through vertical merges, empty cells, reversal, ordinary arrows and Tab in Chrome. Run targeted Writer cursor and geometry tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:18:54.524Z — VERIFY — ok

    By: CODER

    Note: Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:18:53.885Z, excerpt_hash=sha256:f5b3c2dc2931bc367bbc4771b611f352afb372b4b0b8674d6791f9dbc013ec8b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291915-8SRZG9/blueprint/resolved-snapshot.json
    - old_digest: cd882ed1c063f49e7fdaba0a9497f225c027a76a2f34d314af942d305cd5c024
    - current_digest: cd882ed1c063f49e7fdaba0a9497f225c027a76a2f34d314af942d305cd5c024
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291915-8SRZG9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291915-8SRZG9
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8SRZG9.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "word arrows"
    Result: fail before implementation, populated merged cell skipped to Right2 instead of Alpha beta. Empty cell passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-table-traversal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8SRZG9.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "word arrows|horizontal arrows resume|crosses a merged column|modified arrows|word travel reaches|Shift arrows extend"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
    Result: pass
    Evidence: Pinned wrtsh4.cxx NxtWrd_ and PrvWrd_ cross paragraph edges via LeftRight in swcrsr.cxx. Verified both word directions, skipped empty masters, Ctrl Shift selection, character arrows, Tab and directional variants. Model tests check transient row projection leaves the active cursor unchanged.
    Scope: Existing Writer horizontal motion through covered rows. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer modified Shift arrow movement through table paragraphs

Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.

## Scope

- In scope: Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.
- Out of scope: unrelated refactors not required for "Align Writer modified Shift arrow movement through table paragraphs".

## Plan

Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection.

## Verify Steps

Compare pinned SwWrtShell NxtWrd and PrvWrd with SwCursor LeftRight. Test Ctrl and Ctrl Shift word travel through vertical merges, empty cells, reversal, ordinary arrows and Tab in Chrome. Run targeted Writer cursor and geometry tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:18:54.524Z — VERIFY — ok

By: CODER

Note: Passed 31 targeted tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:18:53.885Z, excerpt_hash=sha256:f5b3c2dc2931bc367bbc4771b611f352afb372b4b0b8674d6791f9dbc013ec8b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291915-8SRZG9/blueprint/resolved-snapshot.json
- old_digest: cd882ed1c063f49e7fdaba0a9497f225c027a76a2f34d314af942d305cd5c024
- current_digest: cd882ed1c063f49e7fdaba0a9497f225c027a76a2f34d314af942d305cd5c024
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291915-8SRZG9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291915-8SRZG9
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.8SRZG9.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "word arrows"
Result: fail before implementation, populated merged cell skipped to Right2 instead of Alpha beta. Empty cell passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-table-traversal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.8SRZG9.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "word arrows|horizontal arrows resume|crosses a merged column|modified arrows|word travel reaches|Shift arrows extend"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
Result: pass
Evidence: Pinned wrtsh4.cxx NxtWrd_ and PrvWrd_ cross paragraph edges via LeftRight in swcrsr.cxx. Verified both word directions, skipped empty masters, Ctrl Shift selection, character arrows, Tab and directional variants. Model tests check transient row projection leaves the active cursor unchanged.
Scope: Existing Writer horizontal motion through covered rows. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

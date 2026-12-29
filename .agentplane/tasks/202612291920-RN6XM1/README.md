---
id: "202612291920-RN6XM1"
title: "Check Writer paragraph boundaries in vertically merged table cells"
result_summary: "Enter the first paragraph after skipping covered Writer table cells"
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
  updated_at: "2026-12-29T19:21:02.201Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:24:30.447Z"
  updated_by: "CODER"
  note: "Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:24:30.984Z"
  updated_by: "EVALUATOR"
  note: "Enter the first paragraph after skipping covered Writer table cells"
  evaluated_sha: "95a0ae8f46b7c1c3d6ede4d6d29e5a0c8edffdb6"
  blueprint_digest: "4d4686e672a71f2b56708fa4ec39719c6f96a35ba5898cc81329acf21df85d35"
  evidence_refs:
    - ".agentplane/tasks/202612291920-RN6XM1/README.md"
    - ".agentplane/tasks/202612291920-RN6XM1/quality/20261229-192430984-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291920-RN6XM1/quality/20261229-192430984-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291920-RN6XM1/quality/20261229-192430984-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291920-RN6XM1/blueprint/resolved-snapshot.json"
    - "95a0ae8f46b7c1c3d6ede4d6d29e5a0c8edffdb6"
  findings:
    - "Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "95a0ae8f46b7c1c3d6ede4d6d29e5a0c8edffdb6"
  message: "🐛 RN6XM1 code: Enter the first paragraph after skipping covered Writer table cells"
comments:
  -
    author: "CODER"
    body: "Start: Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells."
  -
    author: "CODER"
    body: "Verified: Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:21:02.557Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells."
  -
    type: "verify"
    at: "2026-12-29T19:24:30.447Z"
    author: "CODER"
    state: "ok"
    note: "Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:25:37.520Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:25:37.521Z"
doc_updated_by: "CODER"
description: "Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome."
sections:
  Summary: |-
    Check Writer paragraph boundaries in vertically merged table cells

    Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.
  Scope: |-
    - In scope: Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.
    - Out of scope: unrelated refactors not required for "Check Writer paragraph boundaries in vertically merged table cells".
  Plan: "Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells."
  Verify Steps: "Compare pinned MovePara, GoCurrPara and IsInProtectTable with the existing geometry path. Test backward and forward selection endpoints across covered rows and ordinary paragraph steps. Run targeted Writer cursor and geometry tests, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:24:30.447Z — VERIFY — ok

    By: CODER

    Note: Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:24:29.801Z, excerpt_hash=sha256:dc47f574de89ee22477c09a78db5d7cbe14f28e3d5fee4ab9cfa7df2305e91b5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291920-RN6XM1/blueprint/resolved-snapshot.json
    - old_digest: 4d4686e672a71f2b56708fa4ec39719c6f96a35ba5898cc81329acf21df85d35
    - current_digest: 4d4686e672a71f2b56708fa4ec39719c6f96a35ba5898cc81329acf21df85d35
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291920-RN6XM1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291920-RN6XM1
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.RN6XM1.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "paragraph arrows"
    Result: failed before implementation, Second instead of First. Initial helper returned early, corrected after lint and browser feedback. Both focused scenarios passed on the final build.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-table-traversal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.RN6XM1.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "word arrows|horizontal arrows resume|crosses a merged column|modified arrows|word travel reaches|Shift arrows extend"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
    Result: pass
    Evidence: Compared pinned swcrsr.cxx MovePara and IsInProtectTable with pam.cxx GoCurrPara. Verified entry at offset zero after covered cells in both directions, Shift selection, multi-paragraph and paginated travel, and ordinary movement across merged cells.
    Scope: Existing Writer paragraph navigation. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Check Writer paragraph boundaries in vertically merged table cells

Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.

## Scope

- In scope: Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.
- Out of scope: unrelated refactors not required for "Check Writer paragraph boundaries in vertically merged table cells".

## Plan

Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells.

## Verify Steps

Compare pinned MovePara, GoCurrPara and IsInProtectTable with the existing geometry path. Test backward and forward selection endpoints across covered rows and ordinary paragraph steps. Run targeted Writer cursor and geometry tests, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:24:30.447Z — VERIFY — ok

By: CODER

Note: Passed 32 targeted tests, 14 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:24:29.801Z, excerpt_hash=sha256:dc47f574de89ee22477c09a78db5d7cbe14f28e3d5fee4ab9cfa7df2305e91b5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291920-RN6XM1/blueprint/resolved-snapshot.json
- old_digest: 4d4686e672a71f2b56708fa4ec39719c6f96a35ba5898cc81329acf21df85d35
- current_digest: 4d4686e672a71f2b56708fa4ec39719c6f96a35ba5898cc81329acf21df85d35
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291920-RN6XM1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291920-RN6XM1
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.RN6XM1.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "paragraph arrows"
Result: failed before implementation, Second instead of First. Initial helper returned early, corrected after lint and browser feedback. Both focused scenarios passed on the final build.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-table-traversal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.RN6XM1.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "word arrows|horizontal arrows resume|crosses a merged column|modified arrows|word travel reaches|Shift arrows extend"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/source/core/crsr/swcrsr.ts apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts
Result: pass
Evidence: Compared pinned swcrsr.cxx MovePara and IsInProtectTable with pam.cxx GoCurrPara. Verified entry at offset zero after covered cells in both directions, Shift selection, multi-paragraph and paginated travel, and ordinary movement across merged cells.
Scope: Existing Writer paragraph navigation. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

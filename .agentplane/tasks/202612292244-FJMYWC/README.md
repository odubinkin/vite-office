---
id: "202612292244-FJMYWC"
title: "Audit Writer table cursor movement at cell boundaries"
result_summary: "Use Writer language rules for word arrows and deletion in table cells"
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
  updated_at: "2026-12-29T22:46:15.117Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:50:07.417Z"
  updated_by: "CODER"
  note: "Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:50:07.932Z"
  updated_by: "EVALUATOR"
  note: "Use Writer language rules for word arrows and deletion in table cells"
  evaluated_sha: "9e469b18060b38885b73594e01028772f3b9ca0b"
  blueprint_digest: "725c17c22a43eed00adb18defff04f54fc3e1f01b8bfef9d9a06624d701b6a41"
  evidence_refs:
    - ".agentplane/tasks/202612292244-FJMYWC/README.md"
    - ".agentplane/tasks/202612292244-FJMYWC/quality/20261229-225007932-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292244-FJMYWC/quality/20261229-225007932-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292244-FJMYWC/quality/20261229-225007932-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292244-FJMYWC/blueprint/resolved-snapshot.json"
    - "9e469b18060b38885b73594e01028772f3b9ca0b"
  findings:
    - "Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "9e469b18060b38885b73594e01028772f3b9ca0b"
  message: "🐛 FJMYWC code: Use Writer language rules for word arrows and deletion in table cells"
comments:
  -
    author: "CODER"
    body: "Start: Compare Writer modified arrow stops against source and test keyboard travel across cells."
  -
    author: "CODER"
    body: "Verified: Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:46:15.479Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Writer modified arrow stops against source and test keyboard travel across cells."
  -
    type: "verify"
    at: "2026-12-29T22:50:07.417Z"
    author: "CODER"
    state: "ok"
    note: "Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:51:11.769Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:51:11.770Z"
doc_updated_by: "CODER"
description: "Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation."
sections:
  Summary: |-
    Audit Writer table cursor movement at cell boundaries

    Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.
  Scope: |-
    - In scope: Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.
    - Out of scope: unrelated refactors not required for "Audit Writer table cursor movement at cell boundaries".
  Plan: "Use pinned Writer word travel rules to audit modified arrow navigation. Reproduce differences for punctuation in cells, correct movement and selection with the existing Writer break iterator and verify adjacent cell travel."
  Verify Steps: "Verify pinned SwCursorShell and SwCursor word commands. Run targeted Writer geometry and word tests, Chrome table navigation scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:50:07.417Z — VERIFY — ok

    By: CODER

    Note: Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:50:06.771Z, excerpt_hash=sha256:9a9ec237d91686684cc14f9fdd3bd41eab3e018162c1cc9e3fe332203443989b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292244-FJMYWC/blueprint/resolved-snapshot.json
    - old_digest: 725c17c22a43eed00adb18defff04f54fc3e1f01b8bfef9d9a06624d701b6a41
    - current_digest: 725c17c22a43eed00adb18defff04f54fc3e1f01b8bfef9d9a06624d701b6a41
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292244-FJMYWC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292244-FJMYWC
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FJMYWC.config.ts --workers=1 --timeout=45000 writer-table-navigation.spec.ts -g "Writer word arrows follow"
    Result: fail before implementation. Ctrl+Right moved to offset 10 instead of 5 in alpha_beta.txt. The geometry unit test also skipped underscore and dot stops.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-text-language.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FJMYWC.config.ts --workers=1 --timeout=45000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "Writer word |Writer modified arrows|table arrows retain|Writer paragraph arrows|vertical travel preserves inline"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-navigation.spec.ts
    Result: pass
    Evidence: Pinned sw/source/core/crsr/crstrvl1.cxx uses ANYWORD_IGNOREWHITESPACES. swcrsr.cxx GoNextWordWT and GoPrevWordWT choose caret-adjacent language. Checked edit_word and edit_word_hu rule differences, reverse selection, punctuation, adjacent and merged cells, word deletion with undo and last-page caret visibility.
    Scope: Existing Writer keyboard word movement, selection and deletion shared between tables and body. Mouse multi-click and sentence selection unchanged. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Writer table cursor movement at cell boundaries

Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.

## Scope

- In scope: Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.
- Out of scope: unrelated refactors not required for "Audit Writer table cursor movement at cell boundaries".

## Plan

Use pinned Writer word travel rules to audit modified arrow navigation. Reproduce differences for punctuation in cells, correct movement and selection with the existing Writer break iterator and verify adjacent cell travel.

## Verify Steps

Verify pinned SwCursorShell and SwCursor word commands. Run targeted Writer geometry and word tests, Chrome table navigation scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:50:07.417Z — VERIFY — ok

By: CODER

Note: Passed 22 targeted Writer unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:50:06.771Z, excerpt_hash=sha256:9a9ec237d91686684cc14f9fdd3bd41eab3e018162c1cc9e3fe332203443989b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292244-FJMYWC/blueprint/resolved-snapshot.json
- old_digest: 725c17c22a43eed00adb18defff04f54fc3e1f01b8bfef9d9a06624d701b6a41
- current_digest: 725c17c22a43eed00adb18defff04f54fc3e1f01b8bfef9d9a06624d701b6a41
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292244-FJMYWC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292244-FJMYWC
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.FJMYWC.config.ts --workers=1 --timeout=45000 writer-table-navigation.spec.ts -g "Writer word arrows follow"
Result: fail before implementation. Ctrl+Right moved to offset 10 instead of 5 in alpha_beta.txt. The geometry unit test also skipped underscore and dot stops.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts native-text-language.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.FJMYWC.config.ts --workers=1 --timeout=45000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "Writer word |Writer modified arrows|table arrows retain|Writer paragraph arrows|vertical travel preserves inline"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-navigation.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/wrtsh/wrtsh-word.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/editor/writer-geometry.test.ts apps/office/e2e/writer-table-navigation.spec.ts
Result: pass
Evidence: Pinned sw/source/core/crsr/crstrvl1.cxx uses ANYWORD_IGNOREWHITESPACES. swcrsr.cxx GoNextWordWT and GoPrevWordWT choose caret-adjacent language. Checked edit_word and edit_word_hu rule differences, reverse selection, punctuation, adjacent and merged cells, word deletion with undo and last-page caret visibility.
Scope: Existing Writer keyboard word movement, selection and deletion shared between tables and body. Mouse multi-click and sentence selection unchanged. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

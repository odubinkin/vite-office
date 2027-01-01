---
id: "202701011008-9ZPG2Y"
title: "Check Writer character arrows after document boundary travel"
result_summary: "Synchronize Writer character arrows before pagination restores the previous caret"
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
  updated_at: "2027-01-01T10:08:20.599Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:11:53.744Z"
  updated_by: "CODER"
  note: "Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:11:54.276Z"
  updated_by: "EVALUATOR"
  note: "Synchronize Writer character arrows before pagination restores the previous caret"
  evaluated_sha: "088f62b0cf36f5825d0b44a0f15ec8927f476a3d"
  blueprint_digest: "ad15f501b6ff8a166a54618247d48342bbf6c4c10b650c21bcbdb834473a8ec0"
  evidence_refs:
    - ".agentplane/tasks/202701011008-9ZPG2Y/README.md"
    - ".agentplane/tasks/202701011008-9ZPG2Y/quality/20270101-101154276-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011008-9ZPG2Y/quality/20270101-101154276-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011008-9ZPG2Y/quality/20270101-101154276-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011008-9ZPG2Y/blueprint/resolved-snapshot.json"
    - "088f62b0cf36f5825d0b44a0f15ec8927f476a3d"
  findings:
    - "Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "088f62b0cf36f5825d0b44a0f15ec8927f476a3d"
  message: "🐛 9ZPG2Y code: Synchronize Writer character arrows before pagination restores the previous caret"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios."
  -
    author: "CODER"
    body: "Verified: Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:08:20.959Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios."
  -
    type: "verify"
    at: "2027-01-01T10:11:53.744Z"
    author: "CODER"
    state: "ok"
    note: "Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:12:46.206Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:12:46.207Z"
doc_updated_by: "CODER"
description: "Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell."
sections:
  Summary: |-
    Check Writer character arrows after document boundary travel

    Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.
  Scope: |-
    - In scope: Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.
    - Out of scope: unrelated refactors not required for "Check Writer character arrows after document boundary travel".
  Plan: "Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios."
  Verify Steps: "Check real keyboard travel and insertion in short and split paragraphs, related Writer arrow and geometry tests, scoped types, lint, formatting, build and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:11:53.744Z — VERIFY — ok

    By: CODER

    Note: Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:11:53.011Z, excerpt_hash=sha256:df2d1c6bd8180249a44b07d1544d893912300645c56f6b8ca976922e194cfc45

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011008-9ZPG2Y/blueprint/resolved-snapshot.json
    - old_digest: ad15f501b6ff8a166a54618247d48342bbf6c4c10b650c21bcbdb834473a8ec0
    - current_digest: ad15f501b6ff8a166a54618247d48342bbf6c4c10b650c21bcbdb834473a8ec0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011008-9ZPG2Y

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011008-9ZPG2Y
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
    Compared pinned sw/source/uibase/wrtsh/move.cxx SwWrtShell::Right and sw/source/core/crsr/crsrsh.cxx SwCursorShell::LeftRight with browser character movement. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.9ZPG2Y.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9ZPG2Y.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "first character arrow"
    Result: fail before fix for split paragraph, pass for short text. Chrome trace showed offset 1 at ArrowRight keyup, then 0 at selectionchange. Typed punctuation appeared before the first character. Tracing removed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9ZPG2Y.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "first character arrow" --repeat-each=2
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9ZPG2Y.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "first character arrow|mixed text in an|horizontal arrows resume|split paragraph .* stays|screen travel follows|headline arrows retain|crosses a merged column|Shift arrows extend a box|before the next paint"
    Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts writer-selection.test.ts native-label-affinity.test.tsx native-headline-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
    Result: pass. Both directions checked by insertion including a supplementary character. Mixed direction text, table row spans, repeated headlines and split page edges passed. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Check Writer character arrows after document boundary travel

Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.

## Scope

- In scope: Reproduce the initial arrow offset loss following Ctrl+Home and compare actual character insertion in ordinary and paginated Writer text with SwCursorShell.
- Out of scope: unrelated refactors not required for "Check Writer character arrows after document boundary travel".

## Plan

Reproduce boundary arrow loss, inspect native movement and browser selection ordering, align character travel and verify focused scenarios.

## Verify Steps

Check real keyboard travel and insertion in short and split paragraphs, related Writer arrow and geometry tests, scoped types, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:11:53.744Z — VERIFY — ok

By: CODER

Note: Passed 18 targeted Chrome scenarios, 4 repeated boundary checks, 54 Writer unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:11:53.011Z, excerpt_hash=sha256:df2d1c6bd8180249a44b07d1544d893912300645c56f6b8ca976922e194cfc45

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011008-9ZPG2Y/blueprint/resolved-snapshot.json
- old_digest: ad15f501b6ff8a166a54618247d48342bbf6c4c10b650c21bcbdb834473a8ec0
- current_digest: ad15f501b6ff8a166a54618247d48342bbf6c4c10b650c21bcbdb834473a8ec0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011008-9ZPG2Y

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011008-9ZPG2Y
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

Compared pinned sw/source/uibase/wrtsh/move.cxx SwWrtShell::Right and sw/source/core/crsr/crsrsh.cxx SwCursorShell::LeftRight with browser character movement. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.9ZPG2Y.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.9ZPG2Y.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "first character arrow"
Result: fail before fix for split paragraph, pass for short text. Chrome trace showed offset 1 at ArrowRight keyup, then 0 at selectionchange. Typed punctuation appeared before the first character. Tracing removed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.9ZPG2Y.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts -g "first character arrow" --repeat-each=2
Command: node_modules/.bin/playwright test --config apps/office/playwright.9ZPG2Y.config.ts --project writer --workers=1 --timeout=90000 writer-viewport.spec.ts writer-table-travel.spec.ts -g "first character arrow|mixed text in an|horizontal arrows resume|split paragraph .* stays|screen travel follows|headline arrows retain|crosses a merged column|Shift arrows extend a box|before the next paint"
Command: cd apps/office && npm run test:writer -- writer-cursor-reveal.test.ts writer-geometry.test.ts writer-selection.test.ts native-label-affinity.test.tsx native-headline-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/e2e/writer-viewport.spec.ts
Result: pass. Both directions checked by insertion including a supplementary character. Mixed direction text, table row spans, repeated headlines and split page edges passed. Temporary Chrome config removed.

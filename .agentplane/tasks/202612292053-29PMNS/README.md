---
id: "202612292053-29PMNS"
title: "Align Writer caret reveal at manual and formatted line boundaries"
result_summary: "Reveal the active Writer line at manual breaks and formatted wraps"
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
  updated_at: "2026-12-29T20:53:28.760Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T20:57:06.821Z"
  updated_by: "CODER"
  note: "Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T20:57:07.337Z"
  updated_by: "EVALUATOR"
  note: "Reveal the active Writer line at manual breaks and formatted wraps"
  evaluated_sha: "0a6ed591f7eeefcad895d569b41dbbc7ddab12e8"
  blueprint_digest: "3649e3038457dfa6acfbe2966290b69c47d8fe9cfca3def15796db16cb80c867"
  evidence_refs:
    - ".agentplane/tasks/202612292053-29PMNS/README.md"
    - ".agentplane/tasks/202612292053-29PMNS/quality/20261229-205707337-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292053-29PMNS/quality/20261229-205707337-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292053-29PMNS/quality/20261229-205707337-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292053-29PMNS/blueprint/resolved-snapshot.json"
    - "0a6ed591f7eeefcad895d569b41dbbc7ddab12e8"
  findings:
    - "Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "0a6ed591f7eeefcad895d569b41dbbc7ddab12e8"
  message: "🐛 29PMNS code: Reveal the active Writer line at manual breaks and formatted wraps"
comments:
  -
    author: "CODER"
    body: "Start: Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage."
  -
    author: "CODER"
    body: "Verified: Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T20:53:29.121Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage."
  -
    type: "verify"
    at: "2026-12-29T20:57:06.821Z"
    author: "CODER"
    state: "ok"
    note: "Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T20:58:11.817Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T20:58:11.818Z"
doc_updated_by: "CODER"
description: "Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions."
sections:
  Summary: |-
    Align Writer caret reveal at manual and formatted line boundaries

    Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.
  Scope: |-
    - In scope: Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.
    - Out of scope: unrelated refactors not required for "Align Writer caret reveal at manual and formatted line boundaries".
  Plan: "Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage."
  Verify Steps: "Compare pinned SwCursorShell UpdateCursor and CharCursorToLine. Run targeted Writer viewport, selection and cursor geometry unit tests and Chrome line reveal scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T20:57:06.821Z — VERIFY — ok

    By: CODER

    Note: Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:57:06.176Z, excerpt_hash=sha256:758ddec81d9128c83132fec0a3c773a5c35df761e228c01c7acd3bc48600f089

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292053-29PMNS/blueprint/resolved-snapshot.json
    - old_digest: 3649e3038457dfa6acfbe2966290b69c47d8fe9cfca3def15796db16cb80c867
    - current_digest: 3649e3038457dfa6acfbe2966290b69c47d8fe9cfca3def15796db16cb80c867
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292053-29PMNS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292053-29PMNS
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.29PMNS.config.ts --workers=2 writer-table-navigation.spec.ts writer-viewport.spec.ts --timeout=50000 -g "Writer caret reveal line"
    Result: fail before implementation. Three blank lines remained off screen and Home revealed the preceding formatted line.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.29PMNS.config.ts --workers=2 writer-table-navigation.spec.ts writer-viewport.spec.ts --timeout=50000 -g "Writer caret reveal line end"
    Result: fail with incorrect expectation for the space at End. Adjusted the test to pinned frmcrsr.cxx which excludes trailing spaces before a soft wrap.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-line-margin.test.tsx writer-geometry.test.ts writer-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.29PMNS.config.ts --workers=2 writer-table-navigation.spec.ts writer-viewport.spec.ts --timeout=50000 -g "Writer caret reveal line|Writer formatted boundary|Writer forced lines|editing a clipped caret|a new empty paragraph|multi-page insertion|split paragraph .* stays|stationary caret through list edits"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
    Result: pass
    Evidence: Pinned crsrsh.cxx UpdateCursor shows the character rectangle, itrtxt.cxx CharCursorToLine distinguishes right margin from the next line. Checked line placement before typing at the 30 percent scroll margin and subsequent insertion after manual scrolling for body, cell, trailing break, mixed formatting, Home and End. Also checked split page and list travel.
    Scope: Shared Writer caret geometry and line reveal. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Writer caret reveal at manual and formatted line boundaries

Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.

## Scope

- In scope: Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.
- Out of scope: unrelated refactors not required for "Align Writer caret reveal at manual and formatted line boundaries".

## Plan

Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage.

## Verify Steps

Compare pinned SwCursorShell UpdateCursor and CharCursorToLine. Run targeted Writer viewport, selection and cursor geometry unit tests and Chrome line reveal scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T20:57:06.821Z — VERIFY — ok

By: CODER

Note: Passed 35 targeted Writer tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T20:57:06.176Z, excerpt_hash=sha256:758ddec81d9128c83132fec0a3c773a5c35df761e228c01c7acd3bc48600f089

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292053-29PMNS/blueprint/resolved-snapshot.json
- old_digest: 3649e3038457dfa6acfbe2966290b69c47d8fe9cfca3def15796db16cb80c867
- current_digest: 3649e3038457dfa6acfbe2966290b69c47d8fe9cfca3def15796db16cb80c867
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292053-29PMNS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292053-29PMNS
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.29PMNS.config.ts --workers=2 writer-table-navigation.spec.ts writer-viewport.spec.ts --timeout=50000 -g "Writer caret reveal line"
Result: fail before implementation. Three blank lines remained off screen and Home revealed the preceding formatted line.
Command: node_modules/.bin/playwright test --config apps/office/playwright.29PMNS.config.ts --workers=2 writer-table-navigation.spec.ts writer-viewport.spec.ts --timeout=50000 -g "Writer caret reveal line end"
Result: fail with incorrect expectation for the space at End. Adjusted the test to pinned frmcrsr.cxx which excludes trailing spaces before a soft wrap.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-line-margin.test.tsx writer-geometry.test.ts writer-selection.test.ts writer-cursor-reveal.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.29PMNS.config.ts --workers=2 writer-table-navigation.spec.ts writer-viewport.spec.ts --timeout=50000 -g "Writer caret reveal line|Writer formatted boundary|Writer forced lines|editing a clipped caret|a new empty paragraph|multi-page insertion|split paragraph .* stays|stationary caret through list edits"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-viewport.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts apps/office/src/sw/browser/editor/writer-empty-caret.ts apps/office/src/sw/browser/editor/writer-geometry.ts apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts
Result: pass
Evidence: Pinned crsrsh.cxx UpdateCursor shows the character rectangle, itrtxt.cxx CharCursorToLine distinguishes right margin from the next line. Checked line placement before typing at the 30 percent scroll margin and subsequent insertion after manual scrolling for body, cell, trailing break, mixed formatting, Home and End. Also checked split page and list travel.
Scope: Shared Writer caret geometry and line reveal. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

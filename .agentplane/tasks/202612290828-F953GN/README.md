---
id: "202612290828-F953GN"
title: "Audit Writer scroll restoration on distant pages"
result_summary: "Preserve Writer scroll on menu focus and reveal the caret after page reflow"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T08:28:38.693Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T08:37:05.820Z"
  updated_by: "CODER"
  note: "Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T08:37:06.651Z"
  updated_by: "EVALUATOR"
  note: "Preserve Writer scroll on menu focus and reveal the caret after page reflow"
  evaluated_sha: "9f6556f219875c7443fce453c68b04b70102e6d1"
  blueprint_digest: "5a7f6641e91eb60060ae4e72aac5b8b22472a70ff68c293a8fdca73c30ac66a6"
  evidence_refs:
    - ".agentplane/tasks/202612290828-F953GN/README.md"
    - ".agentplane/tasks/202612290828-F953GN/quality/20261229-083706651-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290828-F953GN/quality/20261229-083706651-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290828-F953GN/quality/20261229-083706651-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290828-F953GN/blueprint/resolved-snapshot.json"
    - "9f6556f219875c7443fce453c68b04b70102e6d1"
  findings:
    - "Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "9f6556f219875c7443fce453c68b04b70102e6d1"
  message: "🐛 F953GN code: Preserve Writer scroll on menu focus and reveal the caret after page reflow"
comments:
  -
    author: "CODER"
    body: "Start: Audit Writer focus and scroll restoration for edits on later pages."
  -
    author: "CODER"
    body: "Verified: Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T08:28:40.531Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Writer focus and scroll restoration for edits on later pages."
  -
    type: "verify"
    at: "2026-12-29T08:37:05.820Z"
    author: "CODER"
    state: "ok"
    note: "Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T08:39:22.270Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T08:39:22.271Z"
doc_updated_by: "CODER"
description: "Trace viewport jumps after connected editing actions on later Writer pages. Repair confirmed mismatches while retaining intentional navigation."
sections:
  Summary: "Audit Writer viewport retention during editing."
  Scope: "Existing Writer edit actions, selection and focus projection and targeted regression tests."
  Plan: "Trace browser focus and scroll restoration on distant pages. Reproduce unrequested viewport changes and repair the source. Check intentional movement remains available."
  Verify Steps: "Compare pinned Writer cursor behavior, run focused browser and Writer tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T08:37:05.820Z — VERIFY — ok

    By: CODER

    Note: Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:37:04.784Z, excerpt_hash=sha256:2f9782c1e5779a0702cbd63ac7da4444d17f153b0d6729543fbdc50a1b314caa

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290828-F953GN/blueprint/resolved-snapshot.json
    - old_digest: 5a7f6641e91eb60060ae4e72aac5b8b22472a70ff68c293a8fdca73c30ac66a6
    - current_digest: 5a7f6641e91eb60060ae4e72aac5b8b22472a70ff68c293a8fdca73c30ac66a6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290828-F953GN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290828-F953GN
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and rerun focused checks."
  Findings: |-
    Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test --maxWorkers=1
    Command: npm run test:shared -- CommandMenuBar --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-paper-formats.spec.ts writer-viewport.spec.ts -g "keeps the editing line|editing and formatting on a later page|document shortcuts reveal|page wheel follows|Writer follows a stationary caret|Native full paper formats" --timeout=120000
    Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sw/browser/editor/WriterPlainTextEditor.tsx src/sw/browser/presentation/writer-cursor-reveal.ts e2e/writer-paper-formats.spec.ts src/framework/browser/presentation/CommandMenuBar.tsx --max-warnings 0)
    Result: pass
    Evidence: SwFEShell::ChgPageDesc ends the action in core/frmedt/fedesc.cxx and SwCursorShell::EndAction requests SCROLLWIN on non-idle updates in core/crsr/crsrsh.cxx. Before the fix the fifth page line had zero viewport intersection after applying A3. Menu focus restoration alone also moved scrollTop from 0 to 6318. Chromium now confirms actual page height changes on undo and redo, continued typing and preserved manual scroll through opening and cancelling Page Style.
    Scope: Compare projected model page styles during edit reveal and prevent automatic scrolling when returning menu focus. No changes to dialog commands or document workflows.
id_source: "generated"
---
## Summary

Audit Writer viewport retention during editing.

## Scope

Existing Writer edit actions, selection and focus projection and targeted regression tests.

## Plan

Trace browser focus and scroll restoration on distant pages. Reproduce unrequested viewport changes and repair the source. Check intentional movement remains available.

## Verify Steps

Compare pinned Writer cursor behavior, run focused browser and Writer tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T08:37:05.820Z — VERIFY — ok

By: CODER

Note: Passed 17 Writer tests, 95 shared menu tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:37:04.784Z, excerpt_hash=sha256:2f9782c1e5779a0702cbd63ac7da4444d17f153b0d6729543fbdc50a1b314caa

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290828-F953GN/blueprint/resolved-snapshot.json
- old_digest: 5a7f6641e91eb60060ae4e72aac5b8b22472a70ff68c293a8fdca73c30ac66a6
- current_digest: 5a7f6641e91eb60060ae4e72aac5b8b22472a70ff68c293a8fdca73c30ac66a6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290828-F953GN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290828-F953GN
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and rerun focused checks.

## Findings

Command: npm run test:writer -- writer-cursor-reveal.test writer-geometry.test --maxWorkers=1
Command: npm run test:shared -- CommandMenuBar --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-paper-formats.spec.ts writer-viewport.spec.ts -g "keeps the editing line|editing and formatting on a later page|document shortcuts reveal|page wheel follows|Writer follows a stationary caret|Native full paper formats" --timeout=120000
Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sw/browser/editor/WriterPlainTextEditor.tsx src/sw/browser/presentation/writer-cursor-reveal.ts e2e/writer-paper-formats.spec.ts src/framework/browser/presentation/CommandMenuBar.tsx --max-warnings 0)
Result: pass
Evidence: SwFEShell::ChgPageDesc ends the action in core/frmedt/fedesc.cxx and SwCursorShell::EndAction requests SCROLLWIN on non-idle updates in core/crsr/crsrsh.cxx. Before the fix the fifth page line had zero viewport intersection after applying A3. Menu focus restoration alone also moved scrollTop from 0 to 6318. Chromium now confirms actual page height changes on undo and redo, continued typing and preserved manual scroll through opening and cancelling Page Style.
Scope: Compare projected model page styles during edit reveal and prevent automatic scrolling when returning menu focus. No changes to dialog commands or document workflows.

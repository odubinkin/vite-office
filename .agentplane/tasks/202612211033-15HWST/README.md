---
id: "202612211033-15HWST"
title: "Keep Writer table travel and selection visible"
result_summary: "Kept active Writer table endpoints and preferred inline positions during keyboard travel."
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
  updated_at: "2026-12-21T10:33:23.024Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T10:40:50.553Z"
  updated_by: "CODER"
  note: "Verified dc72d955d with 55 targeted unit tests, 21 Chrome cases, scoped lint, build, typecheck and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T10:40:51.036Z"
  updated_by: "EVALUATOR"
  note: "Writer table travel keeps the active endpoint visible across tall rows."
  evaluated_sha: "dc72d955d29f1053a80644e0ecb696a2f5d3b4cb"
  blueprint_digest: "173337da503551e806bd6e26627d7de7176354d40d3e76d1831821aae3996287"
  evidence_refs:
    - ".agentplane/tasks/202612211033-15HWST/README.md"
    - ".agentplane/tasks/202612211033-15HWST/quality/20261221-104051036-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211033-15HWST/quality/20261221-104051036-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211033-15HWST/quality/20261221-104051036-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211033-15HWST/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.ts"
  findings:
    - "Verified reverse and forward traversal, active box reveal, short paragraph positioning and soft wraps."
commit:
  hash: "dc72d955d29f1053a80644e0ecb696a2f5d3b4cb"
  message: "🐛 15HWST code: follow Writer table travel and preserve the inline position across short lines"
comments:
  -
    author: "CODER"
    body: "Start: verify Writer keyboard travel through tall cells, selection and offscreen destinations."
  -
    author: "CODER"
    body: "Verified: Writer table keyboard travel and selection passed focused unit and mounted Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-21T10:33:23.390Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: verify Writer keyboard travel through tall cells, selection and offscreen destinations."
  -
    type: "verify"
    at: "2026-12-21T10:40:50.553Z"
    author: "CODER"
    state: "ok"
    note: "Verified dc72d955d with 55 targeted unit tests, 21 Chrome cases, scoped lint, build, typecheck and whitespace."
  -
    type: "status"
    at: "2026-12-21T10:41:58.489Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table keyboard travel and selection passed focused unit and mounted Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-21T10:41:58.490Z"
doc_updated_by: "CODER"
description: "Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced."
sections:
  Summary: |-
    Keep Writer table travel and selection visible

    Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.
  Scope: |-
    - In scope: Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.
    - Out of scope: unrelated refactors not required for "Keep Writer table travel and selection visible".
  Plan: "Trace existing table travel and selection against native cursor code. Exercise long cell paragraphs and offscreen destinations through the mounted editor, fix confirmed movement and reveal defects and run targeted checks only. No new commands or file workflow changes."
  Verify Steps: "Compare native cursor handling, run focused Writer table keyboard unit and browser tests, typecheck, scoped lint and whitespace checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T10:40:50.553Z — VERIFY — ok

    By: CODER

    Note: Verified dc72d955d with 55 targeted unit tests, 21 Chrome cases, scoped lint, build, typecheck and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:40:49.906Z, excerpt_hash=sha256:dc577b94459ce2ea437ceea72c902a4daede5baa2b5eb446eabfd80da4f51535

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211033-15HWST/blueprint/resolved-snapshot.json
    - old_digest: 173337da503551e806bd6e26627d7de7176354d40d3e76d1831821aae3996287
    - current_digest: 173337da503551e806bd6e26627d7de7176354d40d3e76d1831821aae3996287
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211033-15HWST

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211033-15HWST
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
    Scope covers existing Writer Tab, Shift+Tab and table arrows. Native references include SwCursorShell::GoNextCell and GoPrevCell in sw/source/core/crsr/trvltbl.cxx and SwCursorShell::UpDown and UpdateCursor in crsrsh.cxx. The latter uses SCROLLWIN while UPDOWN preserves the preferred inline coordinate. Before the fix a tall row left Bottom0 at viewport ratio zero after Tab or box extension. Repeated Shift+Down landed at offset 1 instead of 4. At a soft wrap Chrome returned two collapsed rectangles, displacing the fallback by 4.4375 pixels at the clip edge. Regression tests check both directions, including every step of 14 lines down and back.

    Command from apps/office was npm run test:writer -- native-table-shell-owner.test native-table-traversal.test native-list-tab.test browser-writer-edit-window.test --maxWorkers=2
    Result pass. Evidence was 55 tests in five files for the cursor, shell, list and edit window.
    Command from root was node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-travel writer-table-navigation writer-native-list-tab --workers=2
    Result pass. Evidence was 21 focused Chrome scenarios including the four new cases. Removed the temporary installed Chrome override.
    Commands from apps/office were npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint e2e/writer-table-travel.spec.ts src/sw/browser/editor/browser-writer-edit-window.ts src/sw/browser/editor/writer-geometry.ts src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0. Ran git diff --cached --check at root.
    Result pass. Evidence was successful typecheck and build, no ESLint or whitespace findings. No full suite run.
id_source: "generated"
---
## Summary

Keep Writer table travel and selection visible

Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.

## Scope

- In scope: Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.
- Out of scope: unrelated refactors not required for "Keep Writer table travel and selection visible".

## Plan

Trace existing table travel and selection against native cursor code. Exercise long cell paragraphs and offscreen destinations through the mounted editor, fix confirmed movement and reveal defects and run targeted checks only. No new commands or file workflow changes.

## Verify Steps

Compare native cursor handling, run focused Writer table keyboard unit and browser tests, typecheck, scoped lint and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T10:40:50.553Z — VERIFY — ok

By: CODER

Note: Verified dc72d955d with 55 targeted unit tests, 21 Chrome cases, scoped lint, build, typecheck and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:40:49.906Z, excerpt_hash=sha256:dc577b94459ce2ea437ceea72c902a4daede5baa2b5eb446eabfd80da4f51535

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211033-15HWST/blueprint/resolved-snapshot.json
- old_digest: 173337da503551e806bd6e26627d7de7176354d40d3e76d1831821aae3996287
- current_digest: 173337da503551e806bd6e26627d7de7176354d40d3e76d1831821aae3996287
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211033-15HWST

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211033-15HWST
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

Scope covers existing Writer Tab, Shift+Tab and table arrows. Native references include SwCursorShell::GoNextCell and GoPrevCell in sw/source/core/crsr/trvltbl.cxx and SwCursorShell::UpDown and UpdateCursor in crsrsh.cxx. The latter uses SCROLLWIN while UPDOWN preserves the preferred inline coordinate. Before the fix a tall row left Bottom0 at viewport ratio zero after Tab or box extension. Repeated Shift+Down landed at offset 1 instead of 4. At a soft wrap Chrome returned two collapsed rectangles, displacing the fallback by 4.4375 pixels at the clip edge. Regression tests check both directions, including every step of 14 lines down and back.

Command from apps/office was npm run test:writer -- native-table-shell-owner.test native-table-traversal.test native-list-tab.test browser-writer-edit-window.test --maxWorkers=2
Result pass. Evidence was 55 tests in five files for the cursor, shell, list and edit window.
Command from root was node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-table-travel writer-table-navigation writer-native-list-tab --workers=2
Result pass. Evidence was 21 focused Chrome scenarios including the four new cases. Removed the temporary installed Chrome override.
Commands from apps/office were npm run typecheck, ../../node_modules/.bin/vite build and ../../node_modules/.bin/eslint e2e/writer-table-travel.spec.ts src/sw/browser/editor/browser-writer-edit-window.ts src/sw/browser/editor/writer-geometry.ts src/sw/browser/presentation/writer-cursor-reveal.ts --max-warnings 0. Ran git diff --cached --check at root.
Result pass. Evidence was successful typecheck and build, no ESLint or whitespace findings. No full suite run.

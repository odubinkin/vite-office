---
id: "202612210847-XQDA9F"
title: "Keep Writer viewport and caret aligned while editing long documents"
result_summary: "Aligned Writer caret visibility on later pages for editing, formatting and history."
status: "DONE"
priority: "high"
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
  updated_at: "2026-12-21T08:47:30.362Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T08:55:40.831Z"
  updated_by: "CODER"
  note: "Verified 8511d4925 in 11 focused Chrome scenarios, 34 Writer unit checks, scoped ESLint, office types and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T08:55:41.344Z"
  updated_by: "EVALUATOR"
  note: "Focused Writer edits reveal an off-screen insertion point and retain a visible line."
  evaluated_sha: "8511d4925571055ffe5d61e7fdc00fad7336f9e3"
  blueprint_digest: "bc3c8826c9d8679c980dd2eb0634dc31cbbc7ffd744f1212de904cf5451affe9"
  evidence_refs:
    - ".agentplane/tasks/202612210847-XQDA9F/README.md"
    - ".agentplane/tasks/202612210847-XQDA9F/quality/20261221-085541344-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210847-XQDA9F/quality/20261221-085541344-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210847-XQDA9F/quality/20261221-085541344-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210847-XQDA9F/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
  findings:
    - "Actual selection rect, document scroll offsets and strong formatting after undo and redo were verified in Chrome."
commit:
  hash: "8511d4925571055ffe5d61e7fdc00fad7336f9e3"
  message: "🐛 XQDA9F code: reveal the Writer caret after editing and repagination"
comments:
  -
    author: "CODER"
    body: "Start: Compare cursor visibility after connected edits and history commands on later Writer pages with native source behavior."
  -
    author: "CODER"
    body: "Verified: Focused edits keep the insertion line visible after Writer repagination without disturbing the scroll position of an already visible line."
events:
  -
    type: "status"
    at: "2026-12-21T08:47:30.756Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare cursor visibility after connected edits and history commands on later Writer pages with native source behavior."
  -
    type: "verify"
    at: "2026-12-21T08:55:40.831Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8511d4925 in 11 focused Chrome scenarios, 34 Writer unit checks, scoped ESLint, office types and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T08:57:04.951Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Focused edits keep the insertion line visible after Writer repagination without disturbing the scroll position of an already visible line."
doc_version: 3
doc_updated_at: "2026-12-21T08:57:04.952Z"
doc_updated_by: "CODER"
description: "Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows."
sections:
  Summary: |-
    Keep Writer viewport and caret aligned while editing long documents

    Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.
  Scope: |-
    - In scope: Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Keep Writer viewport and caret aligned while editing long documents".
  Plan: "Trace the original cursor visibility rules and production scroll lifecycle. Reproduce later-page editing failures, repair existing paths and verify in focused Writer checks. Leave dialogs and document file operations alone."
  Verify Steps: |-
    1. Inspect Writer source cursor visibility and editing behavior.
    2. Exercise long-document editing, formatting and history with focused Chromium checks observing the actual caret, edits and viewport.
    3. Run related unit tests where applicable, office typecheck, scoped ESLint and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T08:55:40.831Z — VERIFY — ok

    By: CODER

    Note: Verified 8511d4925 in 11 focused Chrome scenarios, 34 Writer unit checks, scoped ESLint, office types and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:55:38.955Z, excerpt_hash=sha256:fb68ea31f88b65677e811ed36a18eaf0663290bf69c8213abfff48d3a9796918

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210847-XQDA9F/blueprint/resolved-snapshot.json
    - old_digest: bc3c8826c9d8679c980dd2eb0634dc31cbbc7ffd744f1212de904cf5451affe9
    - current_digest: bc3c8826c9d8679c980dd2eb0634dc31cbbc7ffd744f1212de904cf5451affe9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210847-XQDA9F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210847-XQDA9F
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
    Matched the default cursor path through SwCursorShell::MakeSelVisible (crsrsh.cxx), SwViewShell::MakeVisible (viewsh.cxx) and SwView::CalcPt (viewport.cxx), with nScrollX and nScrollY from sw/inc/view.hxx. Before the fix the focused insertion point remained outside the clipped viewport after inserting 112 lines. A one-pixel clipped line correctly triggered a 30 percent adjustment, so separate scenarios now cover complete visibility and partial clipping.

    Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-viewport writer-character-formatting writer-navigator.spec.ts:491 writer-table-navigation --workers=2
    Result: pass. Evidence: 11 passed after Vite build using temporary installed Chrome channel config. Scope: multi-page editing, caret bounds, mobile empty paragraph, comment, history and formatting stability, Navigator and table movement.
    Command: npm run test:writer -- WriterPlainTextEditor.test.tsx writer-selection.test.ts WriterGotoPage.test.tsx browser-writer-edit-window.test.ts (apps/office)
    Result: pass. Evidence: 34 passed in 4 files. Scope: selection, editing, page navigation and projection.
    Command: npm run typecheck and ../../node_modules/.bin/eslint ${=files} --max-warnings 0 from apps/office with files from git diff --name-only --relative, git diff --cached --check
    Result: pass. Evidence: zero errors. Scope: office types, three changed files, whitespace.
    Only focused checks. Document replacement, passive scrolling and other editing hosts are excluded from the new adjustment. File and dialog logic is unchanged.
id_source: "generated"
---
## Summary

Keep Writer viewport and caret aligned while editing long documents

Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.

## Scope

- In scope: Audit already connected Writer edit, formatting and history operations on later pages against Writer cursor behavior, correcting reproduced scrolling and selection defects. Exclude dialog and file workflows.
- Out of scope: unrelated refactors not required for "Keep Writer viewport and caret aligned while editing long documents".

## Plan

Trace the original cursor visibility rules and production scroll lifecycle. Reproduce later-page editing failures, repair existing paths and verify in focused Writer checks. Leave dialogs and document file operations alone.

## Verify Steps

1. Inspect Writer source cursor visibility and editing behavior.
2. Exercise long-document editing, formatting and history with focused Chromium checks observing the actual caret, edits and viewport.
3. Run related unit tests where applicable, office typecheck, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T08:55:40.831Z — VERIFY — ok

By: CODER

Note: Verified 8511d4925 in 11 focused Chrome scenarios, 34 Writer unit checks, scoped ESLint, office types and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:55:38.955Z, excerpt_hash=sha256:fb68ea31f88b65677e811ed36a18eaf0663290bf69c8213abfff48d3a9796918

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210847-XQDA9F/blueprint/resolved-snapshot.json
- old_digest: bc3c8826c9d8679c980dd2eb0634dc31cbbc7ffd744f1212de904cf5451affe9
- current_digest: bc3c8826c9d8679c980dd2eb0634dc31cbbc7ffd744f1212de904cf5451affe9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210847-XQDA9F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210847-XQDA9F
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

Matched the default cursor path through SwCursorShell::MakeSelVisible (crsrsh.cxx), SwViewShell::MakeVisible (viewsh.cxx) and SwView::CalcPt (viewport.cxx), with nScrollX and nScrollY from sw/inc/view.hxx. Before the fix the focused insertion point remained outside the clipped viewport after inserting 112 lines. A one-pixel clipped line correctly triggered a 30 percent adjustment, so separate scenarios now cover complete visibility and partial clipping.

Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-viewport writer-character-formatting writer-navigator.spec.ts:491 writer-table-navigation --workers=2
Result: pass. Evidence: 11 passed after Vite build using temporary installed Chrome channel config. Scope: multi-page editing, caret bounds, mobile empty paragraph, comment, history and formatting stability, Navigator and table movement.
Command: npm run test:writer -- WriterPlainTextEditor.test.tsx writer-selection.test.ts WriterGotoPage.test.tsx browser-writer-edit-window.test.ts (apps/office)
Result: pass. Evidence: 34 passed in 4 files. Scope: selection, editing, page navigation and projection.
Command: npm run typecheck and ../../node_modules/.bin/eslint ${=files} --max-warnings 0 from apps/office with files from git diff --name-only --relative, git diff --cached --check
Result: pass. Evidence: zero errors. Scope: office types, three changed files, whitespace.
Only focused checks. Document replacement, passive scrolling and other editing hosts are excluded from the new adjustment. File and dialog logic is unchanged.

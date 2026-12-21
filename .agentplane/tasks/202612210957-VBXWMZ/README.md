---
id: "202612210957-VBXWMZ"
title: "Reveal the active Writer Find match on distant pages"
result_summary: "Revealed active Writer search matches across pages while retaining query focus."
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
  updated_at: "2026-12-21T09:57:55.328Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T10:01:08.550Z"
  updated_by: "CODER"
  note: "Verified b75a73cea with eight focused Chrome checks, scoped ESLint, office types and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T10:01:09.108Z"
  updated_by: "EVALUATOR"
  note: "Writer Find reveals distant lines without taking the query caret."
  evaluated_sha: "b75a73cea6ff8211120fb92cbf1bae55a66c60fb"
  blueprint_digest: "1ce15126d2d9cf1f4fbef06914134094a4b572c544e00fb1df355b398591820d"
  evidence_refs:
    - ".agentplane/tasks/202612210957-VBXWMZ/README.md"
    - ".agentplane/tasks/202612210957-VBXWMZ/quality/20261221-100109108-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210957-VBXWMZ/quality/20261221-100109108-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210957-VBXWMZ/quality/20261221-100109108-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210957-VBXWMZ/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-search-toolbar.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "The browser canvas now follows the painted match and remains stationary after a miss."
commit:
  hash: "b75a73cea6ff8211120fb92cbf1bae55a66c60fb"
  message: "🐛 VBXWMZ code: scroll the Writer canvas to the active Find result"
comments:
  -
    author: "CODER"
    body: "Start: trace native search scrolling and verify visibility across Writer pages."
  -
    author: "CODER"
    body: "Verified: distant Writer Find results become visible with toolbar focus across the tested keyboard and button gestures."
events:
  -
    type: "status"
    at: "2026-12-21T09:57:55.695Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace native search scrolling and verify visibility across Writer pages."
  -
    type: "verify"
    at: "2026-12-21T10:01:08.550Z"
    author: "CODER"
    state: "ok"
    note: "Verified b75a73cea with eight focused Chrome checks, scoped ESLint, office types and diff checks."
  -
    type: "status"
    at: "2026-12-21T10:02:18.154Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: distant Writer Find results become visible with toolbar focus across the tested keyboard and button gestures."
doc_version: 3
doc_updated_at: "2026-12-21T10:02:18.155Z"
doc_updated_by: "CODER"
description: "Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup."
sections:
  Summary: |-
    Reveal the active Writer Find match on distant pages

    Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.
  Scope: |-
    - In scope: Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.
    - Out of scope: unrelated refactors not required for "Reveal the active Writer Find match on distant pages".
  Plan: "Trace native search cursor reveal, drive real multipage worksheet-free Writer searches, correct viewport targeting and validate the existing controls."
  Verify Steps: "Inspect native search cursor scrolling. Run targeted Chrome Writer Find and viewport tests, scoped ESLint, office types and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T10:01:08.550Z — VERIFY — ok

    By: CODER

    Note: Verified b75a73cea with eight focused Chrome checks, scoped ESLint, office types and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:01:07.917Z, excerpt_hash=sha256:e47875898b470945f576eaa7f15708117d832828af02363b334db49e26601c96

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210957-VBXWMZ/blueprint/resolved-snapshot.json
    - old_digest: 1ce15126d2d9cf1f4fbef06914134094a4b572c544e00fb1df355b398591820d
    - current_digest: 1ce15126d2d9cf1f4fbef06914134094a4b572c544e00fb1df355b398591820d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210957-VBXWMZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210957-VBXWMZ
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
    Scope covers existing Writer Find navigation across physical pages. Vendored sw/source/uibase/uiview/viewsrch.cxx SearchAndWrap and sw/source/core/crsr/crsrsh.cxx UpdateCursor and MakeSelVisible direct visibility to the active selection. The browser input may own the native caret so the toolbar also resolves the painted Writer match.
    Command before correction: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-search-toolbar -g "distant Find"
    Result: fail. Evidence: after Enter from the last page, the first matched line stayed outside the canvas.
    Command after correction: (cd apps/office && ../../node_modules/.bin/vite build) && node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-search-toolbar writer-viewport --workers=2
    Result: pass. Evidence: 8 Chrome checks including Enter, F3, Shift+F3, Find Next, missed search and edit viewport regressions. The temporary installed-Chrome config was removed.
    Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
    Command in apps/office: npm run typecheck
    Command from root: git diff --check
    Result: pass. Evidence: no diagnostics. Coverage uses Chrome with the CSS Custom Highlight API and standard paged mode.
id_source: "generated"
---
## Summary

Reveal the active Writer Find match on distant pages

Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.

## Scope

- In scope: Test existing Find toolbar keyboard and button navigation across page boundaries, correct result visibility while preserving focus, and verify scrolling and cleanup.
- Out of scope: unrelated refactors not required for "Reveal the active Writer Find match on distant pages".

## Plan

Trace native search cursor reveal, drive real multipage worksheet-free Writer searches, correct viewport targeting and validate the existing controls.

## Verify Steps

Inspect native search cursor scrolling. Run targeted Chrome Writer Find and viewport tests, scoped ESLint, office types and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T10:01:08.550Z — VERIFY — ok

By: CODER

Note: Verified b75a73cea with eight focused Chrome checks, scoped ESLint, office types and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T10:01:07.917Z, excerpt_hash=sha256:e47875898b470945f576eaa7f15708117d832828af02363b334db49e26601c96

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210957-VBXWMZ/blueprint/resolved-snapshot.json
- old_digest: 1ce15126d2d9cf1f4fbef06914134094a4b572c544e00fb1df355b398591820d
- current_digest: 1ce15126d2d9cf1f4fbef06914134094a4b572c544e00fb1df355b398591820d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210957-VBXWMZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210957-VBXWMZ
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

Scope covers existing Writer Find navigation across physical pages. Vendored sw/source/uibase/uiview/viewsrch.cxx SearchAndWrap and sw/source/core/crsr/crsrsh.cxx UpdateCursor and MakeSelVisible direct visibility to the active selection. The browser input may own the native caret so the toolbar also resolves the painted Writer match.
Command before correction: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-search-toolbar -g "distant Find"
Result: fail. Evidence: after Enter from the last page, the first matched line stayed outside the canvas.
Command after correction: (cd apps/office && ../../node_modules/.bin/vite build) && node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list writer-search-toolbar writer-viewport --workers=2
Result: pass. Evidence: 8 Chrome checks including Enter, F3, Shift+F3, Find Next, missed search and edit viewport regressions. The temporary installed-Chrome config was removed.
Command in apps/office: ../../node_modules/.bin/eslint $(git diff --name-only --relative) --max-warnings 0
Command in apps/office: npm run typecheck
Command from root: git diff --check
Result: pass. Evidence: no diagnostics. Coverage uses Chrome with the CSS Custom Highlight API and standard paged mode.

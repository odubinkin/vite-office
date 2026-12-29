---
id: "202612290644-R4E1E2"
title: "Audit connected Writer and Calc toolbar icon rendering"
result_summary: "use pinned Colibre images for the Writer contour toolbar"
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
  updated_at: "2026-12-29T06:44:54.672Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T06:50:51.849Z"
  updated_by: "CODER"
  note: "Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T06:50:52.378Z"
  updated_by: "EVALUATOR"
  note: "use pinned Colibre images for the Writer contour toolbar"
  evaluated_sha: "c60cf14beaf93e98fd0d7edf8c190666c1b75eb2"
  blueprint_digest: "302d6cbc38a2dc4696eedce4a59db9c7263cbd36f5a072779f722049cab27d25"
  evidence_refs:
    - ".agentplane/tasks/202612290644-R4E1E2/README.md"
    - ".agentplane/tasks/202612290644-R4E1E2/quality/20261229-065052378-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290644-R4E1E2/quality/20261229-065052378-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290644-R4E1E2/quality/20261229-065052378-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290644-R4E1E2/blueprint/resolved-snapshot.json"
    - "c60cf14beaf93e98fd0d7edf8c190666c1b75eb2"
  findings:
    - "Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed."
commit:
  hash: "c60cf14beaf93e98fd0d7edf8c190666c1b75eb2"
  message: "🐛 R4E1E2 code: use pinned Colibre images for the Writer contour toolbar"
comments:
  -
    author: "CODER"
    body: "Start: Audit toolbar button rendering and verify confirmed discrepancies with focused tests."
  -
    author: "CODER"
    body: "Verified: Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed."
events:
  -
    type: "status"
    at: "2026-12-29T06:44:55.270Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit toolbar button rendering and verify confirmed discrepancies with focused tests."
  -
    type: "verify"
    at: "2026-12-29T06:50:51.849Z"
    author: "CODER"
    state: "ok"
    note: "Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed."
  -
    type: "status"
    at: "2026-12-29T06:52:19.728Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed."
doc_version: 3
doc_updated_at: "2026-12-29T06:52:19.729Z"
doc_updated_by: "CODER"
description: "Review connected toolbar actions against pinned LibreOffice definitions, repair confirmed icon or label mismatches and cover rendered controls."
sections:
  Summary: "Audit already connected toolbar buttons in the browser."
  Scope: "Writer and Calc toolbar icon presentation and focused tests only."
  Plan: "Inspect rendered toolbars and icon lookup. Correct confirmed fallback errors, preserve accessible names and command bindings, verify in browser."
  Verify Steps: "Compare pinned LibreOffice toolbar definitions. Check rendered toolbar actions with focused browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T06:50:51.849Z — VERIFY — ok

    By: CODER

    Note: Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:50:51.173Z, excerpt_hash=sha256:d2fc557751ab762aa8d76fa56c9d5f3f6586473fde876838a99dc2cf5e1da1c8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290644-R4E1E2/blueprint/resolved-snapshot.json
    - old_digest: 302d6cbc38a2dc4696eedce4a59db9c7263cbd36f5a072779f722049cab27d25
    - current_digest: 302d6cbc38a2dc4696eedce4a59db9c7263cbd36f5a072779f722049cab27d25
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290644-R4E1E2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290644-R4E1E2
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit and repeat focused toolbar checks."
  Findings: |-
    Command: npm run test:writer -- WriterContourEditor.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-two-sided-graphic-wrap.spec.ts writer-numbering-toolbar.spec.ts toolbar-navigation.spec.ts writer-table-navigation.spec.ts -g "contour toolbar|flows through both sides|toolbar cycles|numbering object toolbar|formula toolbar dismisses"
    Result: pass
    Evidence: Original contour bar used Lucide placeholders with an identical pointer for Select and Move Points. All 14 image URLs now decode at 16x16 and are distinct. Verified against svx/uiconfig/ui/floatingcontour.ui and icon-themes/colibre/links.txt. Eleven added SVGs match pinned sources byte for byte.
    Scope: Writer contour tools and targeted Writer and Calc toolbar rendering. Filter and Help remain text as specified in templatepanel.ui and functionpanel.ui.
id_source: "generated"
---
## Summary

Audit already connected toolbar buttons in the browser.

## Scope

Writer and Calc toolbar icon presentation and focused tests only.

## Plan

Inspect rendered toolbars and icon lookup. Correct confirmed fallback errors, preserve accessible names and command bindings, verify in browser.

## Verify Steps

Compare pinned LibreOffice toolbar definitions. Check rendered toolbar actions with focused browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T06:50:51.849Z — VERIFY — ok

By: CODER

Note: Two mounted tests and seven browser cases passed. Production build, scoped ESLint and git diff --check passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T06:50:51.173Z, excerpt_hash=sha256:d2fc557751ab762aa8d76fa56c9d5f3f6586473fde876838a99dc2cf5e1da1c8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290644-R4E1E2/blueprint/resolved-snapshot.json
- old_digest: 302d6cbc38a2dc4696eedce4a59db9c7263cbd36f5a072779f722049cab27d25
- current_digest: 302d6cbc38a2dc4696eedce4a59db9c7263cbd36f5a072779f722049cab27d25
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290644-R4E1E2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290644-R4E1E2
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit and repeat focused toolbar checks.

## Findings

Command: npm run test:writer -- WriterContourEditor.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-two-sided-graphic-wrap.spec.ts writer-numbering-toolbar.spec.ts toolbar-navigation.spec.ts writer-table-navigation.spec.ts -g "contour toolbar|flows through both sides|toolbar cycles|numbering object toolbar|formula toolbar dismisses"
Result: pass
Evidence: Original contour bar used Lucide placeholders with an identical pointer for Select and Move Points. All 14 image URLs now decode at 16x16 and are distinct. Verified against svx/uiconfig/ui/floatingcontour.ui and icon-themes/colibre/links.txt. Eleven added SVGs match pinned sources byte for byte.
Scope: Writer contour tools and targeted Writer and Calc toolbar rendering. Filter and Help remain text as specified in templatepanel.ui and functionpanel.ui.

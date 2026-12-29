---
id: "202612290759-AG123S"
title: "Audit remaining text glyphs on connected office toolbars"
result_summary: "Restore Colibre icons for Calc header and footer tools"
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
  updated_at: "2026-12-29T08:00:21.805Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T08:09:52.685Z"
  updated_by: "CODER"
  note: "Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T08:09:55.787Z"
  updated_by: "EVALUATOR"
  note: "Restore Colibre icons for Calc header and footer tools"
  evaluated_sha: "c871c99577c21e894e2a799f157b7eb377b1dcab"
  blueprint_digest: "0971d52f1594a553ea402f47a92fa74b5f9c81d2eda9eb60a30975d3f6982a4b"
  evidence_refs:
    - ".agentplane/tasks/202612290759-AG123S/README.md"
    - ".agentplane/tasks/202612290759-AG123S/quality/20261229-080955787-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290759-AG123S/quality/20261229-080955787-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290759-AG123S/quality/20261229-080955787-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290759-AG123S/blueprint/resolved-snapshot.json"
    - "c871c99577c21e894e2a799f157b7eb377b1dcab"
  findings:
    - "Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images."
commit:
  hash: "c871c99577c21e894e2a799f157b7eb377b1dcab"
  message: "🐛 AG123S code: Restore Colibre icons for Calc header and footer tools"
comments:
  -
    author: "CODER"
    body: "Start: Audit connected toolbar buttons for text substitutions."
  -
    author: "CODER"
    body: "Verified: Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images."
events:
  -
    type: "status"
    at: "2026-12-29T08:00:23.843Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit connected toolbar buttons for text substitutions."
  -
    type: "verify"
    at: "2026-12-29T08:09:52.685Z"
    author: "CODER"
    state: "ok"
    note: "Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images."
  -
    type: "status"
    at: "2026-12-29T08:16:33.610Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images."
doc_version: 3
doc_updated_at: "2026-12-29T08:16:33.612Z"
doc_updated_by: "CODER"
description: "Compare Calc and Writer toolbar projections with pinned UI resources, correct confirmed icon substitutions and verify existing actions."
sections:
  Summary: "Check toolbar icons against upstream resources."
  Scope: "Existing Writer and Calc command buttons, icon projection and focused tests."
  Plan: "Identify text fallbacks on connected toolbars. Verify the original images, use matching resources for confirmed mismatches and test icon rendering and existing commands."
  Verify Steps: "Compare affected buttons with pinned upstream. Run targeted tests, scoped ESLint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T08:09:52.685Z — VERIFY — ok

    By: CODER

    Note: Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:09:46.813Z, excerpt_hash=sha256:2f34c09c65e5eef0cd8efd291f9d4a162d278ebb7f34ad19c4e14f1d4a69a292

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290759-AG123S/blueprint/resolved-snapshot.json
    - old_digest: 0971d52f1594a553ea402f47a92fa74b5f9c81d2eda9eb60a30975d3f6982a4b
    - current_digest: 0971d52f1594a553ea402f47a92fa74b5f9c81d2eda9eb60a30975d3f6982a4b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290759-AG123S

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290759-AG123S
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:calc -- calc-header-footer.test --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/standard-toolbar.spec.ts --timeout=180000
    Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx e2e/calc/standard-toolbar.spec.ts --max-warnings 0)
    Result: pass
    Evidence: Before patch Chromium read a visible B in the Bold button. Verified 10 distinct decoded images at the sizes specified by headerfootercontent.ui and Colibre links.txt at 1280x800 and 390x600. The ODS and XLSX persistence test timed out at 30s during concurrent browser testing and passed on an isolated run with a 120s limit.
    Scope: Connected Calc header and footer commands only. Eight SVGs added and two reused, all byte-identical to the pinned theme.
id_source: "generated"
---
## Summary

Check toolbar icons against upstream resources.

## Scope

Existing Writer and Calc command buttons, icon projection and focused tests.

## Plan

Identify text fallbacks on connected toolbars. Verify the original images, use matching resources for confirmed mismatches and test icon rendering and existing commands.

## Verify Steps

Compare affected buttons with pinned upstream. Run targeted tests, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T08:09:52.685Z — VERIFY — ok

By: CODER

Note: Passed four Calc header and footer tests, two Chromium toolbar scenarios, Vite build, scoped ESLint, git diff --check and byte comparisons for all ten pinned images.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:09:46.813Z, excerpt_hash=sha256:2f34c09c65e5eef0cd8efd291f9d4a162d278ebb7f34ad19c4e14f1d4a69a292

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290759-AG123S/blueprint/resolved-snapshot.json
- old_digest: 0971d52f1594a553ea402f47a92fa74b5f9c81d2eda9eb60a30975d3f6982a4b
- current_digest: 0971d52f1594a553ea402f47a92fa74b5f9c81d2eda9eb60a30975d3f6982a4b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290759-AG123S

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290759-AG123S
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert scoped implementation commit and repeat targeted checks.

## Findings

Command: npm run test:calc -- calc-header-footer.test --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 calc/standard-toolbar.spec.ts --timeout=180000
Command: git diff --check && (cd apps/office && ../../node_modules/.bin/eslint src/sc/browser/presentation/pagedlg/ScHFEditDlg.tsx e2e/calc/standard-toolbar.spec.ts --max-warnings 0)
Result: pass
Evidence: Before patch Chromium read a visible B in the Bold button. Verified 10 distinct decoded images at the sizes specified by headerfootercontent.ui and Colibre links.txt at 1280x800 and 390x600. The ODS and XLSX persistence test timed out at 30s during concurrent browser testing and passed on an isolated run with a 120s limit.
Scope: Connected Calc header and footer commands only. Eight SVGs added and two reused, all byte-identical to the pinned theme.

---
id: "202612291145-XWJBDH"
title: "Align Writer table selection geometry at different zoom levels"
result_summary: "Retain a device hairline on Writer table selections across density changes"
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
  updated_at: "2026-12-29T11:46:15.068Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:50:41.702Z"
  updated_by: "CODER"
  note: "Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:50:42.321Z"
  updated_by: "EVALUATOR"
  note: "Retain a device hairline on Writer table selections across density changes"
  evaluated_sha: "039407da5a3e41837a60ab1cd8d91ccfa7b6ed03"
  blueprint_digest: "8cd778672ba5a0e67072b910b1216464e8a3c7d6760fdcf986e64d02b8644f29"
  evidence_refs:
    - ".agentplane/tasks/202612291145-XWJBDH/README.md"
    - ".agentplane/tasks/202612291145-XWJBDH/quality/20261229-115042321-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291145-XWJBDH/quality/20261229-115042321-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291145-XWJBDH/quality/20261229-115042321-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291145-XWJBDH/blueprint/resolved-snapshot.json"
    - "039407da5a3e41837a60ab1cd8d91ccfa7b6ed03"
  findings:
    - "Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "039407da5a3e41837a60ab1cd8d91ccfa7b6ed03"
  message: "🐛 XWJBDH code: Retain a device hairline on Writer table selections across density changes"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer selection geometry at different zoom levels."
  -
    author: "CODER"
    body: "Verified: Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:46:16.330Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer selection geometry at different zoom levels."
  -
    type: "verify"
    at: "2026-12-29T11:50:41.702Z"
    author: "CODER"
    state: "ok"
    note: "Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:52:39.772Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:52:39.773Z"
doc_updated_by: "CODER"
description: "Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome."
sections:
  Summary: |-
    Align Writer table selection geometry at different zoom levels

    Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.
  Scope: |-
    - In scope: Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.
    - Out of scope: unrelated refactors not required for "Align Writer table selection geometry at different zoom levels".
  Plan: "Compare Writer selection zoom behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing table outline geometry, run targeted checks and close."
  Verify Steps: |-
    1. Compare table selection scale with pinned Writer and drawing-layer source.
    2. Run targeted Writer selection tests including a browser zoom regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:50:41.702Z — VERIFY — ok

    By: CODER

    Note: Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:50:40.969Z, excerpt_hash=sha256:f39371d989a12cb8135d85e2137348edbf69ef060054f2ed17e60b0d66cd1534

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291145-XWJBDH/blueprint/resolved-snapshot.json
    - old_digest: 8cd778672ba5a0e67072b910b1216464e8a3c7d6760fdcf986e64d02b8644f29
    - current_digest: 8cd778672ba5a0e67072b910b1216464e8a3c7d6760fdcf986e64d02b8644f29
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291145-XWJBDH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291145-XWJBDH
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-selection.test.tsx native-table-cursor-rings.test.tsx native-headline-selection.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XWJBDH.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "selection hairline|shared edges of selected|selection over authored|extends past covered fragments|measured page breaks across device pixel ratios" writer-layout-ratios.spec.ts --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: Pinned overlayselection.cxx creates PolyPolygonHairlinePrimitive2D. CairoPixelProcessor2D uses cairo_set_hairline or one device pixel converted to drawing units. On the old build the effective stroke measured two device pixels at ratio 2. The corrected outline measures one device pixel at ratios 1, 2, 1.25 and 1 again without reselecting. Its DOM centerline matches the merged table after each scroll. The temporary configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Writer table selection at browser device scales emulated in Chrome. No separate Writer zoom controls added.
id_source: "generated"
---
## Summary

Align Writer table selection geometry at different zoom levels

Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.

## Scope

- In scope: Verify existing Writer table selection placement and stroke thickness during zoom changes and scrolling. Correct mismatches against pinned Writer overlay behavior and check rendered bounds in Chrome.
- Out of scope: unrelated refactors not required for "Align Writer table selection geometry at different zoom levels".

## Plan

Compare Writer selection zoom behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing table outline geometry, run targeted checks and close.

## Verify Steps

1. Compare table selection scale with pinned Writer and drawing-layer source.
2. Run targeted Writer selection tests including a browser zoom regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:50:41.702Z — VERIFY — ok

By: CODER

Note: Passed 18 targeted Writer tests in 3 files, 5 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:50:40.969Z, excerpt_hash=sha256:f39371d989a12cb8135d85e2137348edbf69ef060054f2ed17e60b0d66cd1534

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291145-XWJBDH/blueprint/resolved-snapshot.json
- old_digest: 8cd778672ba5a0e67072b910b1216464e8a3c7d6760fdcf986e64d02b8644f29
- current_digest: 8cd778672ba5a0e67072b910b1216464e8a3c7d6760fdcf986e64d02b8644f29
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291145-XWJBDH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291145-XWJBDH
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-selection.test.tsx native-table-cursor-rings.test.tsx native-headline-selection.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.XWJBDH.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "selection hairline|shared edges of selected|selection over authored|extends past covered fragments|measured page breaks across device pixel ratios" writer-layout-ratios.spec.ts --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: Pinned overlayselection.cxx creates PolyPolygonHairlinePrimitive2D. CairoPixelProcessor2D uses cairo_set_hairline or one device pixel converted to drawing units. On the old build the effective stroke measured two device pixels at ratio 2. The corrected outline measures one device pixel at ratios 1, 2, 1.25 and 1 again without reselecting. Its DOM centerline matches the merged table after each scroll. The temporary configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Writer table selection at browser device scales emulated in Chrome. No separate Writer zoom controls added.

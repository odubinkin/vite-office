---
id: "202612291138-MXMAY2"
title: "Join adjacent Writer table selection outlines"
result_summary: "Join adjacent Writer cell selection outlines across merged edges"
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
  updated_at: "2026-12-29T11:39:12.983Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:43:26.187Z"
  updated_by: "CODER"
  note: "Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:43:26.743Z"
  updated_by: "EVALUATOR"
  note: "Join adjacent Writer cell selection outlines across merged edges"
  evaluated_sha: "32ccdaf8abf83b7fb3123d9fecd59b75662f1e2a"
  blueprint_digest: "07f70071f66ffd1c85588461739faeb458af39854a1eee8e8c97e7004bf49e04"
  evidence_refs:
    - ".agentplane/tasks/202612291138-MXMAY2/README.md"
    - ".agentplane/tasks/202612291138-MXMAY2/quality/20261229-114326743-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291138-MXMAY2/quality/20261229-114326743-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291138-MXMAY2/quality/20261229-114326743-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291138-MXMAY2/blueprint/resolved-snapshot.json"
    - "32ccdaf8abf83b7fb3123d9fecd59b75662f1e2a"
  findings:
    - "Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "32ccdaf8abf83b7fb3123d9fecd59b75662f1e2a"
  message: "🐛 MXMAY2 code: Join adjacent Writer cell selection outlines across merged edges"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer table selection outlines at common edges."
  -
    author: "CODER"
    body: "Verified: Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:39:13.441Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer table selection outlines at common edges."
  -
    type: "verify"
    at: "2026-12-29T11:43:26.187Z"
    author: "CODER"
    state: "ok"
    note: "Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:44:55.606Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:44:55.608Z"
doc_updated_by: "CODER"
description: "Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact."
sections:
  Summary: |-
    Join adjacent Writer table selection outlines

    Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.
  Scope: |-
    - In scope: Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.
    - Out of scope: unrelated refactors not required for "Join adjacent Writer table selection outlines".
  Plan: "Compare Writer table selection outlines to pinned Writer, reproduce discrepancies in targeted tests, fix existing selection borders, run targeted checks and close."
  Verify Steps: |-
    1. Compare selection outlines with pinned Writer and drawing-layer source.
    2. Run targeted Writer selection tests including browser checks of shared edges and merged cells.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:43:26.187Z — VERIFY — ok

    By: CODER

    Note: Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:43:25.451Z, excerpt_hash=sha256:0bae1161902a75b26f8ccff20719284aacdde2660308108e31cd3e1d89cabc03

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291138-MXMAY2/blueprint/resolved-snapshot.json
    - old_digest: 07f70071f66ffd1c85588461739faeb458af39854a1eee8e8c97e7004bf49e04
    - current_digest: 07f70071f66ffd1c85588461739faeb458af39854a1eee8e8c97e7004bf49e04
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291138-MXMAY2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291138-MXMAY2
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
    Command: cd apps/office && npm run test:writer -- WriterTableBackground native-table-selection native-table-cursor-rings native-headline-selection native-merge-cells native-table-pointer --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.MXMAY2.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "shared edges of selected|Writer merges the entire table|Writer Select Table skips|selected outer cells with a leading nested table using Delete|selection over authored|extends past covered fragments|Writer row selection paints|Escape releases a backward table|Writer protects selected cells|Writer headline arrows retain|Table Cell Background Color" writer-native-table-selection.spec.ts writer-viewport.spec.ts --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/src/vcl/browser/styles.css apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: Pinned viscrs.cxx SwShellTableCursor::FillRects follows cell continuations. overlayselection.cxx combines rectangle outlines before drawing the border. A selected vertical merge next to two ordinary cells had three independent outlines before correction. The mounted Chrome test now measures only the outer perimeter and verifies pointer pass-through, print media suppression and Escape. Multi-page reversal checks separate fragment outlines. The temporary configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Writer table selection display, including merged and continued cells. Browser print media was emulated.
id_source: "generated"
---
## Summary

Join adjacent Writer table selection outlines

Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.

## Scope

- In scope: Match the upstream outer outline for existing selected Writer table cells, including merged edges and independent table fragments. Keep authored borders, print and pointer behavior intact.
- Out of scope: unrelated refactors not required for "Join adjacent Writer table selection outlines".

## Plan

Compare Writer table selection outlines to pinned Writer, reproduce discrepancies in targeted tests, fix existing selection borders, run targeted checks and close.

## Verify Steps

1. Compare selection outlines with pinned Writer and drawing-layer source.
2. Run targeted Writer selection tests including browser checks of shared edges and merged cells.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:43:26.187Z — VERIFY — ok

By: CODER

Note: Passed 113 targeted Writer tests in 12 files, 12 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:43:25.451Z, excerpt_hash=sha256:0bae1161902a75b26f8ccff20719284aacdde2660308108e31cd3e1d89cabc03

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291138-MXMAY2/blueprint/resolved-snapshot.json
- old_digest: 07f70071f66ffd1c85588461739faeb458af39854a1eee8e8c97e7004bf49e04
- current_digest: 07f70071f66ffd1c85588461739faeb458af39854a1eee8e8c97e7004bf49e04
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291138-MXMAY2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291138-MXMAY2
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
Command: cd apps/office && npm run test:writer -- WriterTableBackground native-table-selection native-table-cursor-rings native-headline-selection native-merge-cells native-table-pointer --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.MXMAY2.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "shared edges of selected|Writer merges the entire table|Writer Select Table skips|selected outer cells with a leading nested table using Delete|selection over authored|extends past covered fragments|Writer row selection paints|Escape releases a backward table|Writer protects selected cells|Writer headline arrows retain|Table Cell Background Color" writer-native-table-selection.spec.ts writer-viewport.spec.ts --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/editor/WriterEditableTable.tsx apps/office/src/sw/browser/editor/WriterTableSelectionOutline.tsx apps/office/src/vcl/browser/styles.css apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: Pinned viscrs.cxx SwShellTableCursor::FillRects follows cell continuations. overlayselection.cxx combines rectangle outlines before drawing the border. A selected vertical merge next to two ordinary cells had three independent outlines before correction. The mounted Chrome test now measures only the outer perimeter and verifies pointer pass-through, print media suppression and Escape. Multi-page reversal checks separate fragment outlines. The temporary configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Writer table selection display, including merged and continued cells. Browser print media was emulated.

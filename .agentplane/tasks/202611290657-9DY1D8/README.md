---
id: "202611290657-9DY1D8"
title: "Paginate Writer floating tables with the native split item"
result_summary: "Connected native floating table splitting to Writer page layout and browser editing."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611290646-XVWTAC"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:57:23.140Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T07:05:18.235Z"
  updated_by: "CODER"
  note: "43 focused Writer and 8 Chromium cases passed. Production build, scoped lint and formatting, provenance, boundaries, file size, JSDoc and policy routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T07:05:34.849Z"
  updated_by: "EVALUATOR"
  note: "The native split item now controls physical page continuations of eligible floating tables, with editable source cells, repeated headings and reversible frame properties."
  evaluated_sha: "d49f256b2c446904a9cd42d989d8beda5b86588b"
  blueprint_digest: "b342daa3bb6df02b8d422690084026fa08836b87c45d4a50ad46748e1a245dec"
  evidence_refs:
    - ".agentplane/tasks/202611290657-9DY1D8/README.md"
    - ".agentplane/tasks/202611290657-9DY1D8/quality/20261129-070534849-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290657-9DY1D8/quality/20261129-070534849-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290657-9DY1D8/quality/20261129-070534849-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290657-9DY1D8/blueprint/resolved-snapshot.json"
    - "43 targeted Writer cases, 8 Chromium cases, production build and static gates."
  findings:
    - "The core preserves original table and fly identity and can find the physical page of each original data row. Browser verifies ordinary table regressions and the floating enable/disable path."
commit:
  hash: "d49f256b2c446904a9cd42d989d8beda5b86588b"
  message: "🧩 9DY1D8 code: Paginate native Writer floating tables"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native floating table row continuations use the original Fly Split item, editable rows and repeated headlines. 43 Writer and 8 Chromium cases passed."
events:
  -
    type: "status"
    at: "2026-11-29T06:57:28.627Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T07:05:18.235Z"
    author: "CODER"
    state: "ok"
    note: "43 focused Writer and 8 Chromium cases passed. Production build, scoped lint and formatting, provenance, boundaries, file size, JSDoc and policy routing passed."
  -
    type: "status"
    at: "2026-11-29T07:06:37.486Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native floating table row continuations use the original Fly Split item, editable rows and repeated headlines. 43 Writer and 8 Chromium cases passed."
doc_version: 3
doc_updated_at: "2026-11-29T07:06:37.487Z"
doc_updated_by: "CODER"
description: "Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium."
sections:
  Summary: |-
    Paginate Writer floating tables with the native split item

    Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.
  Scope: |-
    - In scope: Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.
    - Out of scope: unrelated refactors not required for "Paginate Writer floating tables with the native split item".
  Plan: "Feed measured rows of eligible single-table body flies into the existing Writer page formatter. Carry the retained model frame/table and row range through physical page fragments and paint them through the native editable frame/table views. Preserve repeated headings, size exchange and settings, verify split enable/disable with targeted tests only."
  Verify Steps: |-
    1. Verify a body-anchored fly master and its original rows continue onto subsequent page fragments without duplicating model nodes.
    2. Verify native split enable/disable and repeated header rows, including through the Frame dialog in Chromium.
    3. Run scoped Writer layout, frame, and browser tests, production build, and static checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T07:05:18.235Z — VERIFY — ok

    By: CODER

    Note: 43 focused Writer and 8 Chromium cases passed. Production build, scoped lint and formatting, provenance, boundaries, file size, JSDoc and policy routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:05:17.669Z, excerpt_hash=sha256:85084638125b4c1db23ba8aa3226b3d60c92d28fdba9be88384326086ec8a898

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290657-9DY1D8/blueprint/resolved-snapshot.json
    - old_digest: b342daa3bb6df02b8d422690084026fa08836b87c45d4a50ad46748e1a245dec
    - current_digest: b342daa3bb6df02b8d422690084026fa08836b87c45d4a50ad46748e1a245dec
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290657-9DY1D8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290657-9DY1D8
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
    ### Implementation

    - The native split item now admits a single-table fly anchored to a represented body paragraph into Writer's row formatter. The page records retain the original fly format, table, and row intervals. A continuation paints the original table view with repeated headers and editable source rows while the document keeps one original fly and table.
    - The master carries the authored positive vertical offset. Physical row lookup resolves both original table cells and repeated-headline source positions. Measurement and paint use the same available width inside the fly border. SwFormatFlySplit changes through the document format operation invalidate the normal layout and join or restore continuations.
    - Consulted pinned `SwFlyFrame::IsFlySplitAllowed`, `SwFrame::GetNextFlyLeaf`, native table flow, and the `testSplitFly3Pages`, `testSplitFlyEnable`, and `testSplitFlyDisable` regression cases. The exploratory core fixture was adjusted to use the actual document format operation and to budget the original style's 114-twip upper and lower spacing.

    ### Verification

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/core/layout/native-table-layout-split.test.ts src/sw/source/core/layout/native-formatted-cursor-frame-reuse.test.ts src/sw/source/core/layout/native-table-follow.test.ts src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/browser/editor/native-table-layout-split.test.tsx src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/browser/editor/native-table-headlines.test.tsx --maxWorkers 2`. Result: pass. Evidence: 43 cases in eight files. Scope: physical row placement, repeated header identity and row-to-page lookup, shared layout ownership, selected frame and neighboring table behavior.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 65000 --output output/playwright/writer-paged-fly-final-results writer-native-table-layout-split.spec.ts writer-frame-properties.spec.ts`. Result: pass. Evidence: eight Chromium cases. Scope: a three-page floating table, editable continuation, repeated headings, disable in Frame Properties and Undo, ordinary body tables and frame dialogs.
    - Commands: `npm run build -w @vite-office/office`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Scope: production build, touched paths, registered implementation boundaries and canonical task routing.

    ### Remaining native responsibilities

    This slice uses the represented row-boundary pagination. The native split-row path, nested and multi-column layouts, character anchors away from the start of a body paragraph, negative or bottom-up offsets, and concurrent side-by-side text around split fragments need additional layout work. The CSS surface paints prepared fragments of the original format using the existing Writer table geometry owner. The full test suite was excluded under the goal's testing constraint.
id_source: "generated"
---
## Summary

Paginate Writer floating tables with the native split item

Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.

## Scope

- In scope: Connect body-anchored single-table frame split to native table rows and Writer page layout. Paint editable master and continuation occurrences, preserve source table ownership and repeated headers, and verify enable/disable in Writer and Chromium.
- Out of scope: unrelated refactors not required for "Paginate Writer floating tables with the native split item".

## Plan

Feed measured rows of eligible single-table body flies into the existing Writer page formatter. Carry the retained model frame/table and row range through physical page fragments and paint them through the native editable frame/table views. Preserve repeated headings, size exchange and settings, verify split enable/disable with targeted tests only.

## Verify Steps

1. Verify a body-anchored fly master and its original rows continue onto subsequent page fragments without duplicating model nodes.
2. Verify native split enable/disable and repeated header rows, including through the Frame dialog in Chromium.
3. Run scoped Writer layout, frame, and browser tests, production build, and static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T07:05:18.235Z — VERIFY — ok

By: CODER

Note: 43 focused Writer and 8 Chromium cases passed. Production build, scoped lint and formatting, provenance, boundaries, file size, JSDoc and policy routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:05:17.669Z, excerpt_hash=sha256:85084638125b4c1db23ba8aa3226b3d60c92d28fdba9be88384326086ec8a898

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290657-9DY1D8/blueprint/resolved-snapshot.json
- old_digest: b342daa3bb6df02b8d422690084026fa08836b87c45d4a50ad46748e1a245dec
- current_digest: b342daa3bb6df02b8d422690084026fa08836b87c45d4a50ad46748e1a245dec
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290657-9DY1D8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290657-9DY1D8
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

### Implementation

- The native split item now admits a single-table fly anchored to a represented body paragraph into Writer's row formatter. The page records retain the original fly format, table, and row intervals. A continuation paints the original table view with repeated headers and editable source rows while the document keeps one original fly and table.
- The master carries the authored positive vertical offset. Physical row lookup resolves both original table cells and repeated-headline source positions. Measurement and paint use the same available width inside the fly border. SwFormatFlySplit changes through the document format operation invalidate the normal layout and join or restore continuations.
- Consulted pinned `SwFlyFrame::IsFlySplitAllowed`, `SwFrame::GetNextFlyLeaf`, native table flow, and the `testSplitFly3Pages`, `testSplitFlyEnable`, and `testSplitFlyDisable` regression cases. The exploratory core fixture was adjusted to use the actual document format operation and to budget the original style's 114-twip upper and lower spacing.

### Verification

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/core/layout/native-table-layout-split.test.ts src/sw/source/core/layout/native-formatted-cursor-frame-reuse.test.ts src/sw/source/core/layout/native-table-follow.test.ts src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/browser/editor/native-table-layout-split.test.tsx src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/browser/editor/native-table-headlines.test.tsx --maxWorkers 2`. Result: pass. Evidence: 43 cases in eight files. Scope: physical row placement, repeated header identity and row-to-page lookup, shared layout ownership, selected frame and neighboring table behavior.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 65000 --output output/playwright/writer-paged-fly-final-results writer-native-table-layout-split.spec.ts writer-frame-properties.spec.ts`. Result: pass. Evidence: eight Chromium cases. Scope: a three-page floating table, editable continuation, repeated headings, disable in Frame Properties and Undo, ordinary body tables and frame dialogs.
- Commands: `npm run build -w @vite-office/office`, scoped ESLint and Prettier, `git diff --check`, `npm run check:source-provenance`, `npm run check:source-tree`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:docs`, and `node .agentplane/policy/check-routing.mjs`. Result: pass. Scope: production build, touched paths, registered implementation boundaries and canonical task routing.

### Remaining native responsibilities

This slice uses the represented row-boundary pagination. The native split-row path, nested and multi-column layouts, character anchors away from the start of a body paragraph, negative or bottom-up offsets, and concurrent side-by-side text around split fragments need additional layout work. The CSS surface paints prepared fragments of the original format using the existing Writer table geometry owner. The full test suite was excluded under the goal's testing constraint.

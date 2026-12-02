---
id: "202612021011-XTXE47"
title: "Connect Calc tracked-change highlighting and filters"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612020951-7SPSWE"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:12:09.554Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect the original imported tracked-change display and filters."
events:
  -
    type: "status"
    at: "2026-12-02T10:12:10.148Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original imported tracked-change display and filters."
doc_version: 3
doc_updated_at: "2026-12-02T10:28:52.479Z"
doc_updated_by: "CODER"
description: "Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges."
sections:
  Summary: |-
    Connect Calc tracked-change highlighting and filters

    Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
  Scope: |-
    - In scope: Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
    - Out of scope: unrelated refactors not required for "Connect Calc tracked-change highlighting and filters".
  Plan: "Port ScChangeViewSettings and the original action admission and formatting helpers. Connect the modeless Show Changes slot to the original filters and range picker and render visible change ranges and move sources in the actual worksheet panes. Verify represented imported actions and preserve the native volatile viewing settings and original change metadata. Recording new changes and applying or rejecting imported edits require their own document mutation workflows."
  Verify Steps: "Run scoped one-worker Calc tests for loaded ODS change history, source visibility and date, author, comment, range and reviewed-status filters, modeless Show Changes and range selection, mirrored cell and structural markers and the neighboring grid and import modules. Run Office types, scoped style, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-show-changes,calc-sheet-direction,calc-advanced-filter,calc-label-ranges,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/{ods-tracked-cell-content,ods-what-if}.test.ts src/xmloff/source/core/DocumentSettingsContext.test.ts`
      Result: pass.
      Evidence: 25 checks passed in 7 Calc files with one worker.
      Scope: Loaded source changes, date, author, comment and range semantics, reviewed forms, mirrored markers, scoped worksheet UI and ODS.
    - Command: `npm run typecheck --workspace @vite-office/office`
      Result: pass.
      Evidence: Office TypeScript completed cleanly.
      Scope: Office workspace.
    - Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/XTXE47-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/XTXE47-source-paths.txt && node output/calc-next/XTXE47-jsdoc.mjs`
      Result: pass.
      Evidence: Diff, Prettier, ESLint and scoped JSDoc passed for 20 source files.
      Scope: Changed source, test and registry paths.
    - Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
      Result: pass.
      Evidence: Routing, dependencies and file size passed.
      Scope: Repository enforcement and source module boundaries.
    - Command: `node_modules/.bin/tsx output/calc-next/XTXE47-provenance.ts && node_modules/.bin/tsx output/calc-next/XTXE47-semantics.ts && npm run inventory:parity:calc`
      Result: pass.
      Evidence: Pinned provenance passed for 19 modules and the Calc inventory reported zero semantic violations.
      Scope: Calc change view and shared ODF settings.
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-show-changes.test.tsx`
      Result: pass.
      Evidence: 4 focus checks passed after aligning the date defaults and Since Saving normalization with the native shared filter.
      Scope: Final Show Changes implementation and the pinned ODS fixture.
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c vitest.shared.config.ts --maxWorkers 1 --testTimeout 120000 --reporter verbose src/xmloff/source/core/DocumentSettingsContext.test.ts`
      Result: pass.
      Evidence: 3 shared configuration and view contexts tests passed.
      Scope: Existing shared settings types and previously supported view shapes.

    The pinned change-tracking.ods contains the TrackedChangesViewSettings item set in settings.xml. Display changes preserve native file and worker view properties while leaving the document content generation alone, as the pinned dialog does. The source also normalizes the Equal day to an encoded endpoint of 23,595,999 nanoseconds and restores only the first of multiple saved references in the dialog. CALC-938 and CALC-939 preserve those observations. Recording or applying revisions is separate from viewing imported history. Other native drawings, configurable track colors, and the full review descriptions and tooltips are outside the represented view path.
id_source: "generated"
---
## Summary

Connect Calc tracked-change highlighting and filters

Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.

## Scope

- In scope: Expose imported tracked changes in the native Show Changes dialog and worksheet. Add document-owned change-view settings, source filter semantics, and mirrored overlays for represented actions and move ranges.
- Out of scope: unrelated refactors not required for "Connect Calc tracked-change highlighting and filters".

## Plan

Port ScChangeViewSettings and the original action admission and formatting helpers. Connect the modeless Show Changes slot to the original filters and range picker and render visible change ranges and move sources in the actual worksheet panes. Verify represented imported actions and preserve the native volatile viewing settings and original change metadata. Recording new changes and applying or rejecting imported edits require their own document mutation workflows.

## Verify Steps

Run scoped one-worker Calc tests for loaded ODS change history, source visibility and date, author, comment, range and reviewed-status filters, modeless Show Changes and range selection, mirrored cell and structural markers and the neighboring grid and import modules. Run Office types, scoped style, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-show-changes,calc-sheet-direction,calc-advanced-filter,calc-label-ranges,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/{ods-tracked-cell-content,ods-what-if}.test.ts src/xmloff/source/core/DocumentSettingsContext.test.ts`
  Result: pass.
  Evidence: 25 checks passed in 7 Calc files with one worker.
  Scope: Loaded source changes, date, author, comment and range semantics, reviewed forms, mirrored markers, scoped worksheet UI and ODS.
- Command: `npm run typecheck --workspace @vite-office/office`
  Result: pass.
  Evidence: Office TypeScript completed cleanly.
  Scope: Office workspace.
- Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/XTXE47-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/XTXE47-source-paths.txt && node output/calc-next/XTXE47-jsdoc.mjs`
  Result: pass.
  Evidence: Diff, Prettier, ESLint and scoped JSDoc passed for 20 source files.
  Scope: Changed source, test and registry paths.
- Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
  Result: pass.
  Evidence: Routing, dependencies and file size passed.
  Scope: Repository enforcement and source module boundaries.
- Command: `node_modules/.bin/tsx output/calc-next/XTXE47-provenance.ts && node_modules/.bin/tsx output/calc-next/XTXE47-semantics.ts && npm run inventory:parity:calc`
  Result: pass.
  Evidence: Pinned provenance passed for 19 modules and the Calc inventory reported zero semantic violations.
  Scope: Calc change view and shared ODF settings.
- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-show-changes.test.tsx`
  Result: pass.
  Evidence: 4 focus checks passed after aligning the date defaults and Since Saving normalization with the native shared filter.
  Scope: Final Show Changes implementation and the pinned ODS fixture.
- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c vitest.shared.config.ts --maxWorkers 1 --testTimeout 120000 --reporter verbose src/xmloff/source/core/DocumentSettingsContext.test.ts`
  Result: pass.
  Evidence: 3 shared configuration and view contexts tests passed.
  Scope: Existing shared settings types and previously supported view shapes.

The pinned change-tracking.ods contains the TrackedChangesViewSettings item set in settings.xml. Display changes preserve native file and worker view properties while leaving the document content generation alone, as the pinned dialog does. The source also normalizes the Equal day to an encoded endpoint of 23,595,999 nanoseconds and restores only the first of multiple saved references in the dialog. CALC-938 and CALC-939 preserve those observations. Recording or applying revisions is separate from viewing imported history. Other native drawings, configurable track colors, and the full review descriptions and tooltips are outside the represented view path.

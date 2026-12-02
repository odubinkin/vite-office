---
id: "202612021512-PVV2YX"
title: "Resolve Writer anchored objects across hidden tracked deletions"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "Run build and Writer resources, source provenance and boundaries, JSDoc, file size, scoped lint/format, doctor, routing, and diff/status checks. No full test suite."
  - "Run targeted Writer redline, frame anchor, split fly, page story and search tests, including the pinned toggle scenarios."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:12:13.816Z"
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
    body: "Start: Resolve Writer anchored objects across hidden tracked deletions. Guided shortcut created the task, approved the plan, and entered execution."
events:
  -
    type: "status"
    at: "2026-12-02T15:12:13.819Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve Writer anchored objects across hidden tracked deletions. Guided shortcut created the task, approved the plan, and entered execution."
doc_version: 3
doc_updated_at: "2026-12-02T15:25:50.142Z"
doc_updated_by: "CODER"
description: "Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects."
sections:
  Summary: |-
    Resolve Writer anchored objects across hidden tracked deletions

    Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
  Scope: |-
    - In scope: Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
    - Out of scope: unrelated refactors not required for "Resolve Writer anchored objects across hidden tracked deletions".
  Plan: "Port native anchor extent admission and map visible anchor coordinates to the correct master or follow. Reuse the resulting layout anchor for text and graphic paint, page stories, split tables and search. Port pinned redline-frame visibility toggle cases and test hidden anchors and original document ownership."
  Verify Steps: |-
    npm run test:writer -- --maxWorkers 2 WriterRedlineAnchors.test.tsx WriterSearchRedlines.test.tsx WriterSearch.test.tsx view-fly-search.test.ts native-table-layout-split.test.ts native-text-frame-follow native-frame-anchor native-fly-anchor ndgrf.test.ts WriterPageLayout.test.tsx odt-redlines.test.ts odt-frame-anchor.test.ts odt-inline-text-frame.test.ts owned-text-move.test.ts native-search-replace.test.ts

    Run npm run build, npm run check:writer-resources, npm run check:dependencies, npm run check:source-tree, npm run check:source-provenance, npm run check:docs, npm run check:file-size, scoped ESLint and Prettier, ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check. Check git status --short --untracked-files=all before closeout.

    Confirm all seven pinned anchor toggle cases retain the native shape and use the current visibility. Confirm deleted-frame search exclusion, merged page-story placement, native anchor preservation, and ODT round-trip. No full test suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: "The seven pinned testRedlineFrame fixtures exercise UNO model shape cardinality. The port also checks browser attachment and hidden paint separately. The four fixtures with saved deleted content required restoration of adjacent text paragraphs and the original full-para fly anchors through the native ALLFLYS move. The at-paragraph iterator-address behavior is retained and recorded as WRITER-823. Structural tracked deletions and the delete-last-paragraph content move remain outside this checkpoint."
id_source: "generated"
---
## Summary

Resolve Writer anchored objects across hidden tracked deletions

Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.

## Scope

- In scope: Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
- Out of scope: unrelated refactors not required for "Resolve Writer anchored objects across hidden tracked deletions".

## Plan

Port native anchor extent admission and map visible anchor coordinates to the correct master or follow. Reuse the resulting layout anchor for text and graphic paint, page stories, split tables and search. Port pinned redline-frame visibility toggle cases and test hidden anchors and original document ownership.

## Verify Steps

npm run test:writer -- --maxWorkers 2 WriterRedlineAnchors.test.tsx WriterSearchRedlines.test.tsx WriterSearch.test.tsx view-fly-search.test.ts native-table-layout-split.test.ts native-text-frame-follow native-frame-anchor native-fly-anchor ndgrf.test.ts WriterPageLayout.test.tsx odt-redlines.test.ts odt-frame-anchor.test.ts odt-inline-text-frame.test.ts owned-text-move.test.ts native-search-replace.test.ts

Run npm run build, npm run check:writer-resources, npm run check:dependencies, npm run check:source-tree, npm run check:source-provenance, npm run check:docs, npm run check:file-size, scoped ESLint and Prettier, ap doctor, node .agentplane/policy/check-routing.mjs and git diff --check. Check git status --short --untracked-files=all before closeout.

Confirm all seven pinned anchor toggle cases retain the native shape and use the current visibility. Confirm deleted-frame search exclusion, merged page-story placement, native anchor preservation, and ODT round-trip. No full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The seven pinned testRedlineFrame fixtures exercise UNO model shape cardinality. The port also checks browser attachment and hidden paint separately. The four fixtures with saved deleted content required restoration of adjacent text paragraphs and the original full-para fly anchors through the native ALLFLYS move. The at-paragraph iterator-address behavior is retained and recorded as WRITER-823. Structural tracked deletions and the delete-last-paragraph content move remain outside this checkpoint.

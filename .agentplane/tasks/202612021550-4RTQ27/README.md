---
id: "202612021550-4RTQ27"
title: "Navigate and comment on Writer tracked changes"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "Run focused Writer tracked-change command, dialog, search and ODF tests and the generated Writer resource and standard source checks. No full test suite."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:50:43.704Z"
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
    body: "Start: Navigate and comment on Writer tracked changes. Guided shortcut created the task, approved the plan, and entered execution."
events:
  -
    type: "status"
    at: "2026-12-02T15:50:43.705Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Navigate and comment on Writer tracked changes. Guided shortcut created the task, approved the plan, and entered execution."
doc_version: 3
doc_updated_at: "2026-12-02T16:05:03.549Z"
doc_updated_by: "CODER"
description: "Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog."
sections:
  Summary: |-
    Navigate and comment on Writer tracked changes

    Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.
  Scope: |-
    - In scope: Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.
    - Out of scope: unrelated refactors not required for "Navigate and comment on Writer tracked changes".
  Plan: "Port the native range lookup and travel behavior, bind the generated slot IDs and request arguments, and use the existing Writer dialog controller for the comment dialog. Persist comments through the existing ODF and Worker paths. Verify navigation, range selection, disabled states, comment editing, travel, cancel and save/reopen with focused tests."
  Verify Steps: |-
    1. Run `npm run test:writer -- --maxWorkers 2 WriterTrackedChangeNavigation.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx WriterTableRedlines.test.tsx WriterSearchPreferences.test.tsx WriterMenuBar.test.tsx odt-redlines.test.ts`. Expected: pinned wrap and Select All regressions, menu and dialog travel, cancel and save, hidden changes, Writer search and ODF neighboring tests pass.
    2. Run `npm run build` and `npm run check:writer-resources`. Expected: the production build and generated native command contract pass.
    3. Run `npm run check:dependencies`, `npm run check:docs`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, and `node .agentplane/policy/check-routing.mjs`. Run scoped ESLint and Prettier and `git diff --check`. Expected: code, registry and routing gates pass.
    4. Run `ap doctor` and record verification and evaluator evidence. Run the repository Graphify finish wrapper and verify the task is DONE with a clean checkout. Do not run the full test suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Navigate and comment on Writer tracked changes

Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.

## Scope

- In scope: Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.
- Out of scope: unrelated refactors not required for "Navigate and comment on Writer tracked changes".

## Plan

Port the native range lookup and travel behavior, bind the generated slot IDs and request arguments, and use the existing Writer dialog controller for the comment dialog. Persist comments through the existing ODF and Worker paths. Verify navigation, range selection, disabled states, comment editing, travel, cancel and save/reopen with focused tests.

## Verify Steps

1. Run `npm run test:writer -- --maxWorkers 2 WriterTrackedChangeNavigation.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx WriterTableRedlines.test.tsx WriterSearchPreferences.test.tsx WriterMenuBar.test.tsx odt-redlines.test.ts`. Expected: pinned wrap and Select All regressions, menu and dialog travel, cancel and save, hidden changes, Writer search and ODF neighboring tests pass.
2. Run `npm run build` and `npm run check:writer-resources`. Expected: the production build and generated native command contract pass.
3. Run `npm run check:dependencies`, `npm run check:docs`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, and `node .agentplane/policy/check-routing.mjs`. Run scoped ESLint and Prettier and `git diff --check`. Expected: code, registry and routing gates pass.
4. Run `ap doctor` and record verification and evaluator evidence. Run the repository Graphify finish wrapper and verify the task is DONE with a clean checkout. Do not run the full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

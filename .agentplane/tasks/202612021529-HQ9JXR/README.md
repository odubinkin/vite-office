---
id: "202612021529-HQ9JXR"
title: "Display tracked Writer table rows and cells in their native layout"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 4
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "Run production build, resource and source checks, scoped lint and format, doctor, policy routing and clean diff. No full test suite."
  - "npm run test:writer -- --maxWorkers 2 WriterTableRedlines.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx native-table-layout-split.test.ts native-table-frame native-table-headline odt-table-roundtrip.test.ts native-row-cell-export-items.test.ts odt-redlines.test.ts"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:29:58.290Z"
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
    body: "Start: Display tracked Writer table rows and cells in their native layout. Guided shortcut created the task, approved the plan, and entered execution."
events:
  -
    type: "status"
    at: "2026-12-02T15:29:58.291Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Display tracked Writer table rows and cells in their native layout. Guided shortcut created the task, approved the plan, and entered execution."
doc_version: 3
doc_updated_at: "2026-12-02T15:29:58.291Z"
doc_updated_by: "CODER"
description: "Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures."
sections:
  Summary: |-
    Display tracked Writer table rows and cells in their native layout

    Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.
  Scope: |-
    - In scope: Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.
    - Out of scope: unrelated refactors not required for "Display tracked Writer table rows and cells in their native layout".
  Plan: "Use the original frame-format item and ranges as the cross-module contract. Port row and cell redline classification in the table model, honor it when constructing and paginating table frames, and paint native backgrounds. Preserve original model indices, selections across visible cells and export ownership. Round-trip the item through the existing ODF and Worker paths. Verify both pinned fixtures, partial cell coverage, empty and fully hidden tables, and nearby table and search behavior."
  Verify Steps: |-
    PLANNER fallback scaffold. Replace with task-specific acceptance checks when PLANNER context is available.

    1. Run `npm run test:writer -- --maxWorkers 2 WriterTableRedlines.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx native-table-layout-split.test.ts native-table-frame native-table-headline odt-table-roundtrip.test.ts native-row-cell-export-items.test.ts odt-redlines.test.ts`. Expected: it succeeds and confirms the requested outcome for this task.
    2. Run `Run production build, resource and source checks, scoped lint and format, doctor, policy routing and clean diff. No full test suite.`. Expected: it succeeds and confirms the requested outcome for this task.
    3. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
    4. Compare the final result against the task summary and touched scope. Expected: remaining follow-up is either resolved or explicit in ## Findings.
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

Display tracked Writer table rows and cells in their native layout

Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.

## Scope

- In scope: Connect tracked table row and cell changes already represented by model redlines to Writer view geometry, author backgrounds and searchable text. Port the native HasTextChangesOnly row and cell attribute classification with ODF and document Worker transfer. Include native full-table hiding when all rows are deleted and the pinned table layout and paint fixtures.
- Out of scope: unrelated refactors not required for "Display tracked Writer table rows and cells in their native layout".

## Plan

Use the original frame-format item and ranges as the cross-module contract. Port row and cell redline classification in the table model, honor it when constructing and paginating table frames, and paint native backgrounds. Preserve original model indices, selections across visible cells and export ownership. Round-trip the item through the existing ODF and Worker paths. Verify both pinned fixtures, partial cell coverage, empty and fully hidden tables, and nearby table and search behavior.

## Verify Steps

PLANNER fallback scaffold. Replace with task-specific acceptance checks when PLANNER context is available.

1. Run `npm run test:writer -- --maxWorkers 2 WriterTableRedlines.test.tsx WriterSearchRedlines.test.tsx WriterRedlineAnchors.test.tsx native-table-layout-split.test.ts native-table-frame native-table-headline odt-table-roundtrip.test.ts native-row-cell-export-items.test.ts odt-redlines.test.ts`. Expected: it succeeds and confirms the requested outcome for this task.
2. Run `Run production build, resource and source checks, scoped lint and format, doctor, policy routing and clean diff. No full test suite.`. Expected: it succeeds and confirms the requested outcome for this task.
3. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
4. Compare the final result against the task summary and touched scope. Expected: remaining follow-up is either resolved or explicit in ## Findings.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

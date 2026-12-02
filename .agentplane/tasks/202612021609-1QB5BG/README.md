---
id: "202612021609-1QB5BG"
title: "Connect Writer page style footnote settings"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "npm run test:writer -- --maxWorkers 2 WriterPageStyle WriterPageFootnote docst.test.ts"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:09:37.707Z"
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
    body: "Start: connect the original Footnote area page, native page style item exchange and saved page settings."
events:
  -
    type: "status"
    at: "2026-12-02T16:09:38.061Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Footnote area page, native page style item exchange and saved page settings."
doc_version: 3
doc_updated_at: "2026-12-02T16:18:24.234Z"
doc_updated_by: "CODER"
description: "Expose the existing page-owned footnote settings through the native Page Style Footnote tab. Complete the native footnote item, geometry and ODF properties needed by the dialog and keep them across existing document style, Worker and save paths. Use targeted tests."
sections:
  Summary: |-
    Connect Writer page style footnote settings

    Expose the existing page-owned footnote settings through the native Page Style Footnote tab. Complete the native footnote item, geometry and ODF properties needed by the dialog and keep them across existing document style, Worker and save paths. Use targeted tests.
  Scope: |-
    - In scope: Expose the existing page-owned footnote settings through the native Page Style Footnote tab. Complete the native footnote item, geometry and ODF properties needed by the dialog and keep them across existing document style, Worker and save paths. Use targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Writer page style footnote settings".
  Plan: "Implement the native Footnote area page, use FN_PARAM_FTN_INFO in the existing Page Style exchange, complete the page model and ODF/Worker transport, and verify standalone and named page styles through targeted regressions."
  Verify Steps: |-
    1. Run `npm run test:writer -- --maxWorkers 2 WriterPage docst.test.ts odt-page`. Expected: native Footnote tab, page style ownership, cancel, undo and redo, Worker and ODF tests pass, including the pinned tdf113289 regression.
    2. Run `npm run test:calc -- --maxWorkers 2 ods-page-master.test.ts` to verify the neighboring shared page XML map.
    3. Run `npm run build`, source tree and provenance checks, dependency and documentation checks, file size check, scoped ESLint and Prettier, `git diff --check`, and routing checks. Expected: pass.
    4. Run `ap doctor`, record verification and evaluator evidence, and close through the repository Graphify finish wrapper. The checkout should be clean. Run only targeted tests.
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

Connect Writer page style footnote settings

Expose the existing page-owned footnote settings through the native Page Style Footnote tab. Complete the native footnote item, geometry and ODF properties needed by the dialog and keep them across existing document style, Worker and save paths. Use targeted tests.

## Scope

- In scope: Expose the existing page-owned footnote settings through the native Page Style Footnote tab. Complete the native footnote item, geometry and ODF properties needed by the dialog and keep them across existing document style, Worker and save paths. Use targeted tests.
- Out of scope: unrelated refactors not required for "Connect Writer page style footnote settings".

## Plan

Implement the native Footnote area page, use FN_PARAM_FTN_INFO in the existing Page Style exchange, complete the page model and ODF/Worker transport, and verify standalone and named page styles through targeted regressions.

## Verify Steps

1. Run `npm run test:writer -- --maxWorkers 2 WriterPage docst.test.ts odt-page`. Expected: native Footnote tab, page style ownership, cancel, undo and redo, Worker and ODF tests pass, including the pinned tdf113289 regression.
2. Run `npm run test:calc -- --maxWorkers 2 ods-page-master.test.ts` to verify the neighboring shared page XML map.
3. Run `npm run build`, source tree and provenance checks, dependency and documentation checks, file size check, scoped ESLint and Prettier, `git diff --check`, and routing checks. Expected: pass.
4. Run `ap doctor`, record verification and evaluator evidence, and close through the repository Graphify finish wrapper. The checkout should be clean. Run only targeted tests.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

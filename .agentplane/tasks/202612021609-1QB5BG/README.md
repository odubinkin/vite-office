---
id: "202612021609-1QB5BG"
title: "Connect Writer page style footnote settings"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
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
doc_updated_at: "2026-12-02T16:09:38.061Z"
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
    1. Run `npm run test:writer -- --maxWorkers 2 WriterPageStyle WriterPageFootnote docst.test.ts`. Expected: native Footnote tab, geometry, apply and cancel, page-style ownership, ODF and Worker coverage pass.
    2. Run `npm run build`, source tree and provenance checks, dependency and documentation checks, file size check, scoped lint and format, `git diff --check`, and routing checks. Expected: pass.
    3. Run `ap doctor`, record verification and evaluator evidence, and close through the repository Graphify finish wrapper. The checkout should be clean. Run only focused tests.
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

1. Run `npm run test:writer -- --maxWorkers 2 WriterPageStyle WriterPageFootnote docst.test.ts`. Expected: native Footnote tab, geometry, apply and cancel, page-style ownership, ODF and Worker coverage pass.
2. Run `npm run build`, source tree and provenance checks, dependency and documentation checks, file size check, scoped lint and format, `git diff --check`, and routing checks. Expected: pass.
3. Run `ap doctor`, record verification and evaluator evidence, and close through the repository Graphify finish wrapper. The checkout should be clean. Run only focused tests.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

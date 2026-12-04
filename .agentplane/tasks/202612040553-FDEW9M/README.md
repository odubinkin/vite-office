---
id: "202612040553-FDEW9M"
title: "Connect the native Calc Sort dialog and worksheet sort options"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "sort"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:54:05.467Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T05:54:13.236Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T05:54:13.236Z"
doc_updated_by: "CODER"
description: "Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run."
sections:
  Summary: |-
    Connect the native Calc Sort dialog and worksheet sort options

    Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.
  Scope: |-
    - In scope: Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.
    - Out of scope: unrelated refactors not required for "Connect the native Calc Sort dialog and worksheet sort options".
  Plan: "Connect the existing Data Sort menu and toolbar metadata to the pinned ScSortDlg Criteria and Options pages, including typed ScSortItem data exchange and original Basic/UNO request flags. Share existing database range discovery and Sort Range confirmation. Carry the original multi-key comparisons and copy-result settings into the native row or column reordering and history owners. Port the pinned decimal/integer natural comparison and use native JS locale collation where suitable. Keep the pinned default reference-update setting, record source quirks and verify only the affected modules."
  Verify Steps: "Replay the pinned naturalSort.py, tdf91305.py and applicable sorting.py Criteria and Options scenarios. Verify field defaults and growth, both directions, header and format controls, natural decimal versus integer and custom comparisons, copy destination parsing and source preservation, formula and note retention, original typed requests, Cancel and Undo/Redo. Run only affected Calc sort, database, ODS descriptors and formula suites. Check TypeScript, scoped ESLint, format and JSDoc, Calc resources, dependencies, file size, provenance and whitespace."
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

Connect the native Calc Sort dialog and worksheet sort options

Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.

## Scope

- In scope: Expose the original Data Sort command, Criteria and Options pages and typed request contract. Complete the represented sort mechanics for multiple keys, both axes, native case and natural/custom comparison, format options and copy destinations. Verify against pinned Calc UI scenarios without a full test run.
- Out of scope: unrelated refactors not required for "Connect the native Calc Sort dialog and worksheet sort options".

## Plan

Connect the existing Data Sort menu and toolbar metadata to the pinned ScSortDlg Criteria and Options pages, including typed ScSortItem data exchange and original Basic/UNO request flags. Share existing database range discovery and Sort Range confirmation. Carry the original multi-key comparisons and copy-result settings into the native row or column reordering and history owners. Port the pinned decimal/integer natural comparison and use native JS locale collation where suitable. Keep the pinned default reference-update setting, record source quirks and verify only the affected modules.

## Verify Steps

Replay the pinned naturalSort.py, tdf91305.py and applicable sorting.py Criteria and Options scenarios. Verify field defaults and growth, both directions, header and format controls, natural decimal versus integer and custom comparisons, copy destination parsing and source preservation, formula and note retention, original typed requests, Cancel and Undo/Redo. Run only affected Calc sort, database, ODS descriptors and formula suites. Check TypeScript, scoped ESLint, format and JSDoc, Calc resources, dependencies, file size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

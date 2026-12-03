---
id: "202612030612-5217RZ"
title: "Connect Calc disjoint source clipboard copy and paste"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T06:12:46.801Z"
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
    body: "Start: bind aligned source areas to the original Calc multi-range clipboard workflow."
events:
  -
    type: "status"
    at: "2026-12-03T06:12:47.443Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind aligned source areas to the original Calc multi-range clipboard workflow."
doc_version: 3
doc_updated_at: "2026-12-03T06:12:47.443Z"
doc_updated_by: "CODER"
description: "Connect the existing ScClipParam row/column range metadata to native disjoint source Copy, regular paste, Paste Special, transpose, reference adjustments, spill reconciliation and block history. Preserve pinned clipboard transfer and source-only admission details."
sections:
  Summary: |-
    Connect Calc disjoint source clipboard copy and paste

    Connect the existing ScClipParam row/column range metadata to native disjoint source Copy, regular paste, Paste Special, transpose, reference adjustments, spill reconciliation and block history. Preserve pinned clipboard transfer and source-only admission details.
  Scope: |-
    - In scope: Connect the existing ScClipParam row/column range metadata to native disjoint source Copy, regular paste, Paste Special, transpose, reference adjustments, spill reconciliation and block history. Preserve pinned clipboard transfer and source-only admission details.
    - Out of scope: unrelated refactors not required for "Connect Calc disjoint source clipboard copy and paste".
  Plan: "Classify original aligned source ranges and keep their native ScClipParam geometry. Implement CopyMultiRangeFromClip over actual sparse clipboard stores and references. Connect regular clipboard, Paste Special and transpose to the packed destination and original undo and spill hooks. Pin filtered selection behavior and documented source asymmetries."
  Verify Steps: |-
    1. Run the disjoint-source clipboard scenarios plus focused clipboard, matrix and reference tests on one worker.
    2. Check Ctrl-click Copy, system clipboard, packed paste and history in Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and registry/provenance checks.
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

Connect Calc disjoint source clipboard copy and paste

Connect the existing ScClipParam row/column range metadata to native disjoint source Copy, regular paste, Paste Special, transpose, reference adjustments, spill reconciliation and block history. Preserve pinned clipboard transfer and source-only admission details.

## Scope

- In scope: Connect the existing ScClipParam row/column range metadata to native disjoint source Copy, regular paste, Paste Special, transpose, reference adjustments, spill reconciliation and block history. Preserve pinned clipboard transfer and source-only admission details.
- Out of scope: unrelated refactors not required for "Connect Calc disjoint source clipboard copy and paste".

## Plan

Classify original aligned source ranges and keep their native ScClipParam geometry. Implement CopyMultiRangeFromClip over actual sparse clipboard stores and references. Connect regular clipboard, Paste Special and transpose to the packed destination and original undo and spill hooks. Pin filtered selection behavior and documented source asymmetries.

## Verify Steps

1. Run the disjoint-source clipboard scenarios plus focused clipboard, matrix and reference tests on one worker.
2. Check Ctrl-click Copy, system clipboard, packed paste and history in Chromium.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and registry/provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

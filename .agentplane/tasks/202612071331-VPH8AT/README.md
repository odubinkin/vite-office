---
id: "202612071331-VPH8AT"
title: "Implement Calc Page Break Preview and native print pagination"
result_summary: "Closed as duplicate of 202612071336-6B46AA."
risk_level: "low"
breaking: false
status: "DONE"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "page-breaks"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T13:34:43.721Z"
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
    body: "Start: connect the original page-break viewport, print pagination, preview zoom, persisted mode and context commands."
  -
    author: "ORCHESTRATOR"
    body: |-
      Verified: 202612071331-VPH8AT is a bookkeeping duplicate of 202612071336-6B46AA (Implement Calc Page Break Preview and native print pagination); no code/config changes are expected in this task and closure is recorded as no-op.

      Reason: The implementation retains the approved scope under the canonical task with code blueprint metadata.
events:
  -
    type: "status"
    at: "2026-12-07T13:34:51.367Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original page-break viewport, print pagination, preview zoom, persisted mode and context commands."
  -
    type: "status"
    at: "2026-12-07T13:36:54.422Z"
    author: "ORCHESTRATOR"
    from: "DOING"
    to: "DONE"
    note: |-
      Verified: 202612071331-VPH8AT is a bookkeeping duplicate of 202612071336-6B46AA (Implement Calc Page Break Preview and native print pagination); no code/config changes are expected in this task and closure is recorded as no-op.

      Reason: The implementation retains the approved scope under the canonical task with code blueprint metadata.
doc_version: 3
doc_updated_at: "2026-12-07T13:36:54.422Z"
doc_updated_by: "ORCHESTRATOR"
description: "Implement Calc worksheet view and kernel pagination code for the native Page Break Preview, automatic boundaries, preview zoom, ODS view state and page-break context controls. Reuse existing print ranges and manual break operations."
sections:
  Summary: |-
    Connect Calc Page Break Preview and native print pagination

    Expose Calc's native Page Break Preview alongside automatic boundaries, preview zoom, ODS view state and page-break context controls. Reuse existing print ranges and manual break operations.
  Scope: |-
    - In scope: Expose Calc's native Page Break Preview alongside automatic boundaries, preview zoom, ODS view state and page-break context controls. Reuse existing print ranges and manual break operations.
    - Out of scope: unrelated refactors not required for "Connect Calc Page Break Preview and native print pagination".
  Plan: |-
    1. Port source-backed Calc page boundary calculation and page-break data from ScTable, ScPrintFunc and ScPageBreakData. Use native print ranges and used-area fallback, page style dimensions and scaling, repeated rows/columns, manual breaks, hidden geometry, and output page ordering. Keep the normal view's page-break guides independent of the preview mode.
    2. Connect the original Normal and Page Break view commands, current mode/state, independent page-break zoom, source ODS and Worker view settings, and the native view-dependent grid presentation. Place printed area shading, automatic/manual boundaries and page numbers using existing pane geometry. Reuse the worksheet and print area commands in the upstream page-break context menu.
    3. Connect Delete All Manual Breaks and Reset Print Scaling to the native view/document and undo owners and preserve the semantics of existing row/column break, print area and page style operations. Resolve downstream invalidation through existing sheet-style/structure notifications. Scope includes Calc core, ui/view, page style/undo, browser grid/slots, ODS/Worker view state, inherited resource generation, targeted tests and scoped provenance. Document any confirmed suspicious pinned behavior while reproducing it.
  Verify Steps: |-
    1. Exercise the original row/column break contract from the pinned UNO tests, page-sized and manually split areas, hidden/repeated ranges, print scaling and ordering. Verify the original View menu modes, pane boundaries and preview-only zoom, page commands, undo/redo, ODS and Worker round trips through the real frame and model.
    2. Use one Vitest worker for targeted print range, page style, row/column geometry, Page Break UI, zoom and view-state suites. Check TypeScript, scoped ESLint/Prettier, docs, Calc resources, dependencies, file size, scoped provenance and diff whitespace. A full suite is outside the user's verification scope.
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

Connect Calc Page Break Preview and native print pagination

Expose Calc's native Page Break Preview alongside automatic boundaries, preview zoom, ODS view state and page-break context controls. Reuse existing print ranges and manual break operations.

## Scope

- In scope: Expose Calc's native Page Break Preview alongside automatic boundaries, preview zoom, ODS view state and page-break context controls. Reuse existing print ranges and manual break operations.
- Out of scope: unrelated refactors not required for "Connect Calc Page Break Preview and native print pagination".

## Plan

1. Port source-backed Calc page boundary calculation and page-break data from ScTable, ScPrintFunc and ScPageBreakData. Use native print ranges and used-area fallback, page style dimensions and scaling, repeated rows/columns, manual breaks, hidden geometry, and output page ordering. Keep the normal view's page-break guides independent of the preview mode.
2. Connect the original Normal and Page Break view commands, current mode/state, independent page-break zoom, source ODS and Worker view settings, and the native view-dependent grid presentation. Place printed area shading, automatic/manual boundaries and page numbers using existing pane geometry. Reuse the worksheet and print area commands in the upstream page-break context menu.
3. Connect Delete All Manual Breaks and Reset Print Scaling to the native view/document and undo owners and preserve the semantics of existing row/column break, print area and page style operations. Resolve downstream invalidation through existing sheet-style/structure notifications. Scope includes Calc core, ui/view, page style/undo, browser grid/slots, ODS/Worker view state, inherited resource generation, targeted tests and scoped provenance. Document any confirmed suspicious pinned behavior while reproducing it.

## Verify Steps

1. Exercise the original row/column break contract from the pinned UNO tests, page-sized and manually split areas, hidden/repeated ranges, print scaling and ordering. Verify the original View menu modes, pane boundaries and preview-only zoom, page commands, undo/redo, ODS and Worker round trips through the real frame and model.
2. Use one Vitest worker for targeted print range, page style, row/column geometry, Page Break UI, zoom and view-state suites. Check TypeScript, scoped ESLint/Prettier, docs, Calc resources, dependencies, file size, scoped provenance and diff whitespace. A full suite is outside the user's verification scope.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612071336-6B46AA"
title: "Implement Calc Page Break Preview and native print pagination"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "page-breaks"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T13:37:49.907Z"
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
    body: "Start: implement native pagination, page-break view mode and existing print controls."
events:
  -
    type: "status"
    at: "2026-12-07T13:39:38.106Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: implement native pagination, page-break view mode and existing print controls."
doc_version: 3
doc_updated_at: "2026-12-07T13:39:38.106Z"
doc_updated_by: "CODER"
description: "Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners."
sections:
  Summary: |-
    Implement Calc Page Break Preview and native print pagination

    Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.
  Scope: |-
    - In scope: Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.
    - Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview and native print pagination".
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

Implement Calc Page Break Preview and native print pagination

Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.

## Scope

- In scope: Implement original Calc Page Break Preview, automatic page boundaries, preview zoom, ODS view state and page-break context controls using the existing print range and manual break owners.
- Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview and native print pagination".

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

---
id: "202612021549-3RA04V"
title: "Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:50:04.853Z"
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
    body: "Start: bind the native Calc edit selection to clipboard commands and browser events."
events:
  -
    type: "status"
    at: "2026-12-02T15:50:05.464Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind the native Calc edit selection to clipboard commands and browser events."
doc_version: 3
doc_updated_at: "2026-12-02T15:50:05.464Z"
doc_updated_by: "CODER"
description: "Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior."
sections:
  Summary: |-
    Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections

    Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.
  Scope: |-
    - In scope: Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections".
  Plan: "Use the native edit selection and independently owned EditTextObject for clipboard transfer, route active edit slots and actual clipboard events through the same workflow, report only available paste formats and preserve async selection admission. Keep worksheet operations and workbook clipboard transfer intact."
  Verify Steps: "Run focused Calc clipboard, cell-edit, format and rich text suites and native EditEngine selection tests. Verify copy/cut/paste via menu and browser events, native rich and plain selections, original formula-line newline rules, selected text before and after asynchronous clipboard calls, cancel and failure, Paste Special supported formats, fields, commit/cancel, and existing worksheet clipboard operations. Run scoped lint, format and JSDoc, Office typecheck, scoped provenance, module boundaries, resources, file size and policy routing. No full suite."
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

Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections

Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.

## Scope

- In scope: Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.
- Out of scope: unrelated refactors not required for "Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections".

## Plan

Use the native edit selection and independently owned EditTextObject for clipboard transfer, route active edit slots and actual clipboard events through the same workflow, report only available paste formats and preserve async selection admission. Keep worksheet operations and workbook clipboard transfer intact.

## Verify Steps

Run focused Calc clipboard, cell-edit, format and rich text suites and native EditEngine selection tests. Verify copy/cut/paste via menu and browser events, native rich and plain selections, original formula-line newline rules, selected text before and after asynchronous clipboard calls, cancel and failure, Paste Special supported formats, fields, commit/cancel, and existing worksheet clipboard operations. Run scoped lint, format and JSDoc, Office typecheck, scoped provenance, module boundaries, resources, file size and policy routing. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202611291114-8RB7KJ"
title: "Edit named Writer paragraph style templates"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:14:50.295Z"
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
    at: "2026-11-29T11:15:09.511Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T11:15:09.511Z"
doc_updated_by: "CODER"
description: "Connect SID_STYLE_EDIT for Paragraph Styles to the physical format collection and upstream template pages. Carry organizer name, parent, next style, automatic update and draft item exchange through Apply, Reset, Reset to Parent, OK and Cancel. Reuse existing native formatting pages and contracts and verify document clients, follow-style behavior and history."
sections:
  Summary: "Open and edit existing named paragraph style templates from the Writer Styles deck and the original EditStyle slot."
  Scope: "Writer style dispatch, native collection and paragraph template exchange, existing browser paragraph/character pages, accompanying focused tests and source registry evidence. Include organizer and current default-visible formatting pages supported by Writer. Preserve direct formatting and intentional document I/O behavior."
  Plan: "Compare the pinned template and paragraph style exchange. Build an independent edit session around the native paragraph format and route EditStyle. Reuse current formatting pages with General, named style actions and native item changes. Validate owner propagation, draft lifecycle, style links and history through targeted tests."
  Verify Steps: "Run focused Writer paragraph, named style, character and format-history tests, Office build, and targeted Chromium settings and Styles scenarios. Verify changing effective style attributes on existing text, following style on Enter, reparenting, Apply, Reset to Parent, cancellation, undo and direct-format isolation. Run touched-source and registry checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert only this task's implementation and keep existing sidebar and direct paragraph commands."
  Findings: ""
id_source: "generated"
---
## Summary

Open and edit existing named paragraph style templates from the Writer Styles deck and the original EditStyle slot.

## Scope

Writer style dispatch, native collection and paragraph template exchange, existing browser paragraph/character pages, accompanying focused tests and source registry evidence. Include organizer and current default-visible formatting pages supported by Writer. Preserve direct formatting and intentional document I/O behavior.

## Plan

Compare the pinned template and paragraph style exchange. Build an independent edit session around the native paragraph format and route EditStyle. Reuse current formatting pages with General, named style actions and native item changes. Validate owner propagation, draft lifecycle, style links and history through targeted tests.

## Verify Steps

Run focused Writer paragraph, named style, character and format-history tests, Office build, and targeted Chromium settings and Styles scenarios. Verify changing effective style attributes on existing text, following style on Enter, reparenting, Apply, Reset to Parent, cancellation, undo and direct-format isolation. Run touched-source and registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert only this task's implementation and keep existing sidebar and direct paragraph commands.

## Findings

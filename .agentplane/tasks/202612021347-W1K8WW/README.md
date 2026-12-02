---
id: "202612021347-W1K8WW"
title: "Connect Calc cell rich text escapement editing and display"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T13:48:08.423Z"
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
    body: "Start: connect the Calc cell input and worksheet display to native EditEngine escapement attributes and edit-shell commands."
events:
  -
    type: "status"
    at: "2026-12-02T13:48:09.054Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the Calc cell input and worksheet display to native EditEngine escapement attributes and edit-shell commands."
doc_version: 3
doc_updated_at: "2026-12-02T13:48:09.054Z"
doc_updated_by: "CODER"
description: "Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation."
sections:
  Summary: |-
    Connect Calc cell rich text escapement editing and display

    Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.
  Scope: |-
    - In scope: Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.
    - Out of scope: unrelated refactors not required for "Connect Calc cell rich text escapement editing and display".
  Plan: |-
    1. Trace source edit shell, EditEngine, input and grid behavior. Connect Calc input formatting and the native rich cell write through existing owners, preserving draft selection, imported runs, validation, undo, and formula admission.
    2. Connect the native SuperScript/SubScript states and commands, and render original escapement proportions and offsets from rich spans in the worksheet and active cell edit.
    3. Verify Calc cell edit, presentation, ODF/XLSX witnesses and static provenance gates, then close through Graphify.
  Verify Steps: "Run focused Calc workbench, input modes, rich edit and grid presentation, cell/history/validation, and native ODS/XLSX rich text suites using a single worker. Verify mode-bound commands, selected and collapsed caret formatting, mutually exclusive toggle states, preservation of imported attributes, commit/cancel/undo, formula paths, and unchanged native export witnesses. Run Office typecheck, scoped lint, format, JSDoc, pinned provenance/runtime semantics, Calc/shared inventory and resource checks, module boundaries, file size, and policy routing. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert only the scoped implementation commit to remove the Calc edit binding, command registration, rich edit persistence and presentation together. No document schema migration."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc cell rich text escapement editing and display

Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.

## Scope

- In scope: Connect native Calc edit-shell superscript and subscript commands to EditEngine selections and the existing cell-input lifecycle, keeping native rich cell formatting through commit, undo, and worksheet presentation.
- Out of scope: unrelated refactors not required for "Connect Calc cell rich text escapement editing and display".

## Plan

1. Trace source edit shell, EditEngine, input and grid behavior. Connect Calc input formatting and the native rich cell write through existing owners, preserving draft selection, imported runs, validation, undo, and formula admission.
2. Connect the native SuperScript/SubScript states and commands, and render original escapement proportions and offsets from rich spans in the worksheet and active cell edit.
3. Verify Calc cell edit, presentation, ODF/XLSX witnesses and static provenance gates, then close through Graphify.

## Verify Steps

Run focused Calc workbench, input modes, rich edit and grid presentation, cell/history/validation, and native ODS/XLSX rich text suites using a single worker. Verify mode-bound commands, selected and collapsed caret formatting, mutually exclusive toggle states, preservation of imported attributes, commit/cancel/undo, formula paths, and unchanged native export witnesses. Run Office typecheck, scoped lint, format, JSDoc, pinned provenance/runtime semantics, Calc/shared inventory and resource checks, module boundaries, file size, and policy routing. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert only the scoped implementation commit to remove the Calc edit binding, command registration, rich edit persistence and presentation together. No document schema migration.

## Findings

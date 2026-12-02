---
id: "202612021659-BTX0AT"
title: "Wire native Calc Unicode notation in cell editing"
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
verify:
  - "Run scoped Calc and Unicode tests, office typecheck, module boundaries, Chromium edit flow and provenance checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:59:18.393Z"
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
    body: "Start: Port source Unicode notation, connect the active edit shell and verify both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-02T16:59:18.783Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Port source Unicode notation, connect the active edit shell and verify both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-02T16:59:18.783Z"
doc_updated_by: "CODER"
description: "Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior."
sections:
  Summary: |-
    Wire native Calc Unicode notation in cell editing

    Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.
  Scope: |-
    - In scope: Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.
    - Out of scope: unrelated refactors not required for "Wire native Calc Unicode notation in cell editing".
  Plan: "Port ToggleUnicodeCodepoint from i18nutil including backward UTF-16 parsing and source validation. Bind SID_UNICODE_NOTATION_TOGGLE in Calc EditShell using the original English global accelerators and native Rich EditEngine selection. Verify both edit surfaces, upstream regressions, source selection quirks, and native document undo."
  Verify Steps: |-
    1. Run the scoped Calc Unicode, character-map, field, and clipboard tests plus shared Unicode utility tests. Confirm pinned notation regressions, cell and input-line selection, rich field preservation, document undo and shell gating.
    2. Run the office typecheck and targeted ESLint, formatting, provenance, semantic parity, module boundary and file size checks.
    3. Verify the platform shortcut in Chromium and record the source paths, checks and any retained upstream quirks.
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

Wire native Calc Unicode notation in cell editing

Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.

## Scope

- In scope: Port the pinned LibreOffice Unicode notation state machine and connect the original Calc edit-shell slot, keyboard accelerators, shared edit selection and rich-text replacement across the cell editor and input line. Transfer pinned regressions and document observed upstream selection behavior.
- Out of scope: unrelated refactors not required for "Wire native Calc Unicode notation in cell editing".

## Plan

Port ToggleUnicodeCodepoint from i18nutil including backward UTF-16 parsing and source validation. Bind SID_UNICODE_NOTATION_TOGGLE in Calc EditShell using the original English global accelerators and native Rich EditEngine selection. Verify both edit surfaces, upstream regressions, source selection quirks, and native document undo.

## Verify Steps

1. Run the scoped Calc Unicode, character-map, field, and clipboard tests plus shared Unicode utility tests. Confirm pinned notation regressions, cell and input-line selection, rich field preservation, document undo and shell gating.
2. Run the office typecheck and targeted ESLint, formatting, provenance, semantic parity, module boundary and file size checks.
3. Verify the platform shortcut in Chromium and record the source paths, checks and any retained upstream quirks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

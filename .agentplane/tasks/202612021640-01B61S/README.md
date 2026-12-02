---
id: "202612021640-01B61S"
title: "Connect Calc Insert Field and current date and time commands"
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
  - "Run focused Calc field/date insertion, ODS rich fields, formatter, edit input and history tests, plus scoped TypeScript, lint and registry checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:40:57.185Z"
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
    body: "Start: Connect the original Calc date, time and dynamic field commands."
events:
  -
    type: "status"
    at: "2026-12-02T16:40:57.568Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the original Calc date, time and dynamic field commands."
doc_version: 3
doc_updated_at: "2026-12-02T16:40:57.568Z"
doc_updated_by: "CODER"
description: "Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence."
sections:
  Summary: |-
    Connect Calc Insert Field and current date and time commands

    Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.
  Scope: |-
    - In scope: Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc Insert Field and current date and time commands".
  Plan: "Connect the five original Calc slots with source shell state and edit selection. Consume native EditEngine field values and generalize feature insertion without changing hyperlink behavior. Port the source date/time stamping and numeric history owner with the original formatter and workbook null date. Verify menu, accelerator and ODS parity with focused checks."
  Verify Steps: |-
    1. Run focused Calc insertion, clipboard/edit and ODS field tests. Verify both formula-line and cell edit text, date/time combinations, protection, history and actual ODS field types.
    2. Validate TypeScript, lint, module boundaries, JSDoc, file size and affected semantic and provenance records.
    3. Verify source menu placement, worksheet date shortcut and actual dynamic-field insertion in Chromium.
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

Connect Calc Insert Field and current date and time commands

Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.

## Scope

- In scope: Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.
- Out of scope: unrelated refactors not required for "Connect Calc Insert Field and current date and time commands".

## Plan

Connect the five original Calc slots with source shell state and edit selection. Consume native EditEngine field values and generalize feature insertion without changing hyperlink behavior. Port the source date/time stamping and numeric history owner with the original formatter and workbook null date. Verify menu, accelerator and ODS parity with focused checks.

## Verify Steps

1. Run focused Calc insertion, clipboard/edit and ODS field tests. Verify both formula-line and cell edit text, date/time combinations, protection, history and actual ODS field types.
2. Validate TypeScript, lint, module boundaries, JSDoc, file size and affected semantic and provenance records.
3. Verify source menu placement, worksheet date shortcut and actual dynamic-field insertion in Chromium.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

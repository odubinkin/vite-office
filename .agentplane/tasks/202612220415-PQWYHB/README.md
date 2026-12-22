---
id: "202612220415-PQWYHB"
title: "Match Writer list conversion of leading spaces and tabs"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-22T04:15:32.363Z"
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
    body: "Start: inspect Writer list whitespace conversion and undo for selected paragraphs and cells."
events:
  -
    type: "status"
    at: "2026-12-22T04:15:32.724Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer list whitespace conversion and undo for selected paragraphs and cells."
doc_version: 3
doc_updated_at: "2026-12-22T04:15:32.724Z"
doc_updated_by: "CODER"
description: "Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells."
sections:
  Summary: |-
    Match Writer list conversion of leading spaces and tabs

    Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.
  Scope: |-
    - In scope: Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.
    - Out of scope: unrelated refactors not required for "Match Writer list conversion of leading spaces and tabs".
  Plan: "Check Writer list whitespace conversion and undo for selected paragraphs and cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer NumOrBulletOn, GetWidthOfLeadingTabs and RemoveLeadingWhiteSpace. Run targeted Writer list unit and browser checks including history. Run scoped lint, typecheck and whitespace validation."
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

Match Writer list conversion of leading spaces and tabs

Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.

## Scope

- In scope: Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.
- Out of scope: unrelated refactors not required for "Match Writer list conversion of leading spaces and tabs".

## Plan

Check Writer list whitespace conversion and undo for selected paragraphs and cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer NumOrBulletOn, GetWidthOfLeadingTabs and RemoveLeadingWhiteSpace. Run targeted Writer list unit and browser checks including history. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

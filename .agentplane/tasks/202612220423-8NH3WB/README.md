---
id: "202612220423-8NH3WB"
title: "Check Writer keyboard editing of list items in cells"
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
  updated_at: "2026-12-22T04:23:25.527Z"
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
    body: "Start: inspect Writer Enter and Backspace in lists and table paragraphs."
events:
  -
    type: "status"
    at: "2026-12-22T04:23:25.889Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Enter and Backspace in lists and table paragraphs."
doc_version: 3
doc_updated_at: "2026-12-22T04:23:25.889Z"
doc_updated_by: "CODER"
description: "Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases."
sections:
  Summary: |-
    Check Writer keyboard editing of list items in cells

    Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.
  Scope: |-
    - In scope: Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.
    - Out of scope: unrelated refactors not required for "Check Writer keyboard editing of list items in cells".
  Plan: "Check Writer Enter and Backspace in lists and table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwEditWin and SwWrtShell keyboard editing branches. Run targeted Writer list editing unit and browser checks, including history and caret. Run scoped lint, typecheck and whitespace validation."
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

Check Writer keyboard editing of list items in cells

Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.

## Scope

- In scope: Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.
- Out of scope: unrelated refactors not required for "Check Writer keyboard editing of list items in cells".

## Plan

Check Writer Enter and Backspace in lists and table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwEditWin and SwWrtShell keyboard editing branches. Run targeted Writer list editing unit and browser checks, including history and caret. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

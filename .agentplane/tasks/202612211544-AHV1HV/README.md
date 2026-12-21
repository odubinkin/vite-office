---
id: "202612211544-AHV1HV"
title: "Match Writer word deletion at paragraph and table boundaries"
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
  updated_at: "2026-12-21T15:44:54.660Z"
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
    body: "Start: inspect Writer word deletion, selection and undo behavior."
events:
  -
    type: "status"
    at: "2026-12-21T15:44:55.019Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer word deletion, selection and undo behavior."
doc_version: 3
doc_updated_at: "2026-12-21T15:44:55.019Z"
doc_updated_by: "CODER"
description: "Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows."
sections:
  Summary: |-
    Match Writer word deletion at paragraph and table boundaries

    Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.
  Scope: |-
    - In scope: Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Match Writer word deletion at paragraph and table boundaries".
  Plan: "Check word deletion at body and table boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer deletion handlers. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Match Writer word deletion at paragraph and table boundaries

Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.

## Scope

- In scope: Review mounted Writer deletion keys and native word boundary behavior in body paragraphs and table cells, including selection, undo, caret and scroll. Preserve dialog and file workflows.
- Out of scope: unrelated refactors not required for "Match Writer word deletion at paragraph and table boundaries".

## Plan

Check word deletion at body and table boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer deletion handlers. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

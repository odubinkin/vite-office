---
id: "202612220129-T1MRB9"
title: "Align Writer vertical travel at shared soft wrap positions"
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
  updated_at: "2026-12-22T01:30:01.292Z"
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
    body: "Start: inspect Writer vertical arrow movement and selection after End at soft wraps."
events:
  -
    type: "status"
    at: "2026-12-22T01:30:01.652Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical arrow movement and selection after End at soft wraps."
doc_version: 3
doc_updated_at: "2026-12-22T01:30:01.652Z"
doc_updated_by: "CODER"
description: "Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows."
sections:
  Summary: |-
    Align Writer vertical travel at shared soft wrap positions

    Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.
  Scope: |-
    - In scope: Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Writer vertical travel at shared soft wrap positions".
  Plan: "Check Writer vertical arrow movement and selection after End at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwTextCursor and browser geometry. Run targeted Writer cursor unit and Chrome tests. Run scoped lint, typecheck and whitespace validation."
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

Align Writer vertical travel at shared soft wrap positions

Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.

## Scope

- In scope: Compare existing End then vertical arrow travel and Shift selection in wrapped Writer body and table paragraphs with native cursor affinity. Preserve dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Writer vertical travel at shared soft wrap positions".

## Plan

Check Writer vertical arrow movement and selection after End at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwTextCursor and browser geometry. Run targeted Writer cursor unit and Chrome tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

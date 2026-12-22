---
id: "202612220050-DVRVKC"
title: "Match Writer comment protection and tracked deletion behavior"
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
  updated_at: "2026-12-22T00:50:53.615Z"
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
    body: "Start: inspect Writer annotation editing and menu protection in locked and deleted text."
events:
  -
    type: "status"
    at: "2026-12-22T00:50:53.976Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer annotation editing and menu protection in locked and deleted text."
doc_version: 3
doc_updated_at: "2026-12-22T00:50:53.976Z"
doc_updated_by: "CODER"
description: "Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer."
sections:
  Summary: |-
    Match Writer comment protection and tracked deletion behavior

    Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.
  Scope: |-
    - In scope: Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.
    - Out of scope: unrelated refactors not required for "Match Writer comment protection and tracked deletion behavior".
  Plan: "Check Writer annotation editing and menu protection in locked and deleted text against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwAnnotationWin, SwFormatField and SwPostItHelper protection and deletion status. Run targeted Writer annotation and protected table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Match Writer comment protection and tracked deletion behavior

Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.

## Scope

- In scope: Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.
- Out of scope: unrelated refactors not required for "Match Writer comment protection and tracked deletion behavior".

## Plan

Check Writer annotation editing and menu protection in locked and deleted text against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwAnnotationWin, SwFormatField and SwPostItHelper protection and deletion status. Run targeted Writer annotation and protected table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

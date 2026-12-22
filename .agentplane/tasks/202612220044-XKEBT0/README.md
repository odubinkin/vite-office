---
id: "202612220044-XKEBT0"
title: "Match Writer comment action button and menu behavior"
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
  updated_at: "2026-12-22T00:44:37.293Z"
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
    body: "Start: inspect Writer annotation action image and popup keyboard behavior."
events:
  -
    type: "status"
    at: "2026-12-22T00:44:37.650Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer annotation action image and popup keyboard behavior."
doc_version: 3
doc_updated_at: "2026-12-22T00:44:37.650Z"
doc_updated_by: "CODER"
description: "Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu."
sections:
  Summary: |-
    Match Writer comment action button and menu behavior

    Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.
  Scope: |-
    - In scope: Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.
    - Out of scope: unrelated refactors not required for "Match Writer comment action button and menu behavior".
  Plan: "Check Writer annotation action image and popup keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwAnnotationWin, SwPostItMgr and VCL MenuButton. Run targeted Writer comment unit tests and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Match Writer comment action button and menu behavior

Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.

## Scope

- In scope: Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.
- Out of scope: unrelated refactors not required for "Match Writer comment action button and menu behavior".

## Plan

Check Writer annotation action image and popup keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwAnnotationWin, SwPostItMgr and VCL MenuButton. Run targeted Writer comment unit tests and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

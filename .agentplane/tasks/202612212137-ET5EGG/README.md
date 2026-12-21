---
id: "202612212137-ET5EGG"
title: "Align Writer mixed-direction arrow navigation"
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
  updated_at: "2026-12-21T21:37:15.232Z"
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
    body: "Start: inspect Writer character movement and selection across bidi runs and cell boundaries."
events:
  -
    type: "status"
    at: "2026-12-21T21:37:15.591Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer character movement and selection across bidi runs and cell boundaries."
doc_version: 3
doc_updated_at: "2026-12-21T21:37:15.591Z"
doc_updated_by: "CODER"
description: "Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases."
sections:
  Summary: |-
    Align Writer mixed-direction arrow navigation

    Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.
  Scope: |-
    - In scope: Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.
    - Out of scope: unrelated refactors not required for "Align Writer mixed-direction arrow navigation".
  Plan: "Check Writer character movement and selection across bidi runs and cell boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor::LeftRight, CTL defaults and the Writer browser adapter. Run targeted Writer geometry and mixed-direction browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer mixed-direction arrow navigation

Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.

## Scope

- In scope: Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.
- Out of scope: unrelated refactors not required for "Align Writer mixed-direction arrow navigation".

## Plan

Check Writer character movement and selection across bidi runs and cell boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor::LeftRight, CTL defaults and the Writer browser adapter. Run targeted Writer geometry and mixed-direction browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

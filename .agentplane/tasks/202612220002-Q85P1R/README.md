---
id: "202612220002-Q85P1R"
title: "Match Writer text selection beyond viewport edges"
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
  updated_at: "2026-12-22T00:02:24.005Z"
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
    body: "Start: inspect Writer character and repeated click selection beyond viewport edges."
events:
  -
    type: "status"
    at: "2026-12-22T00:02:24.363Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer character and repeated click selection beyond viewport edges."
doc_version: 3
doc_updated_at: "2026-12-22T00:02:24.363Z"
doc_updated_by: "CODER"
description: "Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries."
sections:
  Summary: |-
    Match Writer text selection beyond viewport edges

    Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.
  Scope: |-
    - In scope: Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.
    - Out of scope: unrelated refactors not required for "Match Writer text selection beyond viewport edges".
  Plan: "Check Writer character and repeated click selection beyond viewport edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin timer handling and viewport scrolling. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Match Writer text selection beyond viewport edges

Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.

## Scope

- In scope: Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.
- Out of scope: unrelated refactors not required for "Match Writer text selection beyond viewport edges".

## Plan

Check Writer character and repeated click selection beyond viewport edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin timer handling and viewport scrolling. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

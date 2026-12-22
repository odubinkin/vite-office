---
id: "202612220012-8WB4CA"
title: "Align Writer horizontal selection scrolling at clipped page edges"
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
  updated_at: "2026-12-22T00:12:38.756Z"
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
    body: "Start: inspect Writer text selection at horizontally clipped page edges."
events:
  -
    type: "status"
    at: "2026-12-22T00:12:39.113Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer text selection at horizontally clipped page edges."
doc_version: 3
doc_updated_at: "2026-12-22T00:12:39.113Z"
doc_updated_by: "CODER"
description: "Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release."
sections:
  Summary: |-
    Align Writer horizontal selection scrolling at clipped page edges

    Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.
  Scope: |-
    - In scope: Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.
    - Out of scope: unrelated refactors not required for "Align Writer horizontal selection scrolling at clipped page edges".
  Plan: "Check Writer text selection at horizontally clipped page edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin TimerHandler and SwView CalcPt horizontal and vertical projection. Run targeted Writer drag unit tests and Chrome clipped viewport checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer horizontal selection scrolling at clipped page edges

Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.

## Scope

- In scope: Verify existing Writer selection drags at side edges and correct native viewport projection, reversal and release.
- Out of scope: unrelated refactors not required for "Align Writer horizontal selection scrolling at clipped page edges".

## Plan

Check Writer text selection at horizontally clipped page edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin TimerHandler and SwView CalcPt horizontal and vertical projection. Run targeted Writer drag unit tests and Chrome clipped viewport checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

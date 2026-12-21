---
id: "202612212102-W08FQJ"
title: "Align Writer deletion of another author's pending table insertion"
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
  updated_at: "2026-12-21T21:02:24.137Z"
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
    body: "Start: inspect Writer deletion over another author's pending row or column insertion."
events:
  -
    type: "status"
    at: "2026-12-21T21:02:24.497Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer deletion over another author's pending row or column insertion."
doc_version: 3
doc_updated_at: "2026-12-21T21:02:24.497Z"
doc_updated_by: "CODER"
description: "Trace and correct tracked row and column deletion over a different author's insertion including review and undo behavior. Verify with focused Writer checks."
sections:
  Summary: |-
    Align Writer deletion of another author's pending table insertion

    Trace and correct tracked row and column deletion over a different author's insertion including review and undo behavior. Verify with focused Writer checks.
  Scope: |-
    - In scope: Trace and correct tracked row and column deletion over a different author's insertion including review and undo behavior. Verify with focused Writer checks.
    - Out of scope: unrelated refactors not required for "Align Writer deletion of another author's pending table insertion".
  Plan: "Check Writer deletion over another author's pending row or column insertion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer structural change recording and stacked redline review. Run targeted Writer redline, undo and Chrome table checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer deletion of another author's pending table insertion

Trace and correct tracked row and column deletion over a different author's insertion including review and undo behavior. Verify with focused Writer checks.

## Scope

- In scope: Trace and correct tracked row and column deletion over a different author's insertion including review and undo behavior. Verify with focused Writer checks.
- Out of scope: unrelated refactors not required for "Align Writer deletion of another author's pending table insertion".

## Plan

Check Writer deletion over another author's pending row or column insertion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer structural change recording and stacked redline review. Run targeted Writer redline, undo and Chrome table checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

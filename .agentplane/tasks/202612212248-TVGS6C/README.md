---
id: "202612212248-TVGS6C"
title: "Audit Calc keyboard travel within marked ranges"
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
  updated_at: "2026-12-21T22:48:43.374Z"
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
    body: "Start: inspect Calc Tab and Enter movement inside marked ranges across merged and hidden cells."
events:
  -
    type: "status"
    at: "2026-12-21T22:48:43.731Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Tab and Enter movement inside marked ranges across merged and hidden cells."
doc_version: 3
doc_updated_at: "2026-12-21T22:48:43.731Z"
doc_updated_by: "CODER"
description: "Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests."
sections:
  Summary: |-
    Audit Calc keyboard travel within marked ranges

    Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.
  Scope: |-
    - In scope: Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.
    - Out of scope: unrelated refactors not required for "Audit Calc keyboard travel within marked ranges".
  Plan: "Check Calc Tab and Enter movement inside marked ranges across merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView and ScTable marked movement and keyboard handlers. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc keyboard travel within marked ranges

Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.

## Scope

- In scope: Compare Tab and Enter traversal of existing Calc selections with native behavior across hidden, merged and disjoint cells. Repair confirmed differences and verify with focused tests.
- Out of scope: unrelated refactors not required for "Audit Calc keyboard travel within marked ranges".

## Plan

Check Calc Tab and Enter movement inside marked ranges across merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView and ScTable marked movement and keyboard handlers. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

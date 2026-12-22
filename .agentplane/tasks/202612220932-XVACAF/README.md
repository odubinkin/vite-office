---
id: "202612220932-XVACAF"
title: "Audit Writer arrow selection across table paragraphs"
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
  updated_at: "2026-12-22T09:32:40.038Z"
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
    body: "Start: compare table paragraph cursor travel and selection with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T09:32:40.397Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare table paragraph cursor travel and selection with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T09:32:40.397Z"
doc_updated_by: "CODER"
description: "Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences."
sections:
  Summary: |-
    Audit Writer arrow selection across table paragraphs

    Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.
  Scope: |-
    - In scope: Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.
    - Out of scope: unrelated refactors not required for "Audit Writer arrow selection across table paragraphs".
  Plan: "Compare Writer table paragraph arrow travel and selection with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor and Writer keyboard routing. Run targeted Writer tests, targeted browser checks, scoped lint, types and whitespace."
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

Audit Writer arrow selection across table paragraphs

Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.

## Scope

- In scope: Compare connected Writer cursor travel across multiple paragraphs in table cells with SwCursor and fix verified differences.
- Out of scope: unrelated refactors not required for "Audit Writer arrow selection across table paragraphs".

## Plan

Compare Writer table paragraph arrow travel and selection with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor and Writer keyboard routing. Run targeted Writer tests, targeted browser checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

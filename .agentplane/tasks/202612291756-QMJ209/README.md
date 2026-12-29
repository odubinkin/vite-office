---
id: "202612291756-QMJ209"
title: "Audit Writer viewport retention during document edits"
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
  updated_at: "2026-12-29T17:56:33.322Z"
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
    body: "Start: Reproduce and correct viewport changes in existing Writer editing flows."
events:
  -
    type: "status"
    at: "2026-12-29T17:56:33.685Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct viewport changes in existing Writer editing flows."
doc_version: 3
doc_updated_at: "2026-12-29T17:56:33.685Z"
doc_updated_by: "CODER"
description: "Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence."
sections:
  Summary: |-
    Audit Writer viewport retention during document edits

    Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.
  Scope: |-
    - In scope: Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport retention during document edits".
  Plan: "Compare viewport behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing document scroll handling, run targeted checks and close."
  Verify Steps: |-
    1. Compare viewport updates to pinned Writer cursor and view sources.
    2. Run targeted Writer tests including a multipage Chrome viewport check.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Audit Writer viewport retention during document edits

Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.

## Scope

- In scope: Compare Writer scroll handling against upstream and correct remaining unexpected viewport changes in existing editing flows with focused browser evidence.
- Out of scope: unrelated refactors not required for "Audit Writer viewport retention during document edits".

## Plan

Compare viewport behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing document scroll handling, run targeted checks and close.

## Verify Steps

1. Compare viewport updates to pinned Writer cursor and view sources.
2. Run targeted Writer tests including a multipage Chrome viewport check.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

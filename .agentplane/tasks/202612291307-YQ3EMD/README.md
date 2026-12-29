---
id: "202612291307-YQ3EMD"
title: "Audit Writer viewport and focus during editing and formatting"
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
  updated_at: "2026-12-29T13:07:43.769Z"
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
    body: "Start: Reproduce and correct Writer viewport changes during editing and formatting."
events:
  -
    type: "status"
    at: "2026-12-29T13:07:44.392Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer viewport changes during editing and formatting."
doc_version: 3
doc_updated_at: "2026-12-29T13:07:44.392Z"
doc_updated_by: "CODER"
description: "Trace scroll and selection restoration in existing Writer toolbar, table and document editing paths. Reproduce unexpected viewport changes in a long document, correct confirmed issues and verify with targeted tests."
sections:
  Summary: |-
    Audit Writer viewport and focus during editing and formatting

    Trace scroll and selection restoration in existing Writer toolbar, table and document editing paths. Reproduce unexpected viewport changes in a long document, correct confirmed issues and verify with targeted tests.
  Scope: |-
    - In scope: Trace scroll and selection restoration in existing Writer toolbar, table and document editing paths. Reproduce unexpected viewport changes in a long document, correct confirmed issues and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport and focus during editing and formatting".
  Plan: "Compare Writer scroll behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing viewport and focus restoration, run targeted checks and close."
  Verify Steps: |-
    1. Compare viewport and focus behavior with pinned Writer cursor and layout source.
    2. Run targeted Writer tests including a long document browser regression.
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

Audit Writer viewport and focus during editing and formatting

Trace scroll and selection restoration in existing Writer toolbar, table and document editing paths. Reproduce unexpected viewport changes in a long document, correct confirmed issues and verify with targeted tests.

## Scope

- In scope: Trace scroll and selection restoration in existing Writer toolbar, table and document editing paths. Reproduce unexpected viewport changes in a long document, correct confirmed issues and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer viewport and focus during editing and formatting".

## Plan

Compare Writer scroll behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing viewport and focus restoration, run targeted checks and close.

## Verify Steps

1. Compare viewport and focus behavior with pinned Writer cursor and layout source.
2. Run targeted Writer tests including a long document browser regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

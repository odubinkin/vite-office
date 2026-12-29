---
id: "202612291314-R9E8ZY"
title: "Align Writer viewport during formatting reset and style changes"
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
  updated_at: "2026-12-29T13:14:37.650Z"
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
    body: "Start: Reproduce and correct Writer viewport changes during formatting reset and history."
events:
  -
    type: "status"
    at: "2026-12-29T13:14:38.016Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer viewport changes during formatting reset and history."
doc_version: 3
doc_updated_at: "2026-12-29T13:14:38.016Z"
doc_updated_by: "CODER"
description: "Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests."
sections:
  Summary: |-
    Align Writer viewport during formatting reset and style changes

    Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.
  Scope: |-
    - In scope: Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.
    - Out of scope: unrelated refactors not required for "Align Writer viewport during formatting reset and style changes".
  Plan: "Compare Writer style and reset behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing viewport and focus restoration, run targeted checks and close."
  Verify Steps: |-
    1. Compare formatting viewport behavior with pinned Writer cursor and layout source.
    2. Run targeted Writer formatting tests including a long document browser regression.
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

Align Writer viewport during formatting reset and style changes

Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.

## Scope

- In scope: Trace cursor visibility through Writer formatting and reset commands and history in text and tables. Verify confirmed fixes with targeted long document browser tests.
- Out of scope: unrelated refactors not required for "Align Writer viewport during formatting reset and style changes".

## Plan

Compare Writer style and reset behavior to pinned Writer, reproduce discrepancies in targeted tests, fix existing viewport and focus restoration, run targeted checks and close.

## Verify Steps

1. Compare formatting viewport behavior with pinned Writer cursor and layout source.
2. Run targeted Writer formatting tests including a long document browser regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

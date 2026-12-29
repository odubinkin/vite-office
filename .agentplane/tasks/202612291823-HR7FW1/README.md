---
id: "202612291823-HR7FW1"
title: "Check Writer Navigator jumps to table cells"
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
  updated_at: "2026-12-29T18:23:44.537Z"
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
    body: "Start: Trace and test direct Navigator table jumps from repeated table rows against pinned Writer."
events:
  -
    type: "status"
    at: "2026-12-29T18:23:44.894Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace and test direct Navigator table jumps from repeated table rows against pinned Writer."
doc_version: 3
doc_updated_at: "2026-12-29T18:23:44.894Z"
doc_updated_by: "CODER"
description: "Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests."
sections:
  Summary: |-
    Check Writer Navigator jumps to table cells

    Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.
  Scope: |-
    - In scope: Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Check Writer Navigator jumps to table cells".
  Plan: "Compare native table start and cursor geometry with browser selection restoration. Reproduce table activation from a follow page, correct confirmed differences and verify with targeted checks."
  Verify Steps: "Trace pinned GotoTable and GotoContent. Exercise direct navigation from a repeated heading in Chrome, verify focus, caret and scroll. Run targeted Writer tests, ESLint, Prettier and git diff --check."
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

Check Writer Navigator jumps to table cells

Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.

## Scope

- In scope: Compare table activation, selection and viewport handling with pinned Writer. Correct mismatches in existing navigation and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Check Writer Navigator jumps to table cells".

## Plan

Compare native table start and cursor geometry with browser selection restoration. Reproduce table activation from a follow page, correct confirmed differences and verify with targeted checks.

## Verify Steps

Trace pinned GotoTable and GotoContent. Exercise direct navigation from a repeated heading in Chrome, verify focus, caret and scroll. Run targeted Writer tests, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

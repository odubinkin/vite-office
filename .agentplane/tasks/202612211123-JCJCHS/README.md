---
id: "202612211123-JCJCHS"
title: "Audit Calc cell arrow movement and range extension"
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
  updated_at: "2026-12-21T11:23:40.731Z"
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
    body: "Start: inspect Calc arrow key movement and selection."
events:
  -
    type: "status"
    at: "2026-12-21T11:23:41.114Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc arrow key movement and selection."
doc_version: 3
doc_updated_at: "2026-12-21T11:23:41.114Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes."
sections:
  Summary: |-
    Audit Calc cell arrow movement and range extension

    Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.
  Scope: |-
    - In scope: Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.
    - Out of scope: unrelated refactors not required for "Audit Calc cell arrow movement and range extension".
  Plan: "Check Calc directional travel and Shift selection against ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace upstream Calc cursor and selection code. Run targeted Calc movement unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc cell arrow movement and range extension

Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.

## Scope

- In scope: Compare existing Calc keyboard cell movement and Shift selection against upstream ScTabView including merged and hidden cells. Correct mismatches without new commands, dialog or file workflow changes.
- Out of scope: unrelated refactors not required for "Audit Calc cell arrow movement and range extension".

## Plan

Check Calc directional travel and Shift selection against ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace upstream Calc cursor and selection code. Run targeted Calc movement unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

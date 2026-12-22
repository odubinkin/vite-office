---
id: "202612220123-JZ8ETP"
title: "Review Writer Home and End in wrapped table cells"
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
  updated_at: "2026-12-22T01:23:46.818Z"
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
    body: "Start: inspect Writer Home and End travel and Shift selection in wrapped table paragraphs."
events:
  -
    type: "status"
    at: "2026-12-22T01:23:47.184Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Home and End travel and Shift selection in wrapped table paragraphs."
doc_version: 3
doc_updated_at: "2026-12-22T01:23:47.184Z"
doc_updated_by: "CODER"
description: "Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior."
sections:
  Summary: |-
    Review Writer Home and End in wrapped table cells

    Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Review Writer Home and End in wrapped table cells".
  Plan: "Check Writer Home and End travel and Shift selection in wrapped table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer cursor line movement and browser layout handlers. Run targeted Writer line navigation and Chrome table workflows. Run scoped lint, typecheck and whitespace validation."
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

Review Writer Home and End in wrapped table cells

Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.

## Scope

- In scope: Compare connected line boundary travel and selection in Writer table content with native Writer. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Review Writer Home and End in wrapped table cells".

## Plan

Check Writer Home and End travel and Shift selection in wrapped table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer cursor line movement and browser layout handlers. Run targeted Writer line navigation and Chrome table workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

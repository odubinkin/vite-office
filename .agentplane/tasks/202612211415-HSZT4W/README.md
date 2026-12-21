---
id: "202612211415-HSZT4W"
title: "Align Writer ruler indent and tab gestures with upstream"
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
  updated_at: "2026-12-21T14:15:56.431Z"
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
    body: "Start: inspect Writer indent and tab ruler gestures."
events:
  -
    type: "status"
    at: "2026-12-21T14:15:56.802Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer indent and tab ruler gestures."
doc_version: 3
doc_updated_at: "2026-12-21T14:15:56.802Z"
doc_updated_by: "CODER"
description: "Review connected paragraph and tab ruler interactions against native Writer including modifiers, snapping and cancellation. Preserve dialog and file behavior."
sections:
  Summary: |-
    Align Writer ruler indent and tab gestures with upstream

    Review connected paragraph and tab ruler interactions against native Writer including modifiers, snapping and cancellation. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Review connected paragraph and tab ruler interactions against native Writer including modifiers, snapping and cancellation. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Align Writer ruler indent and tab gestures with upstream".
  Plan: "Check Writer ruler paragraph and tab gestures against native SvxRuler, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer and Svx ruler handlers. Run targeted shared and Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer ruler indent and tab gestures with upstream

Review connected paragraph and tab ruler interactions against native Writer including modifiers, snapping and cancellation. Preserve dialog and file behavior.

## Scope

- In scope: Review connected paragraph and tab ruler interactions against native Writer including modifiers, snapping and cancellation. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Align Writer ruler indent and tab gestures with upstream".

## Plan

Check Writer ruler paragraph and tab gestures against native SvxRuler, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer and Svx ruler handlers. Run targeted shared and Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

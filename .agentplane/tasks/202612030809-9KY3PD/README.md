---
id: "202612030809-9KY3PD"
title: "Connect Calc column text completion and selection list"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T08:09:37.385Z"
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
    body: "Start: connect native column text completion and selection list behavior."
events:
  -
    type: "status"
    at: "2026-12-03T08:09:37.749Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native column text completion and selection list behavior."
doc_version: 3
doc_updated_at: "2026-12-03T08:09:37.749Z"
doc_updated_by: "CODER"
description: "Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup."
sections:
  Summary: |-
    Connect Calc column text completion and selection list

    Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.
  Scope: |-
    - In scope: Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.
    - Out of scope: unrelated refactors not required for "Connect Calc column text completion and selection list".
  Plan: "Connect ScAppOptions AutoInput and native module dispatch to browser input completion for column text. Restore the original sparse column text collector, Pick from Drop-down List fallback, typed validity precedence and keyboard traversal. Preserve current formula/reference paths and give formula-name completion a separate source owner. Verify mounted input line and cell editor behavior, option persistence and source candidate ordering using scoped tests and registry checks."
  Verify Steps: |-
    1. Run focused Calc autocomplete, validation, input editor and formula input tests.
    2. Verify the mounted Tools checkbox, same-column completion, input case and cycling, popup selection and persisted preference.
    3. Run office typecheck, scoped lint, format, JSDoc, boundaries, size, provenance and git diff checks.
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

Connect Calc column text completion and selection list

Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.

## Scope

- In scope: Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.
- Out of scope: unrelated refactors not required for "Connect Calc column text completion and selection list".

## Plan

Connect ScAppOptions AutoInput and native module dispatch to browser input completion for column text. Restore the original sparse column text collector, Pick from Drop-down List fallback, typed validity precedence and keyboard traversal. Preserve current formula/reference paths and give formula-name completion a separate source owner. Verify mounted input line and cell editor behavior, option persistence and source candidate ordering using scoped tests and registry checks.

## Verify Steps

1. Run focused Calc autocomplete, validation, input editor and formula input tests.
2. Verify the mounted Tools checkbox, same-column completion, input case and cycling, popup selection and persisted preference.
3. Run office typecheck, scoped lint, format, JSDoc, boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

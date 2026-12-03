---
id: "202612030754-9ZBGFP"
title: "Connect Calc cell styles by example"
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
  updated_at: "2026-12-03T07:54:43.955Z"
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
    body: "Start: connect the source Calc cell style by example commands and shared Sfx dialog."
events:
  -
    type: "status"
    at: "2026-12-03T07:54:44.363Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the source Calc cell style by example commands and shared Sfx dialog."
doc_version: 3
doc_updated_at: "2026-12-03T07:54:44.363Z"
doc_updated_by: "CODER"
description: "Connect native New Style from Selection and Update Selected Style to Calc selection attributes, shared Sfx dialog, style associations and undo history."
sections:
  Summary: |-
    Connect Calc cell styles by example

    Connect native New Style from Selection and Update Selected Style to Calc selection attributes, shared Sfx dialog, style associations and undo history.
  Scope: |-
    - In scope: Connect native New Style from Selection and Update Selected Style to Calc selection attributes, shared Sfx dialog, style associations and undo history.
    - Out of scope: unrelated refactors not required for "Connect Calc cell styles by example".
  Plan: "Wire both native cell style by example slots through the existing Sfx naming and overwrite dialog and Calc style pool. Port cursor direct formatting capture, protection admission, replacement and style reassociation, original undo grouping and height refresh, with no scope changes to Writer or ODS layout. Add focused browser, inheritance, style association, and ODS checks; record source mappings and any preserved source anomalies."
  Verify Steps: |-
    1. Run focused new Calc cell style commands, existing Calc style and page history, and Sfx new-style dialog tests.
    2. Verify browser-mount menu commands, name confirmation, undo/redo, and saved style via ODS.
    3. Run office typecheck, scoped lint/format/JSDoc, boundaries, size, provenance and git diff checks.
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

Connect Calc cell styles by example

Connect native New Style from Selection and Update Selected Style to Calc selection attributes, shared Sfx dialog, style associations and undo history.

## Scope

- In scope: Connect native New Style from Selection and Update Selected Style to Calc selection attributes, shared Sfx dialog, style associations and undo history.
- Out of scope: unrelated refactors not required for "Connect Calc cell styles by example".

## Plan

Wire both native cell style by example slots through the existing Sfx naming and overwrite dialog and Calc style pool. Port cursor direct formatting capture, protection admission, replacement and style reassociation, original undo grouping and height refresh, with no scope changes to Writer or ODS layout. Add focused browser, inheritance, style association, and ODS checks; record source mappings and any preserved source anomalies.

## Verify Steps

1. Run focused new Calc cell style commands, existing Calc style and page history, and Sfx new-style dialog tests.
2. Verify browser-mount menu commands, name confirmation, undo/redo, and saved style via ODS.
3. Run office typecheck, scoped lint/format/JSDoc, boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

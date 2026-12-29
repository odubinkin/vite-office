---
id: "202612290718-5C4JTQ"
title: "Audit Writer pointer editing across split merged cells"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T07:18:35.073Z"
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
    body: "Start: Verify and repair Writer cursor coordinates for clicks in split merged cells."
events:
  -
    type: "status"
    at: "2026-12-29T07:18:35.437Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify and repair Writer cursor coordinates for clicks in split merged cells."
doc_version: 3
doc_updated_at: "2026-12-29T07:18:35.437Z"
doc_updated_by: "CODER"
description: "Trace existing Writer pointer hits in merged cell continuations against pinned Writer layout code. Repair confirmed cursor and editing discrepancies with focused tests."
sections:
  Summary: "Check pointer editing across merged Writer table fragments."
  Scope: "Writer pointer geometry, table selection and caret projection and focused tests for existing controls."
  Plan: "Inspect native cell hit testing. Reproduce editing across a split vertical merge. Fix verified deviations and check pointer selection, typing and history."
  Verify Steps: "Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check pointer editing across merged Writer table fragments.

## Scope

Writer pointer geometry, table selection and caret projection and focused tests for existing controls.

## Plan

Inspect native cell hit testing. Reproduce editing across a split vertical merge. Fix verified deviations and check pointer selection, typing and history.

## Verify Steps

Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

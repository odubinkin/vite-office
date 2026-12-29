---
id: "202612290922-4XHBWR"
title: "Check whole Writer table selection membership and history across merged boundaries"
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
  updated_at: "2026-12-29T09:23:04.650Z"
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
    body: "Start: Check Writer table selection and history across merged boundaries."
events:
  -
    type: "status"
    at: "2026-12-29T09:23:06.351Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer table selection and history across merged boundaries."
doc_version: 3
doc_updated_at: "2026-12-29T09:23:06.351Z"
doc_updated_by: "CODER"
description: "Audit visible and logical selection membership during table formatting and replay against pinned Writer. Fix verified omissions in existing commands."
sections:
  Summary: "Check Writer viewport on whole-table selection and history and table commands."
  Scope: "Writer cursor reveal, whole-table selection and history and existing table actions with focused tests."
  Plan: "Trace whole table membership and formatting through history, reproduce selection loss, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check Writer viewport on whole-table selection and history and table commands.

## Scope

Writer cursor reveal, whole-table selection and history and existing table actions with focused tests.

## Plan

Trace whole table membership and formatting through history, reproduce selection loss, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

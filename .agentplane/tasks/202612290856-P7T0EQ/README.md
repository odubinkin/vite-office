---
id: "202612290856-P7T0EQ"
title: "Audit Writer table selection commands across physical pages"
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
  updated_at: "2026-12-29T08:57:03.286Z"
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
    body: "Start: Check scrolling and focus across Writer table selection and arrow travel."
events:
  -
    type: "status"
    at: "2026-12-29T08:57:03.745Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer table selection and arrow travel."
doc_version: 3
doc_updated_at: "2026-12-29T08:57:03.745Z"
doc_updated_by: "CODER"
description: "Check connected table selection commands against native focus, viewport and subsequent travel. Repair verified mismatches and add targeted regressions."
sections:
  Summary: "Check Writer viewport on table selection and table commands."
  Scope: "Writer cursor reveal, table selection and existing table actions with focused tests."
  Plan: "Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check Writer viewport on table selection and table commands.

## Scope

Writer cursor reveal, table selection and existing table actions with focused tests.

## Plan

Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

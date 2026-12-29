---
id: "202612290904-02DNBH"
title: "Audit Writer selection boundaries in merged and protected tables"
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
  updated_at: "2026-12-29T09:05:43.948Z"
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
    body: "Start: Check scrolling and focus across Writer table selection boundaries."
events:
  -
    type: "status"
    at: "2026-12-29T09:05:50.299Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer table selection boundaries."
doc_version: 3
doc_updated_at: "2026-12-29T09:05:50.299Z"
doc_updated_by: "CODER"
description: "Compare connected row and column selection with pinned table cursor rules. Verify and correct boundary handling and subsequent keyboard travel."
sections:
  Summary: "Check Writer viewport on merged and protected cell selection and table commands."
  Scope: "Writer cursor reveal, merged and protected cell selection and existing table actions with focused tests."
  Plan: "Trace native row and column selection, reproduce endpoint or travel mismatches, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check Writer viewport on merged and protected cell selection and table commands.

## Scope

Writer cursor reveal, merged and protected cell selection and existing table actions with focused tests.

## Plan

Trace native row and column selection, reproduce endpoint or travel mismatches, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

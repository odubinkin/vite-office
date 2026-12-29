---
id: "202612290931-0QQE98"
title: "Audit Writer merge of whole selections with existing spans"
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
  updated_at: "2026-12-29T09:31:51.371Z"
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
    body: "Start: Check Writer merge and history across existing spans."
events:
  -
    type: "status"
    at: "2026-12-29T09:31:51.766Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer merge and history across existing spans."
doc_version: 3
doc_updated_at: "2026-12-29T09:31:51.766Z"
doc_updated_by: "CODER"
description: "Check merge membership, content, undo and redo in existing Writer table commands. Correct verified mismatches while retaining partial selection behavior."
sections:
  Summary: "Check Writer merge across existing spans."
  Scope: "Writer merge selection, content and history with focused tests."
  Plan: "Trace selected cell boundaries into merge, verify content and replay, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check Writer merge across existing spans.

## Scope

Writer merge selection, content and history with focused tests.

## Plan

Trace selected cell boundaries into merge, verify content and replay, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

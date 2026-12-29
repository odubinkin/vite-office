---
id: "202612290850-E8ZPKQ"
title: "Audit Writer row and column sizing commands and cursor visibility"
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
  updated_at: "2026-12-29T08:50:29.788Z"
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
    body: "Start: Check scrolling and focus across Writer row and column sizing."
events:
  -
    type: "status"
    at: "2026-12-29T08:50:30.214Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer row and column sizing."
doc_version: 3
doc_updated_at: "2026-12-29T08:50:30.214Z"
doc_updated_by: "CODER"
description: "Compare connected sizing commands with pinned Writer, correct action and history behavior without changing pointer resizing."
sections:
  Summary: "Check Writer viewport on row and column sizing and table commands."
  Scope: "Writer cursor reveal, row and column sizing and existing table actions with focused tests."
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

Check Writer viewport on row and column sizing and table commands.

## Scope

Writer cursor reveal, row and column sizing and existing table actions with focused tests.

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

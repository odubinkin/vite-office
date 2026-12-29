---
id: "202612290844-X53HQ4"
title: "Align Writer scrolling on table layout formatting and history"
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
  updated_at: "2026-12-29T08:45:03.602Z"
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
    body: "Start: Check scrolling and focus across Writer table layout commands and history."
events:
  -
    type: "status"
    at: "2026-12-29T08:45:03.971Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer table layout commands and history."
doc_version: 3
doc_updated_at: "2026-12-29T08:45:03.971Z"
doc_updated_by: "CODER"
description: "Check explicit table layout commands and distinguish pointer resizing during caret reveal on existing Writer controls."
sections:
  Summary: "Check Writer viewport on table layout formatting and table commands."
  Scope: "Writer cursor reveal, table layout formatting and existing table actions with focused tests."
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

Check Writer viewport on table layout formatting and table commands.

## Scope

Writer cursor reveal, table layout formatting and existing table actions with focused tests.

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

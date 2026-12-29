---
id: "202612290700-ZY5XZ2"
title: "Preserve Writer cursor coordinates across indented table paragraphs"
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
  updated_at: "2026-12-29T07:01:11.371Z"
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
    body: "Start: Verify and repair Writer cursor coordinates between paragraphs with different indents."
events:
  -
    type: "status"
    at: "2026-12-29T07:01:11.755Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify and repair Writer cursor coordinates between paragraphs with different indents."
doc_version: 3
doc_updated_at: "2026-12-29T07:01:11.755Z"
doc_updated_by: "CODER"
description: "Audit Writer vertical movement for existing list and paragraph indentation in table cells against native frame coordinates. Fix verified discrepancies and cover in focused tests."
sections:
  Summary: "Check vertical cursor alignment across indented Writer paragraphs."
  Scope: "Writer keyboard geometry, paragraph frame projection and focused tests for existing controls."
  Plan: "Trace the inline reference for cursor travel, reproduce drift with existing list and indent controls in a table, align with native coordinates and verify."
  Verify Steps: "Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check vertical cursor alignment across indented Writer paragraphs.

## Scope

Writer keyboard geometry, paragraph frame projection and focused tests for existing controls.

## Plan

Trace the inline reference for cursor travel, reproduce drift with existing list and indent controls in a table, align with native coordinates and verify.

## Verify Steps

Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

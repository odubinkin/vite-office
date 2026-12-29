---
id: "202612290759-AG123S"
title: "Audit remaining text glyphs on connected office toolbars"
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
  updated_at: "2026-12-29T08:00:21.805Z"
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
    body: "Start: Audit connected toolbar buttons for text substitutions."
events:
  -
    type: "status"
    at: "2026-12-29T08:00:23.843Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit connected toolbar buttons for text substitutions."
doc_version: 3
doc_updated_at: "2026-12-29T08:00:23.843Z"
doc_updated_by: "CODER"
description: "Compare Calc and Writer toolbar projections with pinned UI resources, correct confirmed icon substitutions and verify existing actions."
sections:
  Summary: "Check toolbar icons against upstream resources."
  Scope: "Existing Writer and Calc command buttons, icon projection and focused tests."
  Plan: "Identify text fallbacks on connected toolbars. Verify the original images, use matching resources for confirmed mismatches and test icon rendering and existing commands."
  Verify Steps: "Compare affected buttons with pinned upstream. Run targeted tests, scoped ESLint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert scoped implementation commit and repeat targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check toolbar icons against upstream resources.

## Scope

Existing Writer and Calc command buttons, icon projection and focused tests.

## Plan

Identify text fallbacks on connected toolbars. Verify the original images, use matching resources for confirmed mismatches and test icon rendering and existing commands.

## Verify Steps

Compare affected buttons with pinned upstream. Run targeted tests, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert scoped implementation commit and repeat targeted checks.

## Findings

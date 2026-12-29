---
id: "202612290644-R4E1E2"
title: "Audit connected Writer and Calc toolbar icon rendering"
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
  updated_at: "2026-12-29T06:44:54.672Z"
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
    body: "Start: Audit toolbar button rendering and verify confirmed discrepancies with focused tests."
events:
  -
    type: "status"
    at: "2026-12-29T06:44:55.270Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit toolbar button rendering and verify confirmed discrepancies with focused tests."
doc_version: 3
doc_updated_at: "2026-12-29T06:44:55.270Z"
doc_updated_by: "CODER"
description: "Review connected toolbar actions against pinned LibreOffice definitions, repair confirmed icon or label mismatches and cover rendered controls."
sections:
  Summary: "Audit already connected toolbar buttons in the browser."
  Scope: "Writer and Calc toolbar icon presentation and focused tests only."
  Plan: "Inspect rendered toolbars and icon lookup. Correct confirmed fallback errors, preserve accessible names and command bindings, verify in browser."
  Verify Steps: "Compare pinned LibreOffice toolbar definitions. Check rendered toolbar actions with focused browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit and repeat focused toolbar checks."
  Findings: ""
id_source: "generated"
---
## Summary

Audit already connected toolbar buttons in the browser.

## Scope

Writer and Calc toolbar icon presentation and focused tests only.

## Plan

Inspect rendered toolbars and icon lookup. Correct confirmed fallback errors, preserve accessible names and command bindings, verify in browser.

## Verify Steps

Compare pinned LibreOffice toolbar definitions. Check rendered toolbar actions with focused browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit and repeat focused toolbar checks.

## Findings

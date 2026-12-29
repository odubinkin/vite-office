---
id: "202612290744-679JT5"
title: "Keep Calc named range dialogs readable and usable across viewport sizes"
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
  updated_at: "2026-12-29T07:45:37.019Z"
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
    body: "Start: Verify named range dialog controls and worksheet selection."
events:
  -
    type: "status"
    at: "2026-12-29T07:45:40.649Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify named range dialog controls and worksheet selection."
doc_version: 3
doc_updated_at: "2026-12-29T07:45:40.649Z"
doc_updated_by: "CODER"
description: "Audit the existing name and label dialogs for clipping and style consistency and check worksheet picking."
sections:
  Summary: "Check existing Calc name and label dialog layouts."
  Scope: "Calc namedlg presentation and focused browser coverage."
  Plan: "Reproduce named range dialog layout problems. Apply shared panels and preserve grid selection. Check narrow and short viewports."
  Verify Steps: "Run focused Calc name tests and Chromium dialog scenarios, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and rerun focused tests."
  Findings: ""
id_source: "generated"
---
## Summary

Check existing Calc name and label dialog layouts.

## Scope

Calc namedlg presentation and focused browser coverage.

## Plan

Reproduce named range dialog layout problems. Apply shared panels and preserve grid selection. Check narrow and short viewports.

## Verify Steps

Run focused Calc name tests and Chromium dialog scenarios, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and rerun focused tests.

## Findings

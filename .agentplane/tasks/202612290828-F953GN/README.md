---
id: "202612290828-F953GN"
title: "Audit Writer scroll restoration on distant pages"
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
  updated_at: "2026-12-29T08:28:38.693Z"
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
    body: "Start: Audit Writer focus and scroll restoration for edits on later pages."
events:
  -
    type: "status"
    at: "2026-12-29T08:28:40.531Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit Writer focus and scroll restoration for edits on later pages."
doc_version: 3
doc_updated_at: "2026-12-29T08:28:40.531Z"
doc_updated_by: "CODER"
description: "Trace viewport jumps after connected editing actions on later Writer pages. Repair confirmed mismatches while retaining intentional navigation."
sections:
  Summary: "Audit Writer viewport retention during editing."
  Scope: "Existing Writer edit actions, selection and focus projection and targeted regression tests."
  Plan: "Trace browser focus and scroll restoration on distant pages. Reproduce unrequested viewport changes and repair the source. Check intentional movement remains available."
  Verify Steps: "Compare pinned Writer cursor behavior, run focused browser and Writer tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and rerun focused checks."
  Findings: ""
id_source: "generated"
---
## Summary

Audit Writer viewport retention during editing.

## Scope

Existing Writer edit actions, selection and focus projection and targeted regression tests.

## Plan

Trace browser focus and scroll restoration on distant pages. Reproduce unrequested viewport changes and repair the source. Check intentional movement remains available.

## Verify Steps

Compare pinned Writer cursor behavior, run focused browser and Writer tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and rerun focused checks.

## Findings

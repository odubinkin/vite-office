---
id: "202612210948-DFDTPD"
title: "Align Writer Find toolbar controls with native search controllers"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T09:49:00.313Z"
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
    body: "Start: trace Writer Find toolbar controls and isolate toolbar changes from dialog behavior."
events:
  -
    type: "status"
    at: "2026-12-21T09:49:00.674Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer Find toolbar controls and isolate toolbar changes from dialog behavior."
doc_version: 3
doc_updated_at: "2026-12-21T09:49:00.674Z"
doc_updated_by: "CODER"
description: "Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog."
sections:
  Summary: |-
    Align Writer Find toolbar controls with native search controllers

    Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.
  Scope: |-
    - In scope: Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.
    - Out of scope: unrelated refactors not required for "Align Writer Find toolbar controls with native search controllers".
  Plan: "Compare native toolbar command images and controller handling with WriterSearch. Correct toolbar-only mismatches and verify accessible names, keyboard and focus in targeted tests."
  Verify Steps: "Inspect native Writer Find resources and controllers. Run focused WriterSearch tests, scoped ESLint, office types and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Align Writer Find toolbar controls with native search controllers

Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.

## Scope

- In scope: Audit connected Find toolbar command icons, labels, focus and keyboard behavior against vendored Writer resources. Preserve the separate dialog.
- Out of scope: unrelated refactors not required for "Align Writer Find toolbar controls with native search controllers".

## Plan

Compare native toolbar command images and controller handling with WriterSearch. Correct toolbar-only mismatches and verify accessible names, keyboard and focus in targeted tests.

## Verify Steps

Inspect native Writer Find resources and controllers. Run focused WriterSearch tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

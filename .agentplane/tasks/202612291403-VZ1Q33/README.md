---
id: "202612291403-VZ1Q33"
title: "Align recent and favorite character interactions with LibreOffice"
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
  updated_at: "2026-12-29T14:04:43.942Z"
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
    body: "Start: Align history preview and frame activation in the existing character dialog with pinned LibreOffice."
events:
  -
    type: "status"
    at: "2026-12-29T14:04:44.306Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align history preview and frame activation in the existing character dialog with pinned LibreOffice."
doc_version: 3
doc_updated_at: "2026-12-29T14:04:44.306Z"
doc_updated_by: "CODER"
description: "Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests."
sections:
  Summary: |-
    Align recent and favorite character interactions with LibreOffice

    Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.
  Scope: |-
    - In scope: Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.
    - Out of scope: unrelated refactors not required for "Align recent and favorite character interactions with LibreOffice".
  Plan: "Compare Sfx icon view selection, focus and activation in the full picker and toolbar. Separate preview from dispatch and cover Calc frame and Writer chooser with regressions. Verify targeted behavior and close."
  Verify Steps: |-
    1. Compare pinned SfxCharmapContainer, SvxCharacterMap and IconView with the shared controls.
    2. Run focused Calc and Writer picker tests plus Calc standard toolbar in Chrome.
    3. Run ESLint, Prettier and git diff --check on changes.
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

Align recent and favorite character interactions with LibreOffice

Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.

## Scope

- In scope: Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.
- Out of scope: unrelated refactors not required for "Align recent and favorite character interactions with LibreOffice".

## Plan

Compare Sfx icon view selection, focus and activation in the full picker and toolbar. Separate preview from dispatch and cover Calc frame and Writer chooser with regressions. Verify targeted behavior and close.

## Verify Steps

1. Compare pinned SfxCharmapContainer, SvxCharacterMap and IconView with the shared controls.
2. Run focused Calc and Writer picker tests plus Calc standard toolbar in Chrome.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

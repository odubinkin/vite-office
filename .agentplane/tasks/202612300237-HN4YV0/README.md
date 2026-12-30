---
id: "202612300237-HN4YV0"
title: "Audit connected Writer and Calc toolbar command images"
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
  updated_at: "2026-12-30T02:37:58.294Z"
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
    body: "Start: Inspect command images on existing toolbars in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:37:58.653Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect command images on existing toolbars in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:37:58.653Z"
doc_updated_by: "CODER"
description: "Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar command images

    Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.
  Scope: |-
    - In scope: Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar command images".
  Plan: "Trace rendered toolbar buttons and compare images with pinned sources and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit connected Writer and Calc toolbar command images

Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.

## Scope

- In scope: Compare rendered toolbar commands against pinned UI definitions and distinguish required labels from accidental text or missing images. Correct verified mismatches and cover the presentation in Chrome.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar command images".

## Plan

Trace rendered toolbar buttons and compare images with pinned sources and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

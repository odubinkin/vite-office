---
id: "202612300244-N31841"
title: "Audit toolbar overflow indicators and focus during resize"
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
  updated_at: "2026-12-30T02:44:22.724Z"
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
    body: "Start: Inspect toolbar overflow focus in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:44:23.101Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect toolbar overflow focus in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:44:23.101Z"
doc_updated_by: "CODER"
description: "Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes."
sections:
  Summary: |-
    Audit toolbar overflow indicators and focus during resize

    Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.
  Scope: |-
    - In scope: Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.
    - Out of scope: unrelated refactors not required for "Audit toolbar overflow indicators and focus during resize".
  Plan: "Trace toolbar clipping, indicator and focus during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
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

Audit toolbar overflow indicators and focus during resize

Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.

## Scope

- In scope: Compare Writer and Calc toolbar overflow against pinned VCL. Correct confirmed indicator, clipping and keyboard focus issues as available width changes.
- Out of scope: unrelated refactors not required for "Audit toolbar overflow indicators and focus during resize".

## Plan

Trace toolbar clipping, indicator and focus during resize, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612300704-WSHK1Z"
title: "Verify Writer and Calc toolbar overflow against VCL"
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
  updated_at: "2026-12-30T07:06:07.565Z"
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
    body: "Start: Verify clipped command resources and restore native overflow menu key dispatch."
events:
  -
    type: "status"
    at: "2026-12-30T07:06:07.956Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify clipped command resources and restore native overflow menu key dispatch."
doc_version: 3
doc_updated_at: "2026-12-30T07:06:07.956Z"
doc_updated_by: "CODER"
description: "Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules."
sections:
  Summary: |-
    Verify Writer and Calc toolbar overflow against VCL

    Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.
  Scope: |-
    - In scope: Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.
    - Out of scope: unrelated refactors not required for "Verify Writer and Calc toolbar overflow against VCL".
  Plan: "Compare ToolBox overflow command presentation and keyboard dispatch with VCL. Decode clipped command icons in both modules, restore missing mnemonic handling, and verify focus after execution and popup routing."
  Verify Steps: "Compare pinned VCL menu sources. Run targeted shared keyboard tests and Chrome toolbar scenarios for Writer and Calc, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Verify Writer and Calc toolbar overflow against VCL

Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.

## Scope

- In scope: Check rendered command graphics and access to clipped controls, fix confirmed overflow divergences in existing command surfaces, and verify both modules.
- Out of scope: unrelated refactors not required for "Verify Writer and Calc toolbar overflow against VCL".

## Plan

Compare ToolBox overflow command presentation and keyboard dispatch with VCL. Decode clipped command icons in both modules, restore missing mnemonic handling, and verify focus after execution and popup routing.

## Verify Steps

Compare pinned VCL menu sources. Run targeted shared keyboard tests and Chrome toolbar scenarios for Writer and Calc, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

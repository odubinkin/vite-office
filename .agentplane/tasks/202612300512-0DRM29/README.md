---
id: "202612300512-0DRM29"
title: "Restore Calc date checklist disclosure on AutoFilter search changes"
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
  updated_at: "2026-12-30T05:13:28.591Z"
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
    body: "Start: align existing date branch expansion across Calc AutoFilter search and restore operations with the pinned source."
events:
  -
    type: "status"
    at: "2026-12-30T05:13:28.966Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align existing date branch expansion across Calc AutoFilter search and restore operations with the pinned source."
doc_version: 3
doc_updated_at: "2026-12-30T05:13:28.966Z"
doc_updated_by: "CODER"
description: "Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing."
sections:
  Summary: |-
    Restore Calc date checklist disclosure on AutoFilter search changes

    Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.
  Scope: |-
    - In scope: Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.
    - Out of scope: unrelated refactors not required for "Restore Calc date checklist disclosure on AutoFilter search changes".
  Plan: "1. CODER compare initMembers and ShowCheckEntry with the browser date hierarchy. 2. Preserve disclosure for surviving nodes and collapse reinserted branches. 3. Cover filtering and clearing in targeted Calc and Chrome tests and run scoped checks."
  Verify Steps: "Compare pinned Calc search and date tree sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Restore Calc date checklist disclosure on AutoFilter search changes

Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.

## Scope

- In scope: Compare the connected AutoFilter date tree with native search rebuilding and fix stale disclosure state across searches and clearing.
- Out of scope: unrelated refactors not required for "Restore Calc date checklist disclosure on AutoFilter search changes".

## Plan

1. CODER compare initMembers and ShowCheckEntry with the browser date hierarchy. 2. Preserve disclosure for surviving nodes and collapse reinserted branches. 3. Cover filtering and clearing in targeted Calc and Chrome tests and run scoped checks.

## Verify Steps

Compare pinned Calc search and date tree sources. Run targeted Calc AutoFilter tests, Chrome filter scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

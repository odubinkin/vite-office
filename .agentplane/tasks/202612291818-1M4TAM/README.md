---
id: "202612291818-1M4TAM"
title: "Align Writer Navigator content activation with upstream"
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
  updated_at: "2026-12-29T18:19:14.875Z"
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
    body: "Start: Compare native Writer tree activation and viewport behavior with the browser and test targeted corrections."
events:
  -
    type: "status"
    at: "2026-12-29T18:19:15.239Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare native Writer tree activation and viewport behavior with the browser and test targeted corrections."
doc_version: 3
doc_updated_at: "2026-12-29T18:19:15.239Z"
doc_updated_by: "CODER"
description: "Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches."
sections:
  Summary: |-
    Align Writer Navigator content activation with upstream

    Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.
  Scope: |-
    - In scope: Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.
    - Out of scope: unrelated refactors not required for "Align Writer Navigator content activation with upstream".
  Plan: "Trace content activation and caret geometry. Match native heading alignment without affecting ordinary selection or table navigation. Prove keyboard and mouse behavior in Chrome."
  Verify Steps: "Compare tree activation and scrolling against pinned content.cxx. Run targeted Writer Navigator tests and Chrome checks for heading activation and selection. Check changed files with ESLint, Prettier and git diff --check."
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

Align Writer Navigator content activation with upstream

Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.

## Scope

- In scope: Check existing table and heading navigation, keyboard and mouse activation and focus against pinned Writer and correct confirmed mismatches.
- Out of scope: unrelated refactors not required for "Align Writer Navigator content activation with upstream".

## Plan

Trace content activation and caret geometry. Match native heading alignment without affecting ordinary selection or table navigation. Prove keyboard and mouse behavior in Chrome.

## Verify Steps

Compare tree activation and scrolling against pinned content.cxx. Run targeted Writer Navigator tests and Chrome checks for heading activation and selection. Check changed files with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

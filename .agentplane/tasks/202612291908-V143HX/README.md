---
id: "202612291908-V143HX"
title: "Review Writer table arrow navigation at cell boundaries"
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
  updated_at: "2026-12-29T19:10:22.692Z"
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
    body: "Start: Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection."
events:
  -
    type: "status"
    at: "2026-12-29T19:10:23.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection."
doc_version: 3
doc_updated_at: "2026-12-29T19:10:23.049Z"
doc_updated_by: "CODER"
description: "Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks."
sections:
  Summary: |-
    Review Writer table arrow navigation at cell boundaries

    Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.
  Scope: |-
    - In scope: Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.
    - Out of scope: unrelated refactors not required for "Review Writer table arrow navigation at cell boundaries".
  Plan: "Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection."
  Verify Steps: "Compare SwEditWin::KeyInput with Writer Accelerators.xcu. Run targeted Writer geometry and keyboard resizing tests, Chrome table navigation and rotated cell scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Review Writer table arrow navigation at cell boundaries

Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.

## Scope

- In scope: Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.
- Out of scope: unrelated refactors not required for "Review Writer table arrow navigation at cell boundaries".

## Plan

Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection.

## Verify Steps

Compare SwEditWin::KeyInput with Writer Accelerators.xcu. Run targeted Writer geometry and keyboard resizing tests, Chrome table navigation and rotated cell scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

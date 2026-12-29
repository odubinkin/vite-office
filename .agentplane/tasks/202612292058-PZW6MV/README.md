---
id: "202612292058-PZW6MV"
title: "Audit office dialog panel consistency and compact layout"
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
  updated_at: "2026-12-29T20:59:26.791Z"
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
    body: "Start: Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks."
events:
  -
    type: "status"
    at: "2026-12-29T20:59:27.151Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks."
doc_version: 3
doc_updated_at: "2026-12-29T20:59:27.151Z"
doc_updated_by: "CODER"
description: "Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands."
sections:
  Summary: |-
    Audit office dialog panel consistency and compact layout

    Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.
  Scope: |-
    - In scope: Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.
    - Out of scope: unrelated refactors not required for "Audit office dialog panel consistency and compact layout".
  Plan: "Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks."
  Verify Steps: "Inspect pinned formuladialog.ui and shared panel styling. Run Calc function wizard unit tests and Chrome wizard and delete-dialog checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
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

Audit office dialog panel consistency and compact layout

Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.

## Scope

- In scope: Inspect existing Calc and Writer dialog presenters and shared styles. Reproduce and correct confirmed background, clipping or control accessibility issues without adding commands.
- Out of scope: unrelated refactors not required for "Audit office dialog panel consistency and compact layout".

## Plan

Inspect existing dialog presenters. Correct compact layout, panel consistency and keyboard gaps in the Calc Function Wizard, preserve range picking, and cover the confirmed failures with browser checks.

## Verify Steps

Inspect pinned formuladialog.ui and shared panel styling. Run Calc function wizard unit tests and Chrome wizard and delete-dialog checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

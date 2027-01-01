---
id: "202701011214-3ZDCEJ"
title: "Audit rendered Writer and Calc toolbar button icons"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T12:14:54.732Z"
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
    body: "Start: Inspect visible and overflow toolbar command images across browser widths."
events:
  -
    type: "status"
    at: "2027-01-01T12:14:55.092Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect visible and overflow toolbar command images across browser widths."
doc_version: 3
doc_updated_at: "2027-01-01T12:14:55.092Z"
doc_updated_by: "CODER"
description: "Check visible controls and contextual toolbar states in Chrome against pinned toolbar labels and icon resources, fixing any verified fallback or rendering gaps."
sections:
  Summary: |-
    Audit rendered Writer and Calc toolbar button icons

    Check visible controls and contextual toolbar states in Chrome against pinned toolbar labels and icon resources, fixing any verified fallback or rendering gaps.
  Scope: "Existing Writer and Calc toolbar images, overflow presentation, associated shared or module controls and focused regression tests. No new UI commands."
  Plan: "Inspect rendered buttons and clipped command menus in Writer and Calc. Compare missing or stale icon presentation to VCL, fix verified differences, add regression coverage and record targeted checks."
  Verify Steps: "Inspect pinned VCL toolbar and command resources. Build Vite and probe Chrome at narrow and wide widths. Run targeted toolbar browser checks, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit rendered Writer and Calc toolbar button icons

Check visible controls and contextual toolbar states in Chrome against pinned toolbar labels and icon resources, fixing any verified fallback or rendering gaps.

## Scope

Existing Writer and Calc toolbar images, overflow presentation, associated shared or module controls and focused regression tests. No new UI commands.

## Plan

Inspect rendered buttons and clipped command menus in Writer and Calc. Compare missing or stale icon presentation to VCL, fix verified differences, add regression coverage and record targeted checks.

## Verify Steps

Inspect pinned VCL toolbar and command resources. Build Vite and probe Chrome at narrow and wide widths. Run targeted toolbar browser checks, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

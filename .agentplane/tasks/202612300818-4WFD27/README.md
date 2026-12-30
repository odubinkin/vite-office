---
id: "202612300818-4WFD27"
title: "Keep Writer and Calc command images and checked state in toolbar overflow"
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
  updated_at: "2026-12-30T08:18:52.820Z"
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
    body: "Start: Compare toolbar image slots and checked backgrounds against VCL and verify both document types."
events:
  -
    type: "status"
    at: "2026-12-30T08:18:53.189Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare toolbar image slots and checked backgrounds against VCL and verify both document types."
doc_version: 3
doc_updated_at: "2026-12-30T08:18:53.189Z"
doc_updated_by: "CODER"
description: "Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text."
sections:
  Summary: |-
    Keep Writer and Calc command images and checked state in toolbar overflow

    Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.
  Scope: |-
    - In scope: Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.
    - Out of scope: unrelated refactors not required for "Keep Writer and Calc command images and checked state in toolbar overflow".
  Plan: "Audit Writer and Calc standard and formatting overflow images at narrow width, preserve enabled and checked command semantics and highlight checked image slots per VCL. Verify real decoded icons and keyboard activation."
  Verify Steps: "Inspect pinned menu painting and toolbar population, check command images in both applications and toggle states with keyboard and pointer. Run targeted Chrome toolbar tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks."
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

Keep Writer and Calc command images and checked state in toolbar overflow

Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.

## Scope

- In scope: Compare shared clipped toolbar entries against ToolBox::UpdateCustomMenu and Menu painting. Audit formatting and standard overflow image coverage and show checked image backgrounds without duplicate text.
- Out of scope: unrelated refactors not required for "Keep Writer and Calc command images and checked state in toolbar overflow".

## Plan

Audit Writer and Calc standard and formatting overflow images at narrow width, preserve enabled and checked command semantics and highlight checked image slots per VCL. Verify real decoded icons and keyboard activation.

## Verify Steps

Inspect pinned menu painting and toolbar population, check command images in both applications and toggle states with keyboard and pointer. Run targeted Chrome toolbar tests, Vite build, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

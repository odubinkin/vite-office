---
id: "202612040022-5DFMKD"
title: "Port Calc structural shift reference and block fit admission"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612031342-3SSYK6"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run office typecheck, scoped lint, formatting, JSDoc, module boundaries, size and pinned source provenance."
  - "Run targeted structural reference, sheet bounds, merges, and native block fit admission tests."
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:22:48.622Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T00:22:49.239Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T00:22:49.239Z"
doc_updated_by: "CODER"
description: "Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing."
sections:
  Summary: |-
    Port Calc structural shift reference and block fit admission

    Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.
  Scope: |-
    - In scope: Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.
    - Out of scope: unrelated refactors not required for "Port Calc structural shift reference and block fit admission".
  Plan: "Port ScTokenArray AdjustReferenceOnShift and its native insert/delete predicates, reference error accumulation, range-edge and sticky-boundary operations over the existing Calc token owners. Port ScDocument CanFitBlock and ordered rectangle calculation with source-backed merged-cell, worksheet-tail content/attribute and outline checks. Exercise both axes, existing formula reference semantics and the native admission contracts. Cell-store relocation and Edit Links area refresh remain follow-on consumers."
  Verify Steps: "Verify native row and column displacement, removed and restored references, range shrink/expansion, other sheets and external anchors, sticky endpoints and errors. Verify native FitBlock geometry and insertion admission with populated bounds, merge boundaries and unchanged rectangles. Run targeted formula/reference/merge tests and scoped TypeScript, formatting, lint, JSDoc, boundaries, authored sizes and source provenance."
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

Port Calc structural shift reference and block fit admission

Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.

## Scope

- In scope: Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.
- Out of scope: unrelated refactors not required for "Port Calc structural shift reference and block fit admission".

## Plan

Port ScTokenArray AdjustReferenceOnShift and its native insert/delete predicates, reference error accumulation, range-edge and sticky-boundary operations over the existing Calc token owners. Port ScDocument CanFitBlock and ordered rectangle calculation with source-backed merged-cell, worksheet-tail content/attribute and outline checks. Exercise both axes, existing formula reference semantics and the native admission contracts. Cell-store relocation and Edit Links area refresh remain follow-on consumers.

## Verify Steps

Verify native row and column displacement, removed and restored references, range shrink/expansion, other sheets and external anchors, sticky endpoints and errors. Verify native FitBlock geometry and insertion admission with populated bounds, merge boundaries and unchanged rectangles. Run targeted formula/reference/merge tests and scoped TypeScript, formatting, lint, JSDoc, boundaries, authored sizes and source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

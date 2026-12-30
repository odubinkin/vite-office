---
id: "202612300658-EDXDCG"
title: "Check connected toolbar icons against pinned command resources"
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
  updated_at: "2026-12-30T07:00:01.226Z"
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
    body: "Start: Check VCL spin icons and shared pointer interaction after toolbar resource review."
events:
  -
    type: "status"
    at: "2026-12-30T07:00:01.640Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check VCL spin icons and shared pointer interaction after toolbar resource review."
doc_version: 3
doc_updated_at: "2026-12-30T07:00:01.640Z"
doc_updated_by: "CODER"
description: "Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage."
sections:
  Summary: |-
    Check connected toolbar icons against pinned command resources

    Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.
  Scope: |-
    - In scope: Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.
    - Out of scope: unrelated refactors not required for "Check connected toolbar icons against pinned command resources".
  Plan: "Audit Writer and Calc toolbar icon sources. Replace confirmed textual spin arrow substitutes in the shared metric control with existing VCL SpinArrows. Preserve numeric owners, verify focus, modifiers, pointer repeat and compact dialog layout."
  Verify Steps: "Compare pinned VCL SpinField. Run targeted metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Check connected toolbar icons against pinned command resources

Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.

## Scope

- In scope: Audit Writer and Calc toolbar controls for unexpected text substitutes or missing graphics. Correct confirmed mismatches and verify rendered buttons without changing command coverage.
- Out of scope: unrelated refactors not required for "Check connected toolbar icons against pinned command resources".

## Plan

Audit Writer and Calc toolbar icon sources. Replace confirmed textual spin arrow substitutes in the shared metric control with existing VCL SpinArrows. Preserve numeric owners, verify focus, modifiers, pointer repeat and compact dialog layout.

## Verify Steps

Compare pinned VCL SpinField. Run targeted metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

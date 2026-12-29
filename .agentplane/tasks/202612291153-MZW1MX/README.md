---
id: "202612291153-MZW1MX"
title: "Audit connected Writer and Calc toolbar icon fallbacks"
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
  updated_at: "2026-12-29T11:53:34.316Z"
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
    body: "Start: Reproduce and correct existing toolbar icon mismatches."
events:
  -
    type: "status"
    at: "2026-12-29T11:53:35.368Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing toolbar icon mismatches."
doc_version: 3
doc_updated_at: "2026-12-29T11:53:35.368Z"
doc_updated_by: "CODER"
description: "Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar icon fallbacks

    Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.
  Scope: |-
    - In scope: Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon fallbacks".
  Plan: "Compare connected toolbar icons to pinned resources, reproduce discrepancies in targeted tests, fix existing toolbar presentation, run targeted checks and close."
  Verify Steps: |-
    1. Compare toolbar commands with pinned UI definitions and icon resources.
    2. Run targeted toolbar checks including browser rendering and accessible names.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Audit connected Writer and Calc toolbar icon fallbacks

Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.

## Scope

- In scope: Identify remaining text substitutions and missing or incorrect icons on existing Writer and Calc toolbar controls. Compare with pinned toolbar definitions and icon resources, repair confirmed gaps and verify accessible names and rendering.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon fallbacks".

## Plan

Compare connected toolbar icons to pinned resources, reproduce discrepancies in targeted tests, fix existing toolbar presentation, run targeted checks and close.

## Verify Steps

1. Compare toolbar commands with pinned UI definitions and icon resources.
2. Run targeted toolbar checks including browser rendering and accessible names.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

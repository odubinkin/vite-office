---
id: "202612291900-53RBEQ"
title: "Align number format entry selection and editing with CUI"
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
  updated_at: "2026-12-29T19:01:28.660Z"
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
    body: "Start: Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions."
events:
  -
    type: "status"
    at: "2026-12-29T19:01:29.017Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions."
doc_version: 3
doc_updated_at: "2026-12-29T19:01:29.017Z"
doc_updated_by: "CODER"
description: "Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts."
sections:
  Summary: |-
    Align number format entry selection and editing with CUI

    Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.
  Scope: |-
    - In scope: Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.
    - Out of scope: unrelated refactors not required for "Align number format entry selection and editing with CUI".
  Plan: "Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions."
  Verify Steps: "Compare pinned CUI edit and option handlers with the shared page and both implicit Add paths. Run targeted format tests, Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align number format entry selection and editing with CUI

Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.

## Scope

- In scope: Audit and correct the existing shared Numbers editor selection and user format transitions against pinned CUI and cover both dialog hosts.
- Out of scope: unrelated refactors not required for "Align number format entry selection and editing with CUI".

## Plan

Preserve pending comments through code and digit edits including temporary empty input. Isolate existing entries and suppress the default user-defined placeholder on implicit Add. Cover Calc and Writer transitions.

## Verify Steps

Compare pinned CUI edit and option handlers with the shared page and both implicit Add paths. Run targeted format tests, Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

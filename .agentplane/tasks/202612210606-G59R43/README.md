---
id: "202612210606-G59R43"
title: "Audit and correct upstream behavior of connected office UI"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-21T06:06:48.019Z"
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
    body: "Start: Compare existing controls and editing behavior to vendored LibreOffice and add regression coverage."
events:
  -
    type: "status"
    at: "2026-12-21T06:06:48.387Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare existing controls and editing behavior to vendored LibreOffice and add regression coverage."
doc_version: 3
doc_updated_at: "2026-12-21T06:06:48.387Z"
doc_updated_by: "CODER"
description: "Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands."
sections:
  Summary: |-
    Audit and correct upstream behavior of connected office UI

    Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.
  Scope: |-
    - In scope: Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.
    - Out of scope: unrelated refactors not required for "Audit and correct upstream behavior of connected office UI".
  Plan: "Audit connected Writer, Calc and shared UI against vendored sources, repair confirmed behavior gaps in existing paths and verify with targeted tests."
  Verify Steps: |-
    1. Compare connected controls with vendored LibreOffice resources and event paths.
    2. Run focused Vitest and Playwright regression tests covering affected UI, including toolbar rendering, cell navigation and viewport persistence.
    3. Run git diff --check and review remaining gaps.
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

Audit and correct upstream behavior of connected office UI

Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.

## Scope

- In scope: Trace existing UI against upstream, correct discrepancies including toolbar icons, table interaction and Writer scroll, and cover with regression tests without adding UI commands.
- Out of scope: unrelated refactors not required for "Audit and correct upstream behavior of connected office UI".

## Plan

Audit connected Writer, Calc and shared UI against vendored sources, repair confirmed behavior gaps in existing paths and verify with targeted tests.

## Verify Steps

1. Compare connected controls with vendored LibreOffice resources and event paths.
2. Run focused Vitest and Playwright regression tests covering affected UI, including toolbar rendering, cell navigation and viewport persistence.
3. Run git diff --check and review remaining gaps.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

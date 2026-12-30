---
id: "202612300740-353NK6"
title: "Audit Writer table dialog focus and viewport restoration on later pages"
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
  updated_at: "2026-12-30T07:42:08.171Z"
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
    body: "Start: Verify table properties focus, page resets and return to the Writer canvas."
events:
  -
    type: "status"
    at: "2026-12-30T07:42:08.921Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify table properties focus, page resets and return to the Writer canvas."
doc_version: 3
doc_updated_at: "2026-12-30T07:42:08.921Z"
doc_updated_by: "CODER"
description: "Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches."
sections:
  Summary: |-
    Audit Writer table dialog focus and viewport restoration on later pages

    Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.
  Scope: |-
    - In scope: Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.
    - Out of scope: unrelated refactors not required for "Audit Writer table dialog focus and viewport restoration on later pages".
  Plan: "Compare Writer table properties responses with VCL and current-page Reset with Sfx and SvxBkgTabPage. Isolate background and border drafts, restore modal keyboard and focus behavior, verify cancel and accepted changes on later pages."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table dialog tests and Chrome table properties and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer table dialog focus and viewport restoration on later pages

Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.

## Scope

- In scope: Trace existing table dialog cancellation, execution and subsequent editing on scrolled pages. Compare with Writer and VCL and fix confirmed focus or scroll mismatches.
- Out of scope: unrelated refactors not required for "Audit Writer table dialog focus and viewport restoration on later pages".

## Plan

Compare Writer table properties responses with VCL and current-page Reset with Sfx and SvxBkgTabPage. Isolate background and border drafts, restore modal keyboard and focus behavior, verify cancel and accepted changes on later pages.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table dialog tests and Chrome table properties and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

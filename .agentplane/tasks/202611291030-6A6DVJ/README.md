---
id: "202611291030-6A6DVJ"
title: "Connect the Writer Styles hierarchy and paragraph category filters"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:30:34.122Z"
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
    at: "2026-11-29T10:30:42.653Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:30:42.653Z"
doc_updated_by: "CODER"
description: "Project native paragraph and style-pool categories and style derivation into the existing Styles deck. Add the original Hierarchical switch, retain row expansion per family and reuse native style apply and context requests in both views. Verify the represented style pool, keyboard navigation and hidden-style hierarchy against the pinned sources."
sections:
  Summary: |-
    Connect the Writer Styles hierarchy and paragraph category filters

    Project native paragraph and style-pool categories and style derivation into the existing Styles deck. Add the original Hierarchical switch, retain row expansion per family and reuse native style apply and context requests in both views. Verify the represented style pool, keyboard navigation and hidden-style hierarchy against the pinned sources.
  Scope: |-
    - In scope: Project native paragraph and style-pool categories and style derivation into the existing Styles deck. Add the original Hierarchical switch, retain row expansion per family and reuse native style apply and context requests in both views. Verify the represented style pool, keyboard navigation and hidden-style hierarchy against the pinned sources.
    - Out of scope: unrelated refactors not required for "Connect the Writer Styles hierarchy and paragraph category filters".
  Plan: "Port original category tests and style-sheet parent resolution for represented styles. Implement native hierarchy tree admission and retained expansion separately from flat mode, connect controls and reuse the original StyleApply and context requests. Preserve current document I/O and validate source-backed category and sidebar interactions with focused checks."
  Verify Steps: "Run focused Writer style owner, pool, dialog and category tests, build the office workspace and exercise flat and hierarchical Styles sidebar with keyboard and pointer in Chromium. Verify source provenance, repository structure, lint and formatting for touched files."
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

Connect the Writer Styles hierarchy and paragraph category filters

Project native paragraph and style-pool categories and style derivation into the existing Styles deck. Add the original Hierarchical switch, retain row expansion per family and reuse native style apply and context requests in both views. Verify the represented style pool, keyboard navigation and hidden-style hierarchy against the pinned sources.

## Scope

- In scope: Project native paragraph and style-pool categories and style derivation into the existing Styles deck. Add the original Hierarchical switch, retain row expansion per family and reuse native style apply and context requests in both views. Verify the represented style pool, keyboard navigation and hidden-style hierarchy against the pinned sources.
- Out of scope: unrelated refactors not required for "Connect the Writer Styles hierarchy and paragraph category filters".

## Plan

Port original category tests and style-sheet parent resolution for represented styles. Implement native hierarchy tree admission and retained expansion separately from flat mode, connect controls and reuse the original StyleApply and context requests. Preserve current document I/O and validate source-backed category and sidebar interactions with focused checks.

## Verify Steps

Run focused Writer style owner, pool, dialog and category tests, build the office workspace and exercise flat and hierarchical Styles sidebar with keyboard and pointer in Chromium. Verify source provenance, repository structure, lint and formatting for touched files.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

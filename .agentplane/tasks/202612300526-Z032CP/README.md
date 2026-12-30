---
id: "202612300526-Z032CP"
title: "Align Calc Options page restoration across repeat openings"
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
  updated_at: "2026-12-30T05:27:29.515Z"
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
    body: "Start: restore the Calc Options selection and header across openings, retaining only the page identifier and respecting validation."
events:
  -
    type: "status"
    at: "2026-12-30T05:27:29.878Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore the Calc Options selection and header across openings, retaining only the page identifier and respecting validation."
doc_version: 3
doc_updated_at: "2026-12-30T05:27:29.878Z"
doc_updated_by: "CODER"
description: "Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages."
sections:
  Summary: |-
    Align Calc Options page restoration across repeat openings

    Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.
  Scope: |-
    - In scope: Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.
    - Out of scope: unrelated refactors not required for "Align Calc Options page restoration across repeat openings".
  Plan: "1. CODER compare ActivateLastSelection and SelectHdl_Impl with Calc Options. 2. Preserve only the last successfully activated page for the application session, restore the first connected page by default and mirror the selected title. 3. Exercise reopen after cancel and accept, rejected transitions, fresh drafts and compact layouts."
  Verify Steps: "Compare pinned treeopt sources and Calc page order. Check targeted Calc options consumers, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc Options page restoration across repeat openings

Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.

## Scope

- In scope: Compare native Options page retention with the existing Calc dialog. Preserve last active page and reset drafts on reopening without adding pages.
- Out of scope: unrelated refactors not required for "Align Calc Options page restoration across repeat openings".

## Plan

1. CODER compare ActivateLastSelection and SelectHdl_Impl with Calc Options. 2. Preserve only the last successfully activated page for the application session, restore the first connected page by default and mirror the selected title. 3. Exercise reopen after cancel and accept, rejected transitions, fresh drafts and compact layouts.

## Verify Steps

Compare pinned treeopt sources and Calc page order. Check targeted Calc options consumers, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

---
id: "202612031353-17CMKX"
title: "Reopen the last edited browser document on reload"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "git diff --check"
  - "node_modules/.bin/vitest run --root apps/office src/framework/browser/app/desktop.test.tsx"
  - "npm run typecheck --workspace @vite-office/office"
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T13:54:08.682Z"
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
    at: "2026-12-03T13:54:28.626Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T13:54:28.626Z"
doc_updated_by: "CODER"
description: "Restore the most recently edited Writer or Calc document already stored in the current browser, with a blank workspace when restoration is unavailable and the existing autosave policy preserved."
sections:
  Summary: |-
    Reopen the last edited browser document on reload

    Restore the most recently edited Writer or Calc document already stored in the current browser, with a blank workspace when restoration is unavailable and the existing autosave policy preserved.
  Scope: |-
    - In scope: Restore the most recently edited Writer or Calc document already stored in the current browser, with a blank workspace when restoration is unavailable and the existing autosave policy preserved.
    - Out of scope: unrelated refactors not required for "Reopen the last edited browser document on reload".
  Plan: "Remember the last edited browser document for each editor and restore it through the existing document open workflow. Keep blank startup for absent or unavailable records and preserve the current autosave policy. Add reload regressions for Writer and Calc and run the declared checks."
  Verify Steps: |-
    1. Run `node_modules/.bin/vitest run --root apps/office src/framework/browser/app/desktop.test.tsx`. Confirm Writer and Calc recover the most recently edited saved document after a new workspace mount, and that a missing saved identity falls back to a blank document.
    2. Run `npm run typecheck --workspace @vite-office/office` to check suite composition and storage types.
    3. Run `git diff --check` to validate the task changes.
    4. Run `ap doctor` and `node .agentplane/policy/check-routing.mjs` for the required local evaluator checks.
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

Reopen the last edited browser document on reload

Restore the most recently edited Writer or Calc document already stored in the current browser, with a blank workspace when restoration is unavailable and the existing autosave policy preserved.

## Scope

- In scope: Restore the most recently edited Writer or Calc document already stored in the current browser, with a blank workspace when restoration is unavailable and the existing autosave policy preserved.
- Out of scope: unrelated refactors not required for "Reopen the last edited browser document on reload".

## Plan

Remember the last edited browser document for each editor and restore it through the existing document open workflow. Keep blank startup for absent or unavailable records and preserve the current autosave policy. Add reload regressions for Writer and Calc and run the declared checks.

## Verify Steps

1. Run `node_modules/.bin/vitest run --root apps/office src/framework/browser/app/desktop.test.tsx`. Confirm Writer and Calc recover the most recently edited saved document after a new workspace mount, and that a missing saved identity falls back to a blank document.
2. Run `npm run typecheck --workspace @vite-office/office` to check suite composition and storage types.
3. Run `git diff --check` to validate the task changes.
4. Run `ap doctor` and `node .agentplane/policy/check-routing.mjs` for the required local evaluator checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

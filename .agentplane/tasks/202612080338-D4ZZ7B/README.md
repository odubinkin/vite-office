---
id: "202612080338-D4ZZ7B"
title: "Integrate December 8 Writer and Calc branch updates"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "Compare the final local and published refs for main, writer, and calc and confirm main ancestry and preservation of pre-existing local files."
  - "Run ap doctor and node .agentplane/policy/check-routing.mjs."
  - "Run focused checks for each module affected by merge conflicts."
  - "Run npm run verify on the integrated main including coverage and all browser projects."
plan_approval:
  state: "approved"
  updated_at: "2026-12-08T03:39:03.679Z"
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
    at: "2026-12-08T03:39:09.195Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-08T03:39:09.195Z"
doc_updated_by: "CODER"
description: "Publish current development commits, merge Writer and Calc into main, resolve conflicts and run focused and full verification, document newly suspected core upstream defects, publish main, and synchronize and publish writer and calc. Preserve unrelated local files."
sections:
  Summary: "Integrate current Writer and Calc development commits into main and synchronize all three published branches."
  Scope: "The main, writer, and calc checkouts and corresponding origin branches. Resolve integration conflicts and verification failures. Record suspected upstream core issues in the module-specific docs when observed. Preserve pre-existing local task changes and test outputs."
  Plan: "Publish Writer and Calc; integrate sequentially on main with conflict resolution and scoped fixes; run focused checks and npm run verify; publish main; sync and publish both development branches and confirm ancestry and remote heads."
  Verify Steps: |-
    1. Run focused module checks covering paths with textual conflicts and repair resulting failures.
    2. Run npm run verify on integrated main, including all browser projects.
    3. Run ap doctor and node .agentplane/policy/check-routing.mjs.
    4. Compare the final local and published refs for main, writer, and calc. Confirm main ancestry and the preservation of original checkout changes and output artifacts.
  Verification: "Pending."
  Rollback Plan: "Before publication, stop on unexpected divergence and preserve the original checkouts. Use a reviewed revert for any published change that must be undone."
  Findings: "Pending."
id_source: "generated"
---
## Summary

Integrate current Writer and Calc development commits into main and synchronize all three published branches.

## Scope

The main, writer, and calc checkouts and corresponding origin branches. Resolve integration conflicts and verification failures. Record suspected upstream core issues in the module-specific docs when observed. Preserve pre-existing local task changes and test outputs.

## Plan

Publish Writer and Calc; integrate sequentially on main with conflict resolution and scoped fixes; run focused checks and npm run verify; publish main; sync and publish both development branches and confirm ancestry and remote heads.

## Verify Steps

1. Run focused module checks covering paths with textual conflicts and repair resulting failures.
2. Run npm run verify on integrated main, including all browser projects.
3. Run ap doctor and node .agentplane/policy/check-routing.mjs.
4. Compare the final local and published refs for main, writer, and calc. Confirm main ancestry and the preservation of original checkout changes and output artifacts.

## Verification

Pending.

## Rollback Plan

Before publication, stop on unexpected divergence and preserve the original checkouts. Use a reviewed revert for any published change that must be undone.

## Findings

Pending.

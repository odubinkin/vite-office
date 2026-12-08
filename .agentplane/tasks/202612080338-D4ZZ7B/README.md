---
id: "202612080338-D4ZZ7B"
title: "Integrate December 8 Writer and Calc branch updates"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 6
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
doc_updated_at: "2026-12-08T03:48:17.989Z"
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
  Findings: |-
    Published Writer 1712830e7 and Calc c997d8010 via the configured repository HTTPS endpoint after SSH public-key authentication was rejected. Main merged both heads without textual conflicts in 615bb62ed and a5e1184a3. Both branches updated the shared module boundary rules; the combined check passed. The integrated upstream issue journals contain 29 new Calc entries and 15 new Writer entries from the incoming branches.

    The registry parity checks found a stale documentation anchor for controller contracts moved from ScGridWindow.tsx into ScGridWindow.types.ts. Commit c83570535 updates the evidence reference. Both registry CLI checks subsequently report zero semantic violations.

    The standard verify runner initially stopped at a Node heap exhaustion in its whole-tree Prettier invocation. Formatting is being verified with small batches of repository files and the remaining verify commands run independently. The browser suite was restarted with the exact Playwright Chromium installed in ignored task-local storage after the default browser cache lacked the required binary. All current logs are in .agentplane/tmp/D4ZZ7B.

    The main checkout contained a pre-existing change to task 202612031353-17CMKX and unrelated untracked browser/task output. Calc contained 15,138 untracked paths under output/. These are outside the integration commits.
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

Published Writer 1712830e7 and Calc c997d8010 via the configured repository HTTPS endpoint after SSH public-key authentication was rejected. Main merged both heads without textual conflicts in 615bb62ed and a5e1184a3. Both branches updated the shared module boundary rules; the combined check passed. The integrated upstream issue journals contain 29 new Calc entries and 15 new Writer entries from the incoming branches.

The registry parity checks found a stale documentation anchor for controller contracts moved from ScGridWindow.tsx into ScGridWindow.types.ts. Commit c83570535 updates the evidence reference. Both registry CLI checks subsequently report zero semantic violations.

The standard verify runner initially stopped at a Node heap exhaustion in its whole-tree Prettier invocation. Formatting is being verified with small batches of repository files and the remaining verify commands run independently. The browser suite was restarted with the exact Playwright Chromium installed in ignored task-local storage after the default browser cache lacked the required binary. All current logs are in .agentplane/tmp/D4ZZ7B.

The main checkout contained a pre-existing change to task 202612031353-17CMKX and unrelated untracked browser/task output. Calc contained 15,138 untracked paths under output/. These are outside the integration commits.

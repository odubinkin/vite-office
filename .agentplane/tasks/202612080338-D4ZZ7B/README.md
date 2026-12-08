---
id: "202612080338-D4ZZ7B"
title: "Integrate December 8 Writer and Calc branch updates"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 7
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
doc_updated_at: "2026-12-08T05:11:16.376Z"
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
    Published Writer 1712830e7 and Calc c997d8010 through GitHub HTTPS after SSH public-key authentication was rejected. Main merged both heads without textual conflicts in 615bb62ed and a5e1184a3. The shared boundary check passed for 3998 runtime sources and 29568 relative imports. The incoming issue journals include 29 Calc and 15 Writer entries. The integration tests uncovered stale local expectations and no new suspected upstream core defects.

    Commit c83570535 follows the Calc grid controller contract into ScGridWindow.types.ts. Both registry CLI checks report zero semantic violations. Commit 925d18aa9 updates expected counts for 111 registry commands and 143 verified Writer identities. Inventory coverage subsequently passed for all 131 assertions with full coverage. Tooling passed 197 assertions on the replay with a 30-second command-line test timeout.

    Production TypeScript and Vite build, static build smoke, lint, type checking, resource generation, JSDoc, size, source tree, identity, source provenance, doctor and policy routing passed. The default Prettier process exhausted its Node heap. Equivalent batched checking passed across the repository file inventory and individual checks passed for the final modified test files.

    The headless Chromium build required by the installed Playwright was provisioned in task-local ignored storage. The complete browser run executed 704 scenarios in Writer, Calc and shared. It initially passed 696. All eight original failures passed their focused replays. Three Writer Wrap tests now assert controls, persistence and undo instead of old CSS reservation measurements. Calc sheet popup and standard toolbar tests account for Duplicate Sheet and Clone Formatting. The unchanged Calc ODS responsiveness test passed on replay with a 186.7 ms import timer gap under its original 200 ms gate.

    The parallel application Istanbul run hit memory contention and timed out instrumented Calc fixtures before it was interrupted. Four selected Calc assertions including earlier view settings and named range timeouts passed their focused replay. The ordinary full application test run is still in progress. A targeted Istanbul check reproduced 0/19 covered statements, 0/12 branches, 0/6 functions and 0/17 lines for the unchanged LanguageTag pointer under the existing 100 percent global requirement. The user was asked whether this legacy coverage gap may be accepted once other verification is green.

    Logs are under .agentplane/tmp/D4ZZ7B. The main checkout pre-existing README change is untouched. Calc originally had 15,138 untracked files under output; preserve them through the final synchronization.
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

Published Writer 1712830e7 and Calc c997d8010 through GitHub HTTPS after SSH public-key authentication was rejected. Main merged both heads without textual conflicts in 615bb62ed and a5e1184a3. The shared boundary check passed for 3998 runtime sources and 29568 relative imports. The incoming issue journals include 29 Calc and 15 Writer entries. The integration tests uncovered stale local expectations and no new suspected upstream core defects.

Commit c83570535 follows the Calc grid controller contract into ScGridWindow.types.ts. Both registry CLI checks report zero semantic violations. Commit 925d18aa9 updates expected counts for 111 registry commands and 143 verified Writer identities. Inventory coverage subsequently passed for all 131 assertions with full coverage. Tooling passed 197 assertions on the replay with a 30-second command-line test timeout.

Production TypeScript and Vite build, static build smoke, lint, type checking, resource generation, JSDoc, size, source tree, identity, source provenance, doctor and policy routing passed. The default Prettier process exhausted its Node heap. Equivalent batched checking passed across the repository file inventory and individual checks passed for the final modified test files.

The headless Chromium build required by the installed Playwright was provisioned in task-local ignored storage. The complete browser run executed 704 scenarios in Writer, Calc and shared. It initially passed 696. All eight original failures passed their focused replays. Three Writer Wrap tests now assert controls, persistence and undo instead of old CSS reservation measurements. Calc sheet popup and standard toolbar tests account for Duplicate Sheet and Clone Formatting. The unchanged Calc ODS responsiveness test passed on replay with a 186.7 ms import timer gap under its original 200 ms gate.

The parallel application Istanbul run hit memory contention and timed out instrumented Calc fixtures before it was interrupted. Four selected Calc assertions including earlier view settings and named range timeouts passed their focused replay. The ordinary full application test run is still in progress. A targeted Istanbul check reproduced 0/19 covered statements, 0/12 branches, 0/6 functions and 0/17 lines for the unchanged LanguageTag pointer under the existing 100 percent global requirement. The user was asked whether this legacy coverage gap may be accepted once other verification is green.

Logs are under .agentplane/tmp/D4ZZ7B. The main checkout pre-existing README change is untouched. Calc originally had 15,138 untracked files under output; preserve them through the final synchronization.

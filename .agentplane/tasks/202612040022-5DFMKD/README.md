---
id: "202612040022-5DFMKD"
title: "Port Calc structural shift reference and block fit admission"
result_summary: "Ported native structural reference updates and FitBlock admission and connected the original initial area-link fit gate."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612031342-3SSYK6"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run office typecheck, scoped lint, formatting, JSDoc, module boundaries, size and pinned source provenance."
  - "Run targeted structural reference, sheet bounds, merges, and native block fit admission tests."
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:22:48.622Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T00:30:42.407Z"
  updated_by: "CODER"
  note: "26 targeted Calc cases and an eight-case token retest passed. Verified native structural token relocation, FitBlock admission, initial external area rejection, static checks and pinned source provenance."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T00:30:52.908Z"
  updated_by: "EVALUATOR"
  note: "Native structural reference and fit admission are verified through token, merge and existing External Data paths."
  evaluated_sha: "9925595c74042baf04e3c4de0e3022e2083c1678"
  blueprint_digest: "eaf70c0437e307ea9ee48f69effb5ce4c4ec93277207a5838920f6a43db6b818"
  evidence_refs:
    - ".agentplane/tasks/202612040022-5DFMKD/README.md"
    - ".agentplane/tasks/202612040022-5DFMKD/quality/20261204-003052908-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040022-5DFMKD/quality/20261204-003052908-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040022-5DFMKD/quality/20261204-003052908-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040022-5DFMKD/blueprint/resolved-snapshot.json"
    - "output/calc-next/fit-final-tests.log"
    - "output/calc-next/fit-token-retest.log"
    - "output/calc-next/fit-provenance.log"
  findings:
    - "Tests cover the original insertion and deletion scenarios, named and external references, storage edge capacity, and registered-but-unpopulated areas."
commit:
  hash: "9925595c74042baf04e3c4de0e3022e2083c1678"
  message: "✨ 5DFMKD calc: port structural references and block admission"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 26 affected Calc cases, static checks and pinned structural reference and area admission provenance."
events:
  -
    type: "status"
    at: "2026-12-04T00:22:49.239Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T00:30:42.407Z"
    author: "CODER"
    state: "ok"
    note: "26 targeted Calc cases and an eight-case token retest passed. Verified native structural token relocation, FitBlock admission, initial external area rejection, static checks and pinned source provenance."
  -
    type: "status"
    at: "2026-12-04T00:32:02.098Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 26 affected Calc cases, static checks and pinned structural reference and area admission provenance."
doc_version: 3
doc_updated_at: "2026-12-04T00:32:02.099Z"
doc_updated_by: "CODER"
description: "Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing."
sections:
  Summary: |-
    Port Calc structural shift reference and block fit admission

    Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.
  Scope: |-
    - In scope: Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.
    - Out of scope: unrelated refactors not required for "Port Calc structural shift reference and block fit admission".
  Plan: "Port ScTokenArray AdjustReferenceOnShift and its native insert/delete predicates, reference error accumulation, range-edge and sticky-boundary operations over the existing Calc token owners. Port ScDocument CanFitBlock and ordered rectangle calculation with source-backed merged-cell, worksheet-tail content/attribute and outline checks. Exercise both axes, existing formula reference semantics and the native admission contracts. Cell-store relocation and Edit Links area refresh remain follow-on consumers."
  Verify Steps: "Verify native row and column displacement, removed and restored references, range shrink/expansion, other sheets and external anchors, sticky endpoints and errors. Verify native FitBlock geometry and insertion admission with populated bounds, merge boundaries and unchanged rectangles. Run targeted formula/reference/merge tests and scoped TypeScript, formatting, lint, JSDoc, boundaries, authored sizes and source provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T00:30:42.407Z — VERIFY — ok

    By: CODER

    Note: 26 targeted Calc cases and an eight-case token retest passed. Verified native structural token relocation, FitBlock admission, initial external area rejection, static checks and pinned source provenance.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T00:30:41.821Z, excerpt_hash=sha256:f7943a250e28bbd469caeb0707893cba587a134013f7ab7361c1d9f8f568858e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040022-5DFMKD/blueprint/resolved-snapshot.json
    - old_digest: eaf70c0437e307ea9ee48f69effb5ce4c4ec93277207a5838920f6a43db6b818
    - current_digest: eaf70c0437e307ea9ee48f69effb5ce4c4ec93277207a5838920f6a43db6b818
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040022-5DFMKD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040022-5DFMKD
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/tool/token.shift.test.ts src/sc/source/core/data/document.fit-block.test.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/source/core/data/merge-cells.test.ts src/sc/source/core/tool/token-copy.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 26 cases in five affected modules. Retested all eight token-shift cases after switching the fixture to the native public AddToken method.
    - Commands `npm run typecheck --workspace @vite-office/office -- --incremental`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass. Scope nine authored files with 3,665 runtime sources scanned for boundaries.
    - Commands `node_modules/.bin/tsx output/calc-next/fit-provenance.ts` and `node_modules/.bin/tsx output/calc-next/fit-semantics.ts`. Result pass. Evidence six scoped provenance modules and 19 resolved capability markers.
    - CALC-1000 documents the original initial fit rejection, including the empty source registration when the copy is rejected. Structural movement of stored worksheet cells remains a downstream consumer of the tested token and admission owners.
id_source: "generated"
---
## Summary

Port Calc structural shift reference and block fit admission

Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.

## Scope

- In scope: Implement native token reference updates for rectangular insertion and deletion, sticky and edge expansion, merged-block admission and worksheet edge checks as the shared prerequisites of structural cell editing and external range resizing.
- Out of scope: unrelated refactors not required for "Port Calc structural shift reference and block fit admission".

## Plan

Port ScTokenArray AdjustReferenceOnShift and its native insert/delete predicates, reference error accumulation, range-edge and sticky-boundary operations over the existing Calc token owners. Port ScDocument CanFitBlock and ordered rectangle calculation with source-backed merged-cell, worksheet-tail content/attribute and outline checks. Exercise both axes, existing formula reference semantics and the native admission contracts. Cell-store relocation and Edit Links area refresh remain follow-on consumers.

## Verify Steps

Verify native row and column displacement, removed and restored references, range shrink/expansion, other sheets and external anchors, sticky endpoints and errors. Verify native FitBlock geometry and insertion admission with populated bounds, merge boundaries and unchanged rectangles. Run targeted formula/reference/merge tests and scoped TypeScript, formatting, lint, JSDoc, boundaries, authored sizes and source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T00:30:42.407Z — VERIFY — ok

By: CODER

Note: 26 targeted Calc cases and an eight-case token retest passed. Verified native structural token relocation, FitBlock admission, initial external area rejection, static checks and pinned source provenance.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T00:30:41.821Z, excerpt_hash=sha256:f7943a250e28bbd469caeb0707893cba587a134013f7ab7361c1d9f8f568858e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040022-5DFMKD/blueprint/resolved-snapshot.json
- old_digest: eaf70c0437e307ea9ee48f69effb5ce4c4ec93277207a5838920f6a43db6b818
- current_digest: eaf70c0437e307ea9ee48f69effb5ce4c4ec93277207a5838920f6a43db6b818
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040022-5DFMKD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040022-5DFMKD
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command from apps/office: `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/tool/token.shift.test.ts src/sc/source/core/data/document.fit-block.test.ts src/sc/browser/presentation/calc-external-data.test.tsx src/sc/source/core/data/merge-cells.test.ts src/sc/source/core/tool/token-copy.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose`. Result pass. Evidence 26 cases in five affected modules. Retested all eight token-shift cases after switching the fixture to the native public AddToken method.
- Commands `npm run typecheck --workspace @vite-office/office -- --incremental`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass. Scope nine authored files with 3,665 runtime sources scanned for boundaries.
- Commands `node_modules/.bin/tsx output/calc-next/fit-provenance.ts` and `node_modules/.bin/tsx output/calc-next/fit-semantics.ts`. Result pass. Evidence six scoped provenance modules and 19 resolved capability markers.
- CALC-1000 documents the original initial fit rejection, including the empty source registration when the copy is rejected. Structural movement of stored worksheet cells remains a downstream consumer of the tested token and admission owners.

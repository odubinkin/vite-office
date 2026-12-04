---
id: "202612040109-0YX5RV"
title: "Wire Calc document and sheet vertical structural edits"
result_summary: "Connected native document and table vertical edits with formula listening, geometry, outline and conditional coverage. Recorded CALC-1005 and CALC-1006."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040056-BSHF8T"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T01:09:51.755Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T01:20:10.263Z"
  updated_by: "CODER"
  note: "87 focused tests passed. Application typecheck, scoped lint, formatting and JSDoc, file limits, module boundaries and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T01:20:11.110Z"
  updated_by: "EVALUATOR"
  note: "Calc document and table row insertion and deletion retain the pinned reference and physical storage order."
  evaluated_sha: "fe840ae16a3590f4aae7fb33df2807f5e9a2ffb4"
  blueprint_digest: "cc6b2a5a60f99acce6fd6aff895568554e6ee4f3e9db293a0ccd80092d3d66f8"
  evidence_refs:
    - ".agentplane/tasks/202612040109-0YX5RV/README.md"
    - ".agentplane/tasks/202612040109-0YX5RV/quality/20261204-012011110-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040109-0YX5RV/quality/20261204-012011110-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040109-0YX5RV/quality/20261204-012011110-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040109-0YX5RV/blueprint/resolved-snapshot.json"
    - "output/calc-next/rows-verified-tests.log"
    - "output/calc-next/rows-provenance.log"
    - "fe840ae16a3590f4aae7fb33df2807f5e9a2ffb4"
  findings:
    - "Affected formulas and sheet metadata survive real row operations. Terminal deletion, shared listener repair, marked sheets and conditional predecessor coverage are verified."
commit:
  hash: "fe840ae16a3590f4aae7fb33df2807f5e9a2ffb4"
  message: "🧩 0YX5RV calc: keep row operation facades within file limits"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 87 targeted Calc tests, typecheck, scoped quality checks and pinned provenance passed."
events:
  -
    type: "status"
    at: "2026-12-04T01:10:11.014Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T01:20:10.263Z"
    author: "CODER"
    state: "ok"
    note: "87 focused tests passed. Application typecheck, scoped lint, formatting and JSDoc, file limits, module boundaries and provenance passed."
  -
    type: "status"
    at: "2026-12-04T01:21:26.080Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 87 targeted Calc tests, typecheck, scoped quality checks and pinned provenance passed."
doc_version: 3
doc_updated_at: "2026-12-04T01:21:26.081Z"
doc_updated_by: "CODER"
description: "Connect native row strip insertion/deletion at ScDocument and ScTable with admission, broadcasting, shared formula repair, visibility, outline, page breaks and conditional format growth. Verify real worksheet and cross-sheet editing via pinned core scenarios."
sections:
  Summary: |-
    Wire Calc document and sheet vertical structural edits

    Connect native row strip insertion/deletion at ScDocument and ScTable with admission, broadcasting, shared formula repair, visibility, outline, page breaks and conditional format growth. Verify real worksheet and cross-sheet editing via pinned core scenarios.
  Scope: "Connect document and table InsertRow/DeleteRow using existing admission, references, broadcasting and per-column storage. Port native row visibility and height, manual flags and breaks, outline updates, conditional range inheritance, shared group listener repair and final recalculation. Preserve the pinned row command contract for callers, including partial column strips, selected sheets and reference undo. Horizontal edit, FitBlock and browser command routing remain their follow-on owners."
  Plan: "Bind the vertical table operation to native metadata and column owners. Orchestrate reference and broadcast phases, selected sheet chunks and group repair at the document boundary. Verify realistic pinned formula and conditional tests and critical geometry and broadcast regressions."
  Verify Steps: |-
    1. Run the focused document row shift, column storage, shared and structural reference, conditional and outline suites. Cover original target formulas, retained and deleted subscriptions, terminal deletion, insertion admission and selected sheet geometry.
    2. Run application typecheck, scoped lint and formatting, JSDoc, file size, module boundaries, source provenance and diff checks.
    3. Compare actual broadcast, update and physical operation ordering to the pinned owners and record verified source edge cases.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T01:20:10.263Z — VERIFY — ok

    By: CODER

    Note: 87 focused tests passed. Application typecheck, scoped lint, formatting and JSDoc, file limits, module boundaries and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T01:20:09.593Z, excerpt_hash=sha256:83fb989be8bcbf59cb92019ae3bfbdda6c7706ef0fcf5afdfb9d4cce11f272ac

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040109-0YX5RV/blueprint/resolved-snapshot.json
    - old_digest: cc6b2a5a60f99acce6fd6aff895568554e6ee4f3e9db293a0ccd80092d3d66f8
    - current_digest: cc6b2a5a60f99acce6fd6aff895568554e6ee4f3e9db293a0ccd80092d3d66f8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040109-0YX5RV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040109-0YX5RV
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
    Native `ScDocument::InsertRow` and `DeleteRow` now assemble selected sheet chunks, update broadcast areas before references, obtain the original column/table shifts and rebuild formula listening before final calculation. Row deletion passes the virtual terminal strip to the reference owner and emits the original reference error hint when a shell exists. Table geometry uses the existing compressed metadata owners. Conditional range inheritance follows the physical insert.

    CALC-1005 records the native hidden-outline tail and undo snapshot case. CALC-1006 records the original reference phase when a supplied mark has no selected sheet. Both are covered by the new document regression. Early fixture checks revealed two mismatches with existing row-height and page-break API argument contracts; the fixtures now use the existing native-owner methods. The production behavior was verified through the public document overloads.

    The interactive row/column command layer, range and metadata history via the UI undo owners, horizontal storage, FitBlock execution and linked-area size changes are follow-on scope. Drawing anchors, LOK comment notifications and chart refresh are outside this represented core operation.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.fit-block.test.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/tool/shared-formula.test.ts src/sc/source/core/data/conditional-copy.test.ts src/sc/browser/presentation/calc-sheet-outline.test.tsx --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
    - Result: pass.
    - Evidence: 87 tests across eight related suites in `output/calc-next/rows-verified-tests.log`.
    - Scope: native row formula scenarios, conditional format inheritance, whole row geometry, partial marked sheets, outline, notes, terminal row deletion and group listening.

    - Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
    - Result: pass.
    - Evidence: `output/calc-next/rows-typecheck-final.log`, `rows-lint-final.log`, `rows-format.log`, `rows-jsdoc.log`, `rows-size.log` and `rows-boundaries.log`.
    - Scope: types, nine changed authored source paths, docs and provenance records, and module boundaries. The first size check flagged both open facades at 1001 counted lines. The follow-up removes blank lines only and both pass on the final source.

    - Command: `./node_modules/.bin/tsx output/calc-next/rows-provenance.ts`.
    - Result: pass.
    - Evidence: eight mapped runtime modules, zero semantic violations and 31 resolved markers.
    - Scope: canonical Calc records and pinned LibreOffice evidence.

    Only related suites ran, following the user instruction for this host.
id_source: "generated"
---
## Summary

Wire Calc document and sheet vertical structural edits

Connect native row strip insertion/deletion at ScDocument and ScTable with admission, broadcasting, shared formula repair, visibility, outline, page breaks and conditional format growth. Verify real worksheet and cross-sheet editing via pinned core scenarios.

## Scope

Connect document and table InsertRow/DeleteRow using existing admission, references, broadcasting and per-column storage. Port native row visibility and height, manual flags and breaks, outline updates, conditional range inheritance, shared group listener repair and final recalculation. Preserve the pinned row command contract for callers, including partial column strips, selected sheets and reference undo. Horizontal edit, FitBlock and browser command routing remain their follow-on owners.

## Plan

Bind the vertical table operation to native metadata and column owners. Orchestrate reference and broadcast phases, selected sheet chunks and group repair at the document boundary. Verify realistic pinned formula and conditional tests and critical geometry and broadcast regressions.

## Verify Steps

1. Run the focused document row shift, column storage, shared and structural reference, conditional and outline suites. Cover original target formulas, retained and deleted subscriptions, terminal deletion, insertion admission and selected sheet geometry.
2. Run application typecheck, scoped lint and formatting, JSDoc, file size, module boundaries, source provenance and diff checks.
3. Compare actual broadcast, update and physical operation ordering to the pinned owners and record verified source edge cases.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T01:20:10.263Z — VERIFY — ok

By: CODER

Note: 87 focused tests passed. Application typecheck, scoped lint, formatting and JSDoc, file limits, module boundaries and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T01:20:09.593Z, excerpt_hash=sha256:83fb989be8bcbf59cb92019ae3bfbdda6c7706ef0fcf5afdfb9d4cce11f272ac

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040109-0YX5RV/blueprint/resolved-snapshot.json
- old_digest: cc6b2a5a60f99acce6fd6aff895568554e6ee4f3e9db293a0ccd80092d3d66f8
- current_digest: cc6b2a5a60f99acce6fd6aff895568554e6ee4f3e9db293a0ccd80092d3d66f8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040109-0YX5RV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040109-0YX5RV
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

Native `ScDocument::InsertRow` and `DeleteRow` now assemble selected sheet chunks, update broadcast areas before references, obtain the original column/table shifts and rebuild formula listening before final calculation. Row deletion passes the virtual terminal strip to the reference owner and emits the original reference error hint when a shell exists. Table geometry uses the existing compressed metadata owners. Conditional range inheritance follows the physical insert.

CALC-1005 records the native hidden-outline tail and undo snapshot case. CALC-1006 records the original reference phase when a supplied mark has no selected sheet. Both are covered by the new document regression. Early fixture checks revealed two mismatches with existing row-height and page-break API argument contracts; the fixtures now use the existing native-owner methods. The production behavior was verified through the public document overloads.

The interactive row/column command layer, range and metadata history via the UI undo owners, horizontal storage, FitBlock execution and linked-area size changes are follow-on scope. Drawing anchors, LOK comment notifications and chart refresh are outside this represented core operation.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.fit-block.test.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/tool/shared-formula.test.ts src/sc/source/core/data/conditional-copy.test.ts src/sc/browser/presentation/calc-sheet-outline.test.tsx --maxWorkers=1 --testTimeout=90000 --reporter=verbose`.
- Result: pass.
- Evidence: 87 tests across eight related suites in `output/calc-next/rows-verified-tests.log`.
- Scope: native row formula scenarios, conditional format inheritance, whole row geometry, partial marked sheets, outline, notes, terminal row deletion and group listening.

- Command: `cd apps/office && npm run typecheck`. Scoped ESLint, Prettier and JSDoc followed the changed source paths. `npm run check:file-size`, `node scripts/check-module-boundaries.mjs` and `git diff --check` ran from the repository root.
- Result: pass.
- Evidence: `output/calc-next/rows-typecheck-final.log`, `rows-lint-final.log`, `rows-format.log`, `rows-jsdoc.log`, `rows-size.log` and `rows-boundaries.log`.
- Scope: types, nine changed authored source paths, docs and provenance records, and module boundaries. The first size check flagged both open facades at 1001 counted lines. The follow-up removes blank lines only and both pass on the final source.

- Command: `./node_modules/.bin/tsx output/calc-next/rows-provenance.ts`.
- Result: pass.
- Evidence: eight mapped runtime modules, zero semantic violations and 31 resolved markers.
- Scope: canonical Calc records and pinned LibreOffice evidence.

Only related suites ran, following the user instruction for this host.

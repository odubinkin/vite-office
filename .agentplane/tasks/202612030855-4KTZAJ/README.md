---
id: "202612030855-4KTZAJ"
title: "Connect Calc formula completion and argument tips"
result_summary: "Connected native formula AutoInput, recent and workbook candidates, named range completion, function signatures and active-argument tips."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T08:56:33.447Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T09:25:42.024Z"
  updated_by: "CODER"
  note: "79 targeted tests passed across 18 files. Chromium passed worksheet and formula-line completion, recent candidate travel, native parentheses, argument placement and accented names. Typecheck, scoped lint, format, JSDoc, module boundaries, file sizes, source provenance and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T09:25:59.434Z"
  updated_by: "EVALUATOR"
  note: "Native formula completion and active-argument tips verified in both browser edit surfaces."
  evaluated_sha: "e472fce7323770a96b5529f8610fc062ce36f816"
  blueprint_digest: "0d179e6cecc1ebd4c1487bf47b2c82cc8d32e73f47e8f458e9b62d07d6bceaf1"
  evidence_refs:
    - ".agentplane/tasks/202612030855-4KTZAJ/README.md"
    - ".agentplane/tasks/202612030855-4KTZAJ/quality/20261203-092559434-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030855-4KTZAJ/quality/20261203-092559434-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030855-4KTZAJ/quality/20261203-092559434-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030855-4KTZAJ/blueprint/resolved-snapshot.json"
    - "output/calc-next/4KTZAJ-verified-final.log"
    - "output/calc-next/4KTZAJ-shared.log"
    - "output/calc-next/4KTZAJ-chromium.log"
  findings:
    - "The supported English names use pinned descriptors, original priority and workbook candidate scope. Native grammar output, ODS grammar round trips, scalar AutoInput, manual F9 preview and reference editing passed targeted regression checks."
commit:
  hash: "e472fce7323770a96b5529f8610fc062ce36f816"
  message: "✨ 4KTZAJ calc: connect formula completion and argument tips"
comments:
  -
    author: "CODER"
    body: "Start: wire native formula suggestions, candidate navigation and signature tips to Calc input."
  -
    author: "CODER"
    body: "Verified: formula completion and argument quick help are connected in both Calc editors. 79 focused tests, Chromium and repository checks passed."
events:
  -
    type: "status"
    at: "2026-12-03T08:56:33.839Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: wire native formula suggestions, candidate navigation and signature tips to Calc input."
  -
    type: "verify"
    at: "2026-12-03T09:25:42.024Z"
    author: "CODER"
    state: "ok"
    note: "79 targeted tests passed across 18 files. Chromium passed worksheet and formula-line completion, recent candidate travel, native parentheses, argument placement and accented names. Typecheck, scoped lint, format, JSDoc, module boundaries, file sizes, source provenance and diff checks passed."
  -
    type: "status"
    at: "2026-12-03T09:27:14.606Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: formula completion and argument quick help are connected in both Calc editors. 79 focused tests, Chromium and repository checks passed."
doc_version: 3
doc_updated_at: "2026-12-03T09:27:14.607Z"
doc_updated_by: "CODER"
description: "Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler."
sections:
  Summary: |-
    Connect Calc formula completion and argument tips

    Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.
  Scope: |-
    - In scope: Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.
    - Out of scope: unrelated refactors not required for "Connect Calc formula completion and argument tips".
  Plan: "Port Calc function and name completion for the represented formula grammar, sourcing English function descriptions and argument signatures from the pinned resources. Include workbook range, database and label names, original recent function priority, quote and cursor admission, function/name acceptance and parentheses, Control+Tab, and argument tips in both edit surfaces. Preserve formula-reference and manual-preview owners, document source anomalies and verify with focused tests and Chromium."
  Verify Steps: |-
    1. Run focused Calc formula completion, AutoInput, input mode, reference pointing and named range tests.
    2. Exercise actual completion and argument selection in the mounted worksheet and input line, including Chromium keyboard entry.
    3. Run office typechecking, scoped lint, format, JSDoc, source boundaries, size, provenance and git diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T09:25:42.024Z — VERIFY — ok

    By: CODER

    Note: 79 targeted tests passed across 18 files. Chromium passed worksheet and formula-line completion, recent candidate travel, native parentheses, argument placement and accented names. Typecheck, scoped lint, format, JSDoc, module boundaries, file sizes, source provenance and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T09:25:41.417Z, excerpt_hash=sha256:28109118f1905799d802407b260fc38982fde0ac37460afad80a5b86a36464bd

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030855-4KTZAJ/blueprint/resolved-snapshot.json
    - old_digest: 0d179e6cecc1ebd4c1487bf47b2c82cc8d32e73f47e8f458e9b62d07d6bceaf1
    - current_digest: 0d179e6cecc1ebd4c1487bf47b2c82cc8d32e73f47e8f458e9b62d07d6bceaf1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030855-4KTZAJ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030855-4KTZAJ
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
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts` with the 15 targeted files for formula and column AutoInput, input mode, named ranges, recalculation, reference pointing, compiler and ODS grammar. Result pass. Evidence 68 tests passed in 15 files. Includes the original accented range completion regression tdf142031.
    - Command `vitest run --config vitest.shared.config.ts src/formula/source/core/api/compiler-arithmetic.test.ts src/formula/source/core/api/compiler-output.test.ts src/formula/inc/grammar.test.ts --testTimeout=90000 --maxWorkers=1`. Result pass. Evidence 11 shared compiler tests passed in three files.
    - Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` with Chromium keyboard automation. Result pass. Evidence Ctrl+Tab and Ctrl+Shift+Tab cycled candidates, Enter produced SUM(), the closing key advanced the caret and the worksheet calculated 5. The formula line marked the current IF argument and completed crédit. Geometry checks confirmed argument tips below the cell edit and above the formula line.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` and scoped ESLint, Prettier and JSDoc checks. Result pass. Evidence 21 authored files checked. Module boundaries and authored file sizes passed. Provenance resolved 49 capability markers across the 20 runtime records. Git diff whitespace check passed.
    - The current English descriptor catalog follows represented compiler opcodes and includes the existing EDATE add-in. CALC-994 records the source omission of sheet-local names from completion.
id_source: "generated"
---
## Summary

Connect Calc formula completion and argument tips

Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.

## Scope

- In scope: Connect supported Calc opcode and workbook names to the original function completion and signature tips in the shared browser input handler.
- Out of scope: unrelated refactors not required for "Connect Calc formula completion and argument tips".

## Plan

Port Calc function and name completion for the represented formula grammar, sourcing English function descriptions and argument signatures from the pinned resources. Include workbook range, database and label names, original recent function priority, quote and cursor admission, function/name acceptance and parentheses, Control+Tab, and argument tips in both edit surfaces. Preserve formula-reference and manual-preview owners, document source anomalies and verify with focused tests and Chromium.

## Verify Steps

1. Run focused Calc formula completion, AutoInput, input mode, reference pointing and named range tests.
2. Exercise actual completion and argument selection in the mounted worksheet and input line, including Chromium keyboard entry.
3. Run office typechecking, scoped lint, format, JSDoc, source boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T09:25:42.024Z — VERIFY — ok

By: CODER

Note: 79 targeted tests passed across 18 files. Chromium passed worksheet and formula-line completion, recent candidate travel, native parentheses, argument placement and accented names. Typecheck, scoped lint, format, JSDoc, module boundaries, file sizes, source provenance and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T09:25:41.417Z, excerpt_hash=sha256:28109118f1905799d802407b260fc38982fde0ac37460afad80a5b86a36464bd

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030855-4KTZAJ/blueprint/resolved-snapshot.json
- old_digest: 0d179e6cecc1ebd4c1487bf47b2c82cc8d32e73f47e8f458e9b62d07d6bceaf1
- current_digest: 0d179e6cecc1ebd4c1487bf47b2c82cc8d32e73f47e8f458e9b62d07d6bceaf1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030855-4KTZAJ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030855-4KTZAJ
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

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts` with the 15 targeted files for formula and column AutoInput, input mode, named ranges, recalculation, reference pointing, compiler and ODS grammar. Result pass. Evidence 68 tests passed in 15 files. Includes the original accented range completion regression tdf142031.
- Command `vitest run --config vitest.shared.config.ts src/formula/source/core/api/compiler-arithmetic.test.ts src/formula/source/core/api/compiler-output.test.ts src/formula/inc/grammar.test.ts --testTimeout=90000 --maxWorkers=1`. Result pass. Evidence 11 shared compiler tests passed in three files.
- Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` with Chromium keyboard automation. Result pass. Evidence Ctrl+Tab and Ctrl+Shift+Tab cycled candidates, Enter produced SUM(), the closing key advanced the caret and the worksheet calculated 5. The formula line marked the current IF argument and completed crédit. Geometry checks confirmed argument tips below the cell edit and above the formula line.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` and scoped ESLint, Prettier and JSDoc checks. Result pass. Evidence 21 authored files checked. Module boundaries and authored file sizes passed. Provenance resolved 49 capability markers across the 20 runtime records. Git diff whitespace check passed.
- The current English descriptor catalog follows represented compiler opcodes and includes the existing EDATE add-in. CALC-994 records the source omission of sheet-local names from completion.

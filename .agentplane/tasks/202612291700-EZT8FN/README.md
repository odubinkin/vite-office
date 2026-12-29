---
id: "202612291700-EZT8FN"
title: "Align vertical Writer table travel with rendered cells"
result_summary: "Keep the source travel axis when entering vertical Writer tables"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T17:00:44.000Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:08:15.127Z"
  updated_by: "CODER"
  note: "Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:08:15.687Z"
  updated_by: "EVALUATOR"
  note: "Keep the source travel axis when entering vertical Writer tables"
  evaluated_sha: "cfe1a1fc28f9981a629f32052ed8a1c9d0110fb2"
  blueprint_digest: "b7fffd30f303dd498b374c03cb6df41a3a4e305f3a381893e8331f21b693ba9f"
  evidence_refs:
    - ".agentplane/tasks/202612291700-EZT8FN/README.md"
    - ".agentplane/tasks/202612291700-EZT8FN/quality/20261229-170815687-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291700-EZT8FN/quality/20261229-170815687-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291700-EZT8FN/quality/20261229-170815687-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291700-EZT8FN/blueprint/resolved-snapshot.json"
    - "cfe1a1fc28f9981a629f32052ed8a1c9d0110fb2"
  findings:
    - "Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "cfe1a1fc28f9981a629f32052ed8a1c9d0110fb2"
  message: "🐛 EZT8FN code: Keep the source travel axis when entering vertical Writer tables"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer vertical travel across table cells."
  -
    author: "CODER"
    body: "Verified: Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:00:44.360Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer vertical travel across table cells."
  -
    type: "verify"
    at: "2026-12-29T17:08:15.127Z"
    author: "CODER"
    state: "ok"
    note: "Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:09:16.052Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:09:16.053Z"
doc_updated_by: "CODER"
description: "Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests."
sections:
  Summary: |-
    Align vertical Writer table travel with rendered cells

    Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.
  Scope: |-
    - In scope: Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.
    - Out of scope: unrelated refactors not required for "Align vertical Writer table travel with rendered cells".
  Plan: "Compare vertical Writer travel to pinned layout and cursor sources, reproduce and fix discrepancies across uneven cells, test and close."
  Verify Steps: |-
    1. Compare vertical table navigation with pinned Writer source.
    2. Run targeted Writer unit and browser tests including vertical table travel.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:08:15.127Z — VERIFY — ok

    By: CODER

    Note: Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:08:14.446Z, excerpt_hash=sha256:6e079f8150e0c4c5a7caf80c1ddb9a94d0f00b08d4b59559f8f0a33cca12f187

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291700-EZT8FN/blueprint/resolved-snapshot.json
    - old_digest: b7fffd30f303dd498b374c03cb6df41a3a4e305f3a381893e8331f21b693ba9f
    - current_digest: b7fffd30f303dd498b374c03cb6df41a3a4e305f3a381893e8331f21b693ba9f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291700-EZT8FN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291700-EZT8FN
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test writer-table-geometry.test native-table-traversal native-independent-columns writer-line-measurement --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EZT8FN.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=60000 -g "body arrows enter|merged midpoint|vertical travel|merged column|nested merged|covered fragments|vertical merge|Shift down|inline offset|physical arrows|adjacent tables"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
    Result: pass
    Evidence: Compared pinned sw/source/core/layout/trvlfrm.cxx lcl_UpDown and sw/source/core/crsr/swcrsr.cxx SwCursor::UpDown. Chrome initially entered R0C0 instead of R2C0 from the left edge above a vertical RL table. Verified entry from both sides, left and right flow, merged midpoint ties, nested rows, repeated travel and selection. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Writer adjacent frame navigation and browser table travel coverage.
id_source: "generated"
---
## Summary

Align vertical Writer table travel with rendered cells

Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.

## Scope

- In scope: Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.
- Out of scope: unrelated refactors not required for "Align vertical Writer table travel with rendered cells".

## Plan

Compare vertical Writer travel to pinned layout and cursor sources, reproduce and fix discrepancies across uneven cells, test and close.

## Verify Steps

1. Compare vertical table navigation with pinned Writer source.
2. Run targeted Writer unit and browser tests including vertical table travel.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:08:15.127Z — VERIFY — ok

By: CODER

Note: Passed 52 targeted Writer tests, 38 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:08:14.446Z, excerpt_hash=sha256:6e079f8150e0c4c5a7caf80c1ddb9a94d0f00b08d4b59559f8f0a33cca12f187

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291700-EZT8FN/blueprint/resolved-snapshot.json
- old_digest: b7fffd30f303dd498b374c03cb6df41a3a4e305f3a381893e8331f21b693ba9f
- current_digest: b7fffd30f303dd498b374c03cb6df41a3a4e305f3a381893e8331f21b693ba9f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291700-EZT8FN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291700-EZT8FN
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test writer-table-geometry.test native-table-traversal native-independent-columns writer-line-measurement --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.EZT8FN.config.ts --workers=1 --project=writer writer-table-travel.spec.ts --timeout=60000 -g "body arrows enter|merged midpoint|vertical travel|merged column|nested merged|covered fragments|vertical merge|Shift down|inline offset|physical arrows|adjacent tables"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/writer-geometry.ts
Result: pass
Evidence: Compared pinned sw/source/core/layout/trvlfrm.cxx lcl_UpDown and sw/source/core/crsr/swcrsr.cxx SwCursor::UpDown. Chrome initially entered R0C0 instead of R2C0 from the left edge above a vertical RL table. Verified entry from both sides, left and right flow, merged midpoint ties, nested rows, repeated travel and selection. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Writer adjacent frame navigation and browser table travel coverage.

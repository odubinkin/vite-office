---
id: "202612292231-M3HX0P"
title: "Guard opaque Calc and Writer dialog surfaces"
result_summary: "Check opaque vertical dialog panels across Calc and Writer"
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
  updated_at: "2026-12-29T22:31:41.635Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:33:30.961Z"
  updated_by: "CODER"
  note: "Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:33:31.481Z"
  updated_by: "EVALUATOR"
  note: "Check opaque vertical dialog panels across Calc and Writer"
  evaluated_sha: "e2e18cf1580072452ec6d6ba6643e70ccc621120"
  blueprint_digest: "b722480ad1a13fdbe778f9428fb080cf008a9d9ec8c5f374a96a1dfa84bb98a1"
  evidence_refs:
    - ".agentplane/tasks/202612292231-M3HX0P/README.md"
    - ".agentplane/tasks/202612292231-M3HX0P/quality/20261229-223331481-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292231-M3HX0P/quality/20261229-223331481-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292231-M3HX0P/quality/20261229-223331481-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292231-M3HX0P/blueprint/resolved-snapshot.json"
    - "e2e18cf1580072452ec6d6ba6643e70ccc621120"
  findings:
    - "Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "e2e18cf1580072452ec6d6ba6643e70ccc621120"
  message: "🐛 M3HX0P code: Check opaque vertical dialog panels across Calc and Writer"
comments:
  -
    author: "CODER"
    body: "Start: Audit shared dialog styling and guard against transparent and misaligned panels."
  -
    author: "CODER"
    body: "Verified: Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:31:42.068Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit shared dialog styling and guard against transparent and misaligned panels."
  -
    type: "verify"
    at: "2026-12-29T22:33:30.961Z"
    author: "CODER"
    state: "ok"
    note: "Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:34:38.365Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:34:38.366Z"
doc_updated_by: "CODER"
description: "Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions."
sections:
  Summary: |-
    Guard opaque Calc and Writer dialog surfaces

    Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.
  Scope: |-
    - In scope: Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.
    - Out of scope: unrelated refactors not required for "Guard opaque Calc and Writer dialog surfaces".
  Plan: "Check existing modal markup and shared panel styles. Assert actual opaque, vertical panels in Calc and Writer layout scenarios, including compact dialogs, and repair verified styling gaps only."
  Verify Steps: "Run focused Chrome Calc deletion and range dialog tests and Writer layout and field confirmation scenarios. Run scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:33:30.961Z — VERIFY — ok

    By: CODER

    Note: Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:33:28.943Z, excerpt_hash=sha256:ba54ab671f945bc97fc896245f689b72fda15b8e5cc39b9f5affafe1f72ea6d2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292231-M3HX0P/blueprint/resolved-snapshot.json
    - old_digest: b722480ad1a13fdbe778f9428fb080cf008a9d9ec8c5f374a96a1dfa84bb98a1
    - current_digest: b722480ad1a13fdbe778f9428fb080cf008a9d9ec8c5f374a96a1dfa84bb98a1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292231-M3HX0P

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292231-M3HX0P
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M3HX0P.config.ts --workers=1 --timeout=45000 dialog-surfaces.spec.ts writer-dialog-layout.spec.ts -g "Calc delete dialogs stay|Calc delete option|Writer Field Names confirmation|Writer dialog layout|Calc range picker keeps|Calc keeps .*actions reachable"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/dialog-panel.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/dialog-panel.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/dialog-panel.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass
    Evidence: Reviewed dialog and modal JSX in office sources and inspected Chrome screenshots output/playwright/M3HX0P/delete-contents.png and delete-sheet.png. Existing fixes 15fe4a83f and 8c931d2c0 cover both reported cases. Modal wrappers contain opaque panels, standalone popups use white backgrounds and the Consolidate warning is an inline action row. Added shared direct checks independent of the reference surface.
    Scope: Existing layout tests only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Guard opaque Calc and Writer dialog surfaces

Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.

## Scope

- In scope: Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.
- Out of scope: unrelated refactors not required for "Guard opaque Calc and Writer dialog surfaces".

## Plan

Check existing modal markup and shared panel styles. Assert actual opaque, vertical panels in Calc and Writer layout scenarios, including compact dialogs, and repair verified styling gaps only.

## Verify Steps

Run focused Chrome Calc deletion and range dialog tests and Writer layout and field confirmation scenarios. Run scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:33:30.961Z — VERIFY — ok

By: CODER

Note: Passed 14 targeted Chrome layout scenarios, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:33:28.943Z, excerpt_hash=sha256:ba54ab671f945bc97fc896245f689b72fda15b8e5cc39b9f5affafe1f72ea6d2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292231-M3HX0P/blueprint/resolved-snapshot.json
- old_digest: b722480ad1a13fdbe778f9428fb080cf008a9d9ec8c5f374a96a1dfa84bb98a1
- current_digest: b722480ad1a13fdbe778f9428fb080cf008a9d9ec8c5f374a96a1dfa84bb98a1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292231-M3HX0P

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292231-M3HX0P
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.M3HX0P.config.ts --workers=1 --timeout=45000 dialog-surfaces.spec.ts writer-dialog-layout.spec.ts -g "Calc delete dialogs stay|Calc delete option|Writer Field Names confirmation|Writer dialog layout|Calc range picker keeps|Calc keeps .*actions reachable"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/dialog-panel.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/dialog-panel.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/dialog-panel.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass
Evidence: Reviewed dialog and modal JSX in office sources and inspected Chrome screenshots output/playwright/M3HX0P/delete-contents.png and delete-sheet.png. Existing fixes 15fe4a83f and 8c931d2c0 cover both reported cases. Modal wrappers contain opaque panels, standalone popups use white backgrounds and the Consolidate warning is an inline action row. Added shared direct checks independent of the reference surface.
Scope: Existing layout tests only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

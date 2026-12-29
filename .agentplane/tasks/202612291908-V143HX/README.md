---
id: "202612291908-V143HX"
title: "Review Writer table arrow navigation at cell boundaries"
result_summary: "Route Writer arrow shortcuts by text direction before table resizing"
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
  updated_at: "2026-12-29T19:10:22.692Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T19:14:24.712Z"
  updated_by: "CODER"
  note: "Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T19:14:25.222Z"
  updated_by: "EVALUATOR"
  note: "Route Writer arrow shortcuts by text direction before table resizing"
  evaluated_sha: "b06789ff876eda701f0bd1e270d10ff40745f2f9"
  blueprint_digest: "91b14c317f23b720fbe98febe41167db32c60dbc3d6007455139b8a96f22b02e"
  evidence_refs:
    - ".agentplane/tasks/202612291908-V143HX/README.md"
    - ".agentplane/tasks/202612291908-V143HX/quality/20261229-191425222-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291908-V143HX/quality/20261229-191425222-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291908-V143HX/quality/20261229-191425222-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291908-V143HX/blueprint/resolved-snapshot.json"
    - "b06789ff876eda701f0bd1e270d10ff40745f2f9"
  findings:
    - "Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "b06789ff876eda701f0bd1e270d10ff40745f2f9"
  message: "🐛 V143HX code: Route Writer arrow shortcuts by text direction before table resizing"
comments:
  -
    author: "CODER"
    body: "Start: Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection."
  -
    author: "CODER"
    body: "Verified: Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T19:10:23.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection."
  -
    type: "verify"
    at: "2026-12-29T19:14:24.712Z"
    author: "CODER"
    state: "ok"
    note: "Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T19:15:17.368Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T19:15:17.369Z"
doc_updated_by: "CODER"
description: "Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks."
sections:
  Summary: |-
    Review Writer table arrow navigation at cell boundaries

    Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.
  Scope: |-
    - In scope: Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.
    - Out of scope: unrelated refactors not required for "Review Writer table arrow navigation at cell boundaries".
  Plan: "Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection."
  Verify Steps: "Compare SwEditWin::KeyInput with Writer Accelerators.xcu. Run targeted Writer geometry and keyboard resizing tests, Chrome table navigation and rotated cell scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T19:14:24.712Z — VERIFY — ok

    By: CODER

    Note: Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:14:24.078Z, excerpt_hash=sha256:81a6adeaa2d1b441bc0bc733973e632a193b10459ec3b27dbd853d224a581106

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291908-V143HX/blueprint/resolved-snapshot.json
    - old_digest: 91b14c317f23b720fbe98febe41167db32c60dbc3d6007455139b8a96f22b02e
    - current_digest: 91b14c317f23b720fbe98febe41167db32c60dbc3d6007455139b8a96f22b02e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291908-V143HX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291908-V143HX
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.V143HX.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "rotated shortcuts"
    Result: fail before implementation, both directions stayed on Alpha beta instead of Gamma delta. Final rerun passed both with column width and caret checks after replacing the td-only test locator with the Writer box attribute.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-table-pointer.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.V143HX.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "rotated shortcuts|Screen travel restores a |keyboard resizing|modified arrows|RTL table text|Shift arrows preserve"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
    Result: pass
    Evidence: Compared pinned sw/source/uibase/docvw/edtwin.cxx KeyInput rotation and KEYINPUT_CHECKTABLE accelerator priority with Office/Accelerators.xcu. Both vertical writing modes now route Option to paragraph travel or sizing and Command to word or section travel. Verified horizontal resizing, Shift, RTL and page travel.
    Scope: Writer existing arrow shortcuts. Rotated tests set navigator.platform to MacIntel in Chrome. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Review Writer table arrow navigation at cell boundaries

Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.

## Scope

- In scope: Audit the existing Writer table key paths against pinned Writer and correct confirmed navigation mismatches with targeted browser regression checks.
- Out of scope: unrelated refactors not required for "Review Writer table arrow navigation at cell boundaries".

## Plan

Resolve the logical arrow before routing existing Option paragraph versus table resizing and Command document versus word movement. Validate both vertical orientations and preserve horizontal navigation and selection.

## Verify Steps

Compare SwEditWin::KeyInput with Writer Accelerators.xcu. Run targeted Writer geometry and keyboard resizing tests, Chrome table navigation and rotated cell scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T19:14:24.712Z — VERIFY — ok

By: CODER

Note: Passed 28 targeted tests, 10 Chrome scenarios including both strengthened rotated cases, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T19:14:24.078Z, excerpt_hash=sha256:81a6adeaa2d1b441bc0bc733973e632a193b10459ec3b27dbd853d224a581106

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291908-V143HX/blueprint/resolved-snapshot.json
- old_digest: 91b14c317f23b720fbe98febe41167db32c60dbc3d6007455139b8a96f22b02e
- current_digest: 91b14c317f23b720fbe98febe41167db32c60dbc3d6007455139b8a96f22b02e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291908-V143HX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291908-V143HX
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.V143HX.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "rotated shortcuts"
Result: fail before implementation, both directions stayed on Alpha beta instead of Gamma delta. Final rerun passed both with column width and caret checks after replacing the td-only test locator with the Writer box attribute.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- writer-geometry.test.ts native-table-pointer.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.V143HX.config.ts --workers=1 writer-table-navigation.spec.ts writer-table-travel.spec.ts --timeout=35000 -g "rotated shortcuts|Screen travel restores a |keyboard resizing|modified arrows|RTL table text|Shift arrows preserve"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/browser/editor/browser-writer-edit-window.ts
Result: pass
Evidence: Compared pinned sw/source/uibase/docvw/edtwin.cxx KeyInput rotation and KEYINPUT_CHECKTABLE accelerator priority with Office/Accelerators.xcu. Both vertical writing modes now route Option to paragraph travel or sizing and Command to word or section travel. Verified horizontal resizing, Shift, RTL and page travel.
Scope: Writer existing arrow shortcuts. Rotated tests set navigator.platform to MacIntel in Chrome. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.

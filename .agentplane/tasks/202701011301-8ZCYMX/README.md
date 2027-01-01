---
id: "202701011301-8ZCYMX"
title: "Audit connected Writer and Calc toolbar icon rendering"
result_summary: "verify Writer and Calc toolbar overflow images against clipped commands"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T13:01:45.070Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:07:37.409Z"
  updated_by: "CODER"
  note: "Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:07:37.978Z"
  updated_by: "EVALUATOR"
  note: "verify Writer and Calc toolbar overflow images against clipped commands"
  evaluated_sha: "7213302fd27a8ae0aaad52162a980a3d6c29980b"
  blueprint_digest: "3e20a8e4619b1effd2d91c14261ecf98fd8d9661e56b8a46e38157386796fab6"
  evidence_refs:
    - ".agentplane/tasks/202701011301-8ZCYMX/README.md"
    - ".agentplane/tasks/202701011301-8ZCYMX/quality/20270101-130737978-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011301-8ZCYMX/quality/20270101-130737978-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011301-8ZCYMX/quality/20270101-130737978-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011301-8ZCYMX/blueprint/resolved-snapshot.json"
    - "7213302fd27a8ae0aaad52162a980a3d6c29980b"
  findings:
    - "Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls."
commit:
  hash: "7213302fd27a8ae0aaad52162a980a3d6c29980b"
  message: "🧪 8ZCYMX code: verify Writer and Calc toolbar overflow images against clipped commands"
comments:
  -
    author: "CODER"
    body: "Start: Inspect connected toolbar buttons at wide and narrow sizes and in contextual states. Fix verified image or rendering discrepancies and cover regressions."
  -
    author: "CODER"
    body: "Verified: Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls."
events:
  -
    type: "status"
    at: "2027-01-01T13:01:45.443Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect connected toolbar buttons at wide and narrow sizes and in contextual states. Fix verified image or rendering discrepancies and cover regressions."
  -
    type: "verify"
    at: "2027-01-01T13:07:37.409Z"
    author: "CODER"
    state: "ok"
    note: "Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls."
  -
    type: "status"
    at: "2027-01-01T13:08:47.602Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls."
doc_version: 3
doc_updated_at: "2027-01-01T13:08:47.604Z"
doc_updated_by: "CODER"
description: "Inspect mounted editor toolbars for missing images and unexpected text against pinned toolbar resources. Repair verified mismatches and exercise targeted browser checks."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar icon rendering

    Inspect mounted editor toolbars for missing images and unexpected text against pinned toolbar resources. Repair verified mismatches and exercise targeted browser checks.
  Scope: "Rendered command buttons in existing Writer and Calc toolbars and their overflow surfaces. No new commands or changes to file workflows or dialogs."
  Plan: "Inspect connected toolbar buttons at wide and narrow sizes and in contextual states. Fix verified image or rendering discrepancies and cover regressions."
  Verify Steps: "Compare mounted icons and labels against pinned resources, run targeted Chrome cases for both editors, check changed files with TypeScript, ESLint, Prettier, git diff and Office build."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:07:37.409Z — VERIFY — ok

    By: CODER

    Note: Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:07:36.694Z, excerpt_hash=sha256:9be3a0269c532c8cad3e5127f4acda09faeb23f8929861bea984c801d984a319

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011301-8ZCYMX/blueprint/resolved-snapshot.json
    - old_digest: 3e20a8e4619b1effd2d91c14261ecf98fd8d9661e56b8a46e38157386796fab6
    - current_digest: 3e20a8e4619b1effd2d91c14261ecf98fd8d9661e56b8a46e38157386796fab6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011301-8ZCYMX

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011301-8ZCYMX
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
    Scope: Pinned ToolBox::UpdateCustomMenu in vcl/source/window/toolbox2.cxx, Colibre and mounted standard, formatting, table and numbering tools. Source comparison only, no native desktop run. Test changes only.
    Command: python3 - <<'PY'
    from pathlib import Path
    d=Path("apps/office/src/icon-themes/colibre_svg")
    u=Path("vendor/libreoffice-reference/icon-themes/colibre_svg")
    a=list(d.glob("cmd/*.svg"))
    b=[x.name for x in a if not (u/"cmd"/x.name).exists() or x.read_bytes()!=(u/"cmd"/x.name).read_bytes()]
    print(len(a),len(b),b[:20])
    PY
    Command: python3 - <<'PY'
    import re,pathlib
    d=pathlib.Path('vendor/libreoffice-reference/icon-themes')
    links=dict(re.findall('^cmd/sc_(\\w+).png\\s+cmd/sc_(\\w+).png',(d/'colibre/links.txt').read_text(),re.M))
    n=0
    for f in pathlib.Path('apps/office/src').rglob('*.ts*'):
     s=f.read_text()
     if 'glyph(' not in s:continue
     icons=dict(re.findall('import (\\w+) from "[^"]*/cmd/sc_(\\w+).svg"',s))
     for cmd,i in re.findall('"\\.uno:(\\w+)": glyph\\((\\w+)\\)',s):
      if i not in icons:continue
      n+=1
      v=cmd.lower()
      if (d/f'colibre_svg/cmd/sc_{v}.svg').exists():pass
      else:v=links.get(v,v)
      if icons[i]!=v:print(f.name,cmd,icons[i],v,(d/f'colibre_svg/cmd/sc_{v}.svg').exists())
    print(n)
    PY
    Result: pass. Evidence: all 143 local command SVGs identical and 112 direct glyph bindings matching including Colibre aliases.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8ZCYMX.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8ZCYMX.config.ts --project shared --workers=1 probe-8ZCYMX.spec.ts
    Result: pass. Evidence: temporary browser probe checked rendered text, clipping, menu images and hit testing across both editors at widths from 270 to 1800 including scrolling. Removed probe after adding reusable assertions.
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/command-images.ts apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/shared/command-images.ts apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/command-images.ts apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.8ZCYMX.config.ts --project shared --project writer --workers=1 --timeout=40000 toolbar-navigation.spec.ts writer-table-navigation.spec.ts writer-numbering-toolbar.spec.ts -g "retains combo command images|retains the selected paint color|table overflow mirrors|Writer numbering object toolbar|table arrows retain column"
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Result: pass. Evidence: 8 focused Chrome cases, including Writer table overflow at both scroll ends, numbering at two widths and both editors with combos and color. Scoped diagnostics, lint and formatting passed. Vite built with chunk size warning. Removed temporary config.
id_source: "generated"
---
## Summary

Audit connected Writer and Calc toolbar icon rendering

Inspect mounted editor toolbars for missing images and unexpected text against pinned toolbar resources. Repair verified mismatches and exercise targeted browser checks.

## Scope

Rendered command buttons in existing Writer and Calc toolbars and their overflow surfaces. No new commands or changes to file workflows or dialogs.

## Plan

Inspect connected toolbar buttons at wide and narrow sizes and in contextual states. Fix verified image or rendering discrepancies and cover regressions.

## Verify Steps

Compare mounted icons and labels against pinned resources, run targeted Chrome cases for both editors, check changed files with TypeScript, ESLint, Prettier, git diff and Office build.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:07:37.409Z — VERIFY — ok

By: CODER

Note: Passed 8 targeted Chrome scenarios, scoped TypeScript, ESLint, Prettier, git diff and Vite build. No runtime discrepancy found in the audited controls.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:07:36.694Z, excerpt_hash=sha256:9be3a0269c532c8cad3e5127f4acda09faeb23f8929861bea984c801d984a319

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011301-8ZCYMX/blueprint/resolved-snapshot.json
- old_digest: 3e20a8e4619b1effd2d91c14261ecf98fd8d9661e56b8a46e38157386796fab6
- current_digest: 3e20a8e4619b1effd2d91c14261ecf98fd8d9661e56b8a46e38157386796fab6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011301-8ZCYMX

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011301-8ZCYMX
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

Scope: Pinned ToolBox::UpdateCustomMenu in vcl/source/window/toolbox2.cxx, Colibre and mounted standard, formatting, table and numbering tools. Source comparison only, no native desktop run. Test changes only.
Command: python3 - <<'PY'
from pathlib import Path
d=Path("apps/office/src/icon-themes/colibre_svg")
u=Path("vendor/libreoffice-reference/icon-themes/colibre_svg")
a=list(d.glob("cmd/*.svg"))
b=[x.name for x in a if not (u/"cmd"/x.name).exists() or x.read_bytes()!=(u/"cmd"/x.name).read_bytes()]
print(len(a),len(b),b[:20])
PY
Command: python3 - <<'PY'
import re,pathlib
d=pathlib.Path('vendor/libreoffice-reference/icon-themes')
links=dict(re.findall('^cmd/sc_(\\w+).png\\s+cmd/sc_(\\w+).png',(d/'colibre/links.txt').read_text(),re.M))
n=0
for f in pathlib.Path('apps/office/src').rglob('*.ts*'):
 s=f.read_text()
 if 'glyph(' not in s:continue
 icons=dict(re.findall('import (\\w+) from "[^"]*/cmd/sc_(\\w+).svg"',s))
 for cmd,i in re.findall('"\\.uno:(\\w+)": glyph\\((\\w+)\\)',s):
  if i not in icons:continue
  n+=1
  v=cmd.lower()
  if (d/f'colibre_svg/cmd/sc_{v}.svg').exists():pass
  else:v=links.get(v,v)
  if icons[i]!=v:print(f.name,cmd,icons[i],v,(d/f'colibre_svg/cmd/sc_{v}.svg').exists())
print(n)
PY
Result: pass. Evidence: all 143 local command SVGs identical and 112 direct glyph bindings matching including Colibre aliases.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.8ZCYMX.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.8ZCYMX.config.ts --project shared --workers=1 probe-8ZCYMX.spec.ts
Result: pass. Evidence: temporary browser probe checked rendered text, clipping, menu images and hit testing across both editors at widths from 270 to 1800 including scrolling. Removed probe after adding reusable assertions.
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/command-images.ts apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/shared/command-images.ts apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/command-images.ts apps/office/e2e/shared/toolbar-navigation.spec.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.8ZCYMX.config.ts --project shared --project writer --workers=1 --timeout=40000 toolbar-navigation.spec.ts writer-table-navigation.spec.ts writer-numbering-toolbar.spec.ts -g "retains combo command images|retains the selected paint color|table overflow mirrors|Writer numbering object toolbar|table arrows retain column"
Command: cd apps/office && ../../node_modules/.bin/vite build
Result: pass. Evidence: 8 focused Chrome cases, including Writer table overflow at both scroll ends, numbering at two widths and both editors with combos and color. Scoped diagnostics, lint and formatting passed. Vite built with chunk size warning. Removed temporary config.

# EVALUATOR opinion: pass

Calc scrolls the active edit surface to its moving selection endpoint.

## Findings
- Chrome reproduced hidden carets in both upper panes. Both pass along with adjacent line and input cases.

## Evidence
- .agentplane/tasks/202612220617-0TQJP1/README.md
- apps/office/e2e/calc/live-pane-edit.ts
- apps/office/src/sc/browser/presentation/cell-input-selection.ts

## Missing Tests
- none recorded

## Hidden Assumptions
- none recorded

## Residual Risks
- Soft-wrapped visual line navigation is a separate concern from scrolling a model selection.

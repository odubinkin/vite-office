/** @fileoverview Modeless SVX contour toolbar, workspace, and native confirmation flows. */
import { useLayoutEffect, useEffect, useRef, useState, type ReactNode } from "react";
import { glyph } from "../../framework/browser/presentation/colibre-icon";
import ApplyImage from "../../icon-themes/colibre_svg/cmd/sc_ok.svg";
import WorkspaceImage from "../../icon-themes/colibre_svg/svx/res/cd02.svg";
import SelectImage from "../../icon-themes/colibre_svg/cmd/sc_selectobject.svg";
import RectangleImage from "../../icon-themes/colibre_svg/cmd/sc_rect.svg";
import EllipseImage from "../../icon-themes/colibre_svg/cmd/sc_ellipse.svg";
import PolygonImage from "../../icon-themes/colibre_svg/cmd/sc_polygon.svg";
import EditPointsImage from "../../icon-themes/colibre_svg/cmd/sc_toggleobjectbeziermode.svg";
import MovePointsImage from "../../icon-themes/colibre_svg/cmd/sc_beziermove.svg";
import InsertPointsImage from "../../icon-themes/colibre_svg/cmd/sc_bezierinsert.svg";
import DeletePointsImage from "../../icon-themes/colibre_svg/cmd/sc_bezierdelete.svg";
import AutoContourImage from "../../icon-themes/colibre_svg/cmd/sc_autopilotmenu.svg";
import UndoImage from "../../icon-themes/colibre_svg/cmd/sc_undo.svg";
import RedoImage from "../../icon-themes/colibre_svg/cmd/sc_redo.svg";
import PipetteImage from "../../icon-themes/colibre_svg/cmd/sc_bmpmask.svg";
import {
  maskBitmapColor,
  readBitmapColorPicker,
  readBitmapContour,
} from "../../vcl/browser/bitmap-contour-device";
import type { BitmapContourPoint, BitmapContourRect } from "../../vcl/source/bitmap/bitmap-contour";
import type { Graphic } from "../../vcl/source/gdi/graph";
import type {
  SvxContourDlgChildWindow,
  SvxContourDraft,
  SvxContourPolygon,
} from "../source/dialog/contdlg";
import { ContourWindow, type ContourTool } from "./ContourWindow";
import { openContourRing, replaceContourRing, type ContourMark } from "../source/dialog/contwnd";

// Small toolbar images from floatingcontour.ui, resolved through Colibre links.txt.
const ApplyIcon = glyph(ApplyImage);
const WorkspaceIcon = glyph(WorkspaceImage);
const SelectIcon = glyph(SelectImage);
const RectangleIcon = glyph(RectangleImage);
const EllipseIcon = glyph(EllipseImage);
const PolygonIcon = glyph(PolygonImage);
const EditPointsIcon = glyph(EditPointsImage);
const MovePointsIcon = glyph(MovePointsImage);
const InsertPointsIcon = glyph(InsertPointsImage);
const DeletePointsIcon = glyph(DeletePointsImage);
const AutoContourIcon = glyph(AutoContourImage);
const UndoIcon = glyph(UndoImage);
const RedoIcon = glyph(RedoImage);
const PipetteIcon = glyph(PipetteImage);

const drawTools = [
  ["select", "Select", SelectIcon],
  ["rectangle", "Rectangle", RectangleIcon],
  ["ellipse", "Ellipse", EllipseIcon],
  ["polygon", "Polygon", PolygonIcon],
] as const;

/** One original child confirmation and its optional device result. */
type ContourQuestion = "close" | "workspace" | Graphic;

/** Displays the native modeless window for the currently edited graphic. @param props - SVX child owner and Writer Apply binding. @returns Modeless window. */
export function ContourEditor<Object>({
  owner,
  draft,
  canApply,
  localize,
  renderHeader,
  onApply,
  onClose,
}: Readonly<{
  owner: SvxContourDlgChildWindow<Object>;
  draft: SvxContourDraft<Object>;
  canApply: boolean;
  localize: (key: string, fallback: string) => string;
  renderHeader: (title: string, close: () => void) => ReactNode;
  onApply: () => boolean;
  onClose: () => void;
}>): React.JSX.Element {
  const title = localize("svx.contour.title", "Contour Editor");
  const [tool, setTool] = useState<ContourTool>("select");
  const [mark, setMark] = useState<ContourMark>();
  const [workspace, setWorkspace] = useState<BitmapContourRect>();
  const [position, setPosition] = useState<BitmapContourPoint>();
  const [tolerance, setTolerance] = useState(10);
  const [question, setQuestion] = useState<ContourQuestion>();
  const [busy, setBusy] = useState(false);
  const [sample, setSample] = useState<Awaited<ReturnType<typeof readBitmapColorPicker>>>();
  useEffect(
    /** Prepares the native status color sampler while the pipette is active. @returns Pixel read cancellation. */
    () => {
      if (tool !== "pipette") return;
      let active = true;
      void readBitmapColorPicker(draft.graphic).then(
        /** Attaches the new color picker only while the active graphic keeps it. @param picker - Native sample callback. @returns Nothing. */
        (picker) => {
          if (active)
            setSample(
              /** Stores the sampler rather than invoking it as a state update. @returns Device sampler. */
              () => picker,
            );
        },
      );
      return (
        /** Discards expired device work. @returns Nothing. */
        () => {
          active = false;
        }
      );
    },
    [draft.graphic, tool],
  );
  const color = tool === "pipette" && position ? sample?.(position) : undefined;
  const dialog = useRef<HTMLDialogElement>(null);
  const negative = useRef<HTMLButtonElement>(null);
  useLayoutEffect(
    /** Opens after the responses mount so the native No default can receive focus. @returns Nothing. */ () => {
      const element = dialog.current;
      if (!element || !question) return;
      if (typeof element.showModal === "function") element.showModal();
      else element.open = true;
      negative.current?.focus();
    },
    [question],
  );
  const active = tool !== "workspace" && tool !== "pipette";
  const editingPoints = tool === "move" || tool === "insert";
  const bitmap =
    draft.graphic.mediaType === "image/png" || draft.graphic.mediaType === "image/jpeg";
  const enabled = canApply && active && !busy;
  const pixelSize = draft.graphic.GetSizePixel();

  /** Writes changes against the currently displayed drawing model. @param polygons - Resulting compound contour. @returns Nothing. */
  function change(polygons: SvxContourPolygon) {
    owner.SetPolyPolygon(draft, polygons);
  }

  /** Replaces the working polygon with the native automatic scan. @param source - Original bitmap or just-masked draft. @returns Completion. */
  async function autoContour(source = draft) {
    setBusy(true);
    try {
      const ring = await readBitmapContour(source.graphic, workspace);
      if (ring) {
        owner.SetPolyPolygon(source, ring.length ? [ring] : []);
        setMark(undefined);
      }
    } finally {
      setBusy(false);
    }
  }

  /** Closes the child or prompts when Apply would currently be sensitive. @returns Nothing. */
  function close() {
    if (enabled) setQuestion("close");
    else onClose();
  }

  /** Closes or activates the workspace selector. @returns Nothing. */
  function toggleWorkspace() {
    if (tool === "workspace") setTool("select");
    else if (draft.changed && draft.polygons.length) setQuestion("workspace");
    else setTool("workspace");
  }

  /** Stores the working rectangle and clears the old path, as in ContourWindow. @param area - Original drag bounds. @returns Nothing. */
  function selectWorkspace(area: BitmapContourRect) {
    owner.SetPolyPolygon(draft, [], false);
    setWorkspace(area[0] !== area[2] && area[1] !== area[3] ? area : undefined);
    setTool("select");
    setMark(undefined);
  }

  /** Samples and makes the chosen original image color transparent. @param point - Bitmap coordinate. @returns Completion. */
  async function pipette(point: BitmapContourPoint) {
    setTool("select");
    setBusy(true);
    try {
      const graphic = await maskBitmapColor(draft.graphic, point, tolerance);
      if (graphic && owner.GetDraft() === draft) setQuestion(graphic);
    } finally {
      setBusy(false);
    }
  }

  /** Removes the active contour point. @returns Nothing. */
  function deletePoint() {
    if (!mark || mark[1] === undefined) return;
    const points = openContourRing(draft.polygons[mark[0]] ?? []);
    change(
      replaceContourRing(draft.polygons, mark, [
        ...points.slice(0, mark[1]),
        ...points.slice(mark[1] + 1),
      ]),
    );
    if (points.length <= 3) {
      setMark(undefined);
      setTool("select");
    } else setMark([mark[0]]);
  }

  /** Applies the chosen original confirmation response. @param response - Native dialog answer. @returns Nothing. */
  function answer(response: "yes" | "no" | "cancel") {
    dialog.current?.close?.();
    setQuestion(undefined);
    if (question === "close") {
      if (response === "yes") {
        if (onApply()) onClose();
      } else if (response === "no") onClose();
    } else if (question === "workspace") {
      if (response === "yes") setTool("workspace");
    } else if (question && response !== "cancel" && owner.SetGraphic(draft, question)) {
      const next = owner.GetDraft();
      if (response === "yes" && next) void autoContour(next);
    }
  }

  /** Draws one native toolbar button with the same enabled and checked semantics. @param label - Original UI label. @param icon - Device icon. @param action - Toolbar command. @param available - Enabled flag. @param pressed - Toggle state if applicable. @returns Toolbar control. */
  function button(
    label: string,
    icon: ReactNode,
    action: () => void,
    available: boolean,
    pressed?: boolean,
  ) {
    const text = localize(`svx.contour.${label.toLowerCase().replaceAll(" ", "-")}`, label);
    return (
      <button
        key={label}
        type="button"
        title={text}
        aria-label={text}
        aria-pressed={pressed}
        disabled={!available || busy || !!question}
        onClick={action}
        className="grid size-8 place-items-center rounded text-slate-700 hover:bg-slate-100 aria-pressed:bg-blue-100 disabled:opacity-40"
      >
        {icon}
      </button>
    );
  }

  /** Adds the native separator between groups of toolbar commands. @returns Toolbar divider. */
  function divider() {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className="mx-1 h-5 border-l border-slate-300"
      />
    );
  }

  const questionTitle =
    question === "close"
      ? "Save contour changes?"
      : question === "workspace"
        ? "Delete the contour?"
        : "Create a new contour?";
  return (
    <section
      aria-label={title}
      role="dialog"
      className="office-dialog-panel fixed right-4 top-28 z-40 w-[44rem]"
      onKeyDown={
        /** Closes the child or deletes a selected contour point. @param event - Native key event. @returns Nothing. */
        (event) => {
          if (question) return;
          if (event.key === "Escape") {
            event.stopPropagation();
            close();
          } else if (editingPoints && event.key === "Delete") deletePoint();
        }
      }
    >
      {renderHeader(title, close)}
      <div
        role="toolbar"
        aria-label="Contour tools"
        className="flex shrink-0 flex-wrap items-center px-2 pt-2"
      >
        {button("Apply", <ApplyIcon />, onApply, enabled)}
        {divider()}
        {button(
          "Workspace",
          <WorkspaceIcon />,
          toggleWorkspace,
          (active && !editingPoints) || tool === "workspace",
          tool === "workspace",
        )}
        {divider()}
        {drawTools.map(
          /** Displays an original contour drawing tool. @param entry - Resource and tool mode. @returns Toolbar control. */
          ([mode, label, Icon]) =>
            button(
              label,
              <Icon />,
              /** Activates a drawing mode. @returns Nothing. */ () => setTool(mode),
              active && !editingPoints,
              tool === mode,
            ),
        )}
        {divider()}
        {button(
          "Edit Points",
          <EditPointsIcon />,
          /** Toggles polygon point edit mode. @returns Nothing. */ () =>
            setTool(editingPoints ? "select" : "move"),
          active && !!mark,
          editingPoints,
        )}
        {button(
          "Move Points",
          <MovePointsIcon />,
          /** Activates native point movement. @returns Nothing. */ () => setTool("move"),
          editingPoints,
          tool === "move",
        )}
        {button(
          "Insert Points",
          <InsertPointsIcon />,
          /** Activates point insertion. @returns Nothing. */ () => setTool("insert"),
          editingPoints,
          tool === "insert",
        )}
        {button(
          "Delete Points",
          <DeletePointsIcon />,
          deletePoint,
          editingPoints && mark?.[1] !== undefined,
        )}
        {divider()}
        {button(
          "AutoContour",
          <AutoContourIcon />,
          /** Scans the current graphic. @returns Nothing. */ () => void autoContour(),
          bitmap && active && !editingPoints,
        )}
        {divider()}
        {button(
          "Undo",
          <UndoIcon />,
          /** Reverts the last graphic color operation. @returns Nothing. */ () => {
            owner.RestoreGraphic(draft, false);
          },
          active && !!draft.undoGraphic,
        )}
        {button(
          "Redo",
          <RedoIcon />,
          /** Reapplies the last graphic color operation. @returns Nothing. */ () => {
            owner.RestoreGraphic(draft, true);
          },
          active && !!draft.redoGraphic,
        )}
        {button(
          "Pipette",
          <PipetteIcon />,
          /** Toggles transparent color picking. @returns Nothing. */ () =>
            setTool(tool === "pipette" ? "select" : "pipette"),
          bitmap && tool !== "workspace" && !editingPoints,
          tool === "pipette",
        )}
        <label className="ml-1 flex items-center gap-1 text-xs">
          <input
            aria-label="Color Tolerance"
            title="Color Tolerance"
            type="number"
            min={0}
            max={99}
            step={1}
            value={tolerance}
            className="w-12 rounded border border-slate-300 px-1 py-1"
            onChange={
              /** Reads the original percentage input. @param event - Native number input. @returns Nothing. */
              (event) =>
                setTolerance(Math.min(99, Math.max(0, event.currentTarget.valueAsNumber || 0)))
            }
          />
          %
        </label>
      </div>
      <ContourWindow
        key={tool}
        graphic={draft.graphic}
        tool={tool}
        polygons={draft.polygons}
        mark={mark}
        area={workspace}
        onMark={setMark}
        onChange={change}
        onWorkspace={selectWorkspace}
        onPipette={pipette}
        onPointerPosition={setPosition}
      />
      <div className="office-dialog-actions items-center justify-between text-xs tabular-nums">
        <div role="status" className="mr-auto flex flex-wrap items-center gap-2">
          <span
            role="img"
            aria-label="Sampled color"
            className="size-4 rounded border border-slate-300"
            style={{ backgroundColor: color ? `rgb(${color.join(" ")})` : undefined }}
          />
          {pixelSize.Width() > 0 && (
            <span>
              {pixelSize.Width()} × {pixelSize.Height()} px
            </span>
          )}
          {position && (
            <span>
              {position[0]}, {position[1]} px
            </span>
          )}
        </div>
        <button className="office-dialog-secondary" type="button" onClick={close}>
          Cancel
        </button>
      </div>
      {question && (
        <dialog
          ref={dialog}
          aria-modal="true"
          aria-label={questionTitle}
          className="office-dialog-panel m-auto w-md p-0 backdrop:bg-slate-950/50"
          onCancel={
            /** Cancels the current query without closing the contour editor. @param event - Dialog cancel event. @returns Nothing. */
            (event) => {
              event.preventDefault();
              answer("cancel");
            }
          }
        >
          {renderHeader(
            questionTitle,
            /** Cancels the child prompt. @returns Nothing. */ () => answer("cancel"),
          )}
          <p className="office-dialog-body">
            {question === "close"
              ? "The contour has been modified. Do you want to save the changes?"
              : question === "workspace"
                ? "Setting a new workspace will delete the contour. Are you sure you want to continue?"
                : "Do you want to create a new contour?"}
          </p>
          <div className="office-dialog-actions">
            {([...(question === "close" ? (["cancel"] as const) : []), "no", "yes"] as const).map(
              /** Shows each original response. @param choice - Original question button. @returns Response control. */
              (choice) => (
                <button
                  ref={choice === "no" ? negative : undefined}
                  className={
                    choice === "yes"
                      ? question === "workspace"
                        ? "office-dialog-danger"
                        : "office-dialog-primary"
                      : "office-dialog-secondary"
                  }
                  type="button"
                  key={choice}
                  onClick={
                    /** Returns the selected response. @returns Nothing. */ () => answer(choice)
                  }
                >
                  {choice.charAt(0).toUpperCase() + choice.slice(1)}
                </button>
              ),
            )}
          </div>
        </dialog>
      )}
    </section>
  );
}

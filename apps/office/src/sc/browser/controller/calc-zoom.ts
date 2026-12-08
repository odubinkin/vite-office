/** @fileoverview Original Calc tab-view zoom command and status-control state. */
import { zoomIn, zoomOut } from "../../../basegfx/source/tools/zoomtools";
import {
  SvxZoomEnableFlags,
  SvxZoomItem,
  SvxZoomType,
  zoomPercentFromFraction,
} from "../../../sfx2/inc/zoomitem";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SvxZoomSliderItem } from "../../../svx/inc/zoomslideritem";
import type { ScDocument } from "../../inc/document";
import { CalcZoom, MAXZOOM, MINZOOM } from "../../source/ui/view/tabview2.zoom";
import type { ScGridWindowSize } from "../../source/ui/view/viewdata.page";
import type { CalcViewController } from "./calc-view-controller";

/** Source Zoom dialog input and retained custom spin value. */
export interface CalcZoomRequest {
  readonly item: SvxZoomItem;
  readonly customZoom: number;
}

/** Source Zoom dialog output, including the document-shell custom item. */
export type CalcZoomResult = CalcZoomRequest;

/** Binds the native zoom mode and numeric state to the active grid and dialog. */
export class CalcZoomController {
  readonly dialogs = new SfxDialogController<CalcZoomRequest, CalcZoomResult>();
  private readonly customZoom = new WeakMap<ScDocument, number>();

  /** Borrows the Calc view and its browser device measurement. @param controller - Active view. @param measure - Size of the native panes for the chosen mode. @returns Zoom owner. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly measure: (type: SvxZoomType) => ScGridWindowSize,
  ) {}

  /** Reads the native percentage reported to status controls and dispatch. @returns Source percentage. */
  GetDisplayPercent(): number {
    return zoomPercentFromFraction(this.controller.viewData.GetZoomPercent());
  }

  /** Reads the original current mode and allowable dialog choices. @returns Native argument. */
  private GetZoomItem(): SvxZoomItem {
    const data = this.controller.viewData;
    const item = new SvxZoomItem(data.GetZoomType(), this.GetDisplayPercent());
    const marks = data.GetMarkData();
    item.SetValueSet(
      marks.IsMarked() || marks.IsMultiMarked()
        ? SvxZoomEnableFlags.ALL
        : SvxZoomEnableFlags.ALL & ~SvxZoomEnableFlags.OPTIMAL,
    );
    return item;
  }

  /** Returns the original Calc 20–400 slider and its 100% snap. @returns Slider state. */
  GetSliderItem(): SvxZoomSliderItem {
    const item = new SvxZoomSliderItem(this.GetDisplayPercent(), MINZOOM, MAXZOOM);
    item.AddSnappingPoint(100);
    return item;
  }

  /** Presents the native Zoom dialog without committing the current cell input. @returns Whether a new zoom was applied. */
  async Open(): Promise<boolean> {
    const view = this.controller.viewData;
    const document = this.controller.shell.GetDocument();
    const response = this.dialogs.Request({
      item: this.GetZoomItem(),
      customZoom: this.customZoom.get(document) ?? 100,
    });
    this.controller.Changed();
    const result = await response;
    if (result.kind !== "accepted" || this.controller.viewData !== view) {
      this.controller.Changed();
      return false;
    }
    this.customZoom.set(document, result.result.customZoom);
    return this.Execute(result.result.item);
  }

  /** Runs the source dialog and preset fit modes. @param item - Original zoom argument. @returns Whether zoom changed. */
  Execute(item: SvxZoomItem): boolean {
    const type = item.GetType();
    const zoom =
      type === SvxZoomType.PERCENT
        ? Math.min(MAXZOOM, Math.max(MINZOOM, item.GetValue()))
        : CalcZoom(this.controller.viewData, type, this.measure(type));
    const mode =
      type === SvxZoomType.WHOLEPAGE || type === SvxZoomType.PAGEWIDTH ? type : SvxZoomType.PERCENT;
    const { viewData, scModule } = this.controller;
    viewData.SetZoomType(mode, scModule.GetAppOptions().GetSynchronizeZoom());
    if (!zoom || zoom === this.GetDisplayPercent()) {
      this.controller.Changed();
      return false;
    }
    return this.Apply(zoom, true);
  }

  /** Applies the original slider update, which stores the application layout preference. @param item - Native slider argument. @returns Whether applied. */
  ExecuteSlider(item: SvxZoomSliderItem): boolean {
    const value = item.GetValue();
    return value > 0 && this.ApplyPercent(value, true);
  }

  /** Advances the source geometric zoom commands. @param increase - Increase or decrease. @returns Whether changed. */
  Step(increase: boolean): boolean {
    const old = this.GetDisplayPercent();
    const value = increase ? Math.min(MAXZOOM, zoomIn(old)) : Math.max(MINZOOM, zoomOut(old));
    return value !== old && this.ApplyPercent(value, false);
  }

  /** Recalculates the original variable page zoom after a physical grid resize. @returns Whether changed. */
  RefreshFittedZoom(): boolean {
    const data = this.controller.viewData;
    const type = data.GetZoomType();
    if (type === SvxZoomType.PERCENT) return false;
    const size = this.measure(type);
    if (!size[0] || !size[1]) return false;
    const value = CalcZoom(data, type, size);
    if (!value || value === data.GetZoomPercent()) return false;
    data.SetZoom(value, false);
    return true;
  }

  /** Switches to the original percentage zoom before applying it. @param zoom - Percentage. @param remember - Store the application defaults. @returns Whether applied. */
  private ApplyPercent(zoom: number, remember: boolean): boolean {
    const { viewData, scModule } = this.controller;
    viewData.SetZoomType(SvxZoomType.PERCENT, scModule.GetAppOptions().GetSynchronizeZoom());
    return this.Apply(zoom, remember);
  }

  /** Binds the chosen view zoom and preference. @param zoom - Percentage. @param remember - Store defaults for subsequent views. @returns Whether applied. */
  private Apply(zoom: number, remember: boolean): boolean {
    const { viewData, scModule } = this.controller;
    const options = scModule.GetAppOptions();
    if (remember && !viewData.IsPagebreakMode()) {
      options.SetZoom(zoom);
      options.SetZoomType(viewData.GetZoomType());
    }
    viewData.SetZoom(zoom, options.GetSynchronizeZoom());
    this.controller.Changed();
    return true;
  }

  /** Releases a pending dialog when its owning worksheet closes. @returns Nothing. */
  Close(): void {
    const request = this.dialogs.GetSnapshot();
    if (request) this.dialogs.Cancel(request.id);
  }
}

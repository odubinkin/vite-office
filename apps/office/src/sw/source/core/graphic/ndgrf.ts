/** @fileoverview Writer embedded graphical content node from ndgrf.cxx. */
import {
  RES_GRFATR_CROPGRF,
  RES_GRFATR_MIRRORGRF,
  RES_GRFATR_ROTATION,
} from "../../../inc/hintids";
import type { SwCropGrf, SwMirrorGrf, SwRotationGrf } from "./grfatr";
import type { Size } from "../../../../tools/inc/gen";
import type { Graphic } from "../../../../vcl/source/gdi/graph";
import type { SwGrfFormatColl } from "../../../inc/fmtcol";
import { SwNoTextNode } from "../docnode/ndnotxt";
import type { SwStartNode } from "../docnode/node";
import type { SwNodes } from "../docnode/nodes";

/** Real non-text content of a floating Writer image frame. */
export class SwGrfNode extends SwNoTextNode {
  /** Binds embedded data to a Writer node and graphic collection. @param nodes - Actual node array. @param section - Containing section. @param coll - Native graphic style. @param graphic - Immutable embedded image. @returns Graphic node. */
  constructor(
    nodes: SwNodes,
    section: SwStartNode,
    coll: SwGrfFormatColl,
    private graphic: Graphic,
  ) {
    super(nodes, section, coll);
  }

  /** Borrows the immutable embedded graphic value. @returns Graphic. */
  GetGraphic(): Graphic {
    return this.graphic;
  }

  /** Reads the effective native mirror item owned by the graphic. @returns Borrowed mirror attributes. */
  GetMirrorGrf(): SwMirrorGrf {
    return this.GetAttr(RES_GRFATR_MIRRORGRF) as SwMirrorGrf;
  }

  /** Reads the original graphic crop attribute. @returns Borrowed crop item. */
  GetCropGrf(): SwCropGrf {
    return this.GetAttr(RES_GRFATR_CROPGRF) as SwCropGrf;
  }

  /** Reads the effective native image rotation item. @returns Borrowed rotation attributes. */
  GetRotationGrf(): SwRotationGrf {
    return this.GetAttr(RES_GRFATR_ROTATION) as SwRotationGrf;
  }

  /** Rereads the represented embedded graphic and invalidates its native content layout. @param graphic - Replacement raster. @returns Nothing. */
  ReRead(graphic: Graphic): void {
    this.graphic = graphic;
    this.GetDoc().NotifyModelChange({
      kind: "node-content-changed",
      nodeIndex: this.GetNodes().indexOfOrUndefined(this),
    });
  }

  /** Uses the native graphic extent. @returns Independent twip size. */
  override GetTwipSize(): Size {
    return this.graphic.GetPrefSize();
  }
}

import { InaccessibleHoverAnchor, Side, Align, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { type TooltipProps, Tooltip } from "asana/web/ui/tooltip/tooltip";
import * as Enzyme from "enzyme";
import type * as React from "react";
type NoProps<W extends Enzyme.ShallowWrapper | Enzyme.ReactWrapper> = W extends Enzyme.ShallowWrapper ? Enzyme.ShallowWrapper : Enzyme.ReactWrapper;
export const findTooltip = <W extends Enzyme.ShallowWrapper<any, any> | Enzyme.ReactWrapper<any, any>,>(root: W): NoProps<W> => {
    return findTooltipWhere(root, anchor => true);
};
export const findTooltipWhere = <W extends Enzyme.ShallowWrapper | Enzyme.ReactWrapper>(root: W, predicate: (anchor: W) => boolean): NoProps<W> => {
    const tooltipAnchor = root.find(InaccessibleHoverAnchor).filterWhere(anchor => {
        const anchorType = (anchor.props().layer as React.ReactElement<{}>)?.type;
        const tooltipFunction = (Tooltip as React.MemoExoticComponent<typeof Tooltip>).type;
        const isTooltip = anchorType === Tooltip || anchorType === tooltipFunction;
        return isTooltip && predicate(anchor as W);
    });
    const tooltipElement = tooltipAnchor.props().layer as React.ReactElement<TooltipProps>;
    const wrapper = root instanceof Enzyme.ShallowWrapper
        ? Enzyme.shallow(tooltipElement).children()
        : Enzyme.mount(tooltipElement);
    return wrapper as NoProps<W>;
};
export type TooltipAlign = Align.Start | Align.Middle | Align.End;
export const aligns: TooltipAlign[] = [Align.Start, Align.Middle, Align.End];
export const alignsDescription = {
    0: "to the 'Start'",
    1: "to the 'Middle'",
    2: "to the 'End'",
};
export const sides: Side[] = [Side.Above, Side.Right, Side.Below, Side.Left];
export const sidesDescription = {
    0: "Above",
    1: "to the Right of",
    2: "Below",
    3: "to the Left of",
};

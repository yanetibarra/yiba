import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useDelayedDisclosureState } from "asana/web/ui/disclosure/delayed_disclosure_state";
import { FocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import { AnchoredLayerRenderer } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import { UPDATE_THROTTLE_DURATION, useThrottledPosition, } from "asana/web/ui/layer_core/use_throttled_position";
import { TooltipAnchorContext } from "asana/web/ui/tooltip/tooltip_anchor_context/tooltip_anchor_context";
import { concatenateIds } from "asana/web/ui/util/ids";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export { Align as TooltipAnchorAlign, Side as TooltipAnchorSide };
export { LONG_SHOW_DELAY_MS, SHORT_SHOW_DELAY_MS, } from "asana/web/ui/layer_core/use_throttled_position";
export type TooltipAnchorTooltipLayerProps = {
    id?: string;
};
export interface TooltipAnchorProps {
    children: React.ReactElement<{}>;
    layer: React.ReactElement<TooltipAnchorTooltipLayerProps>;
    align?: Exclude<Align, Align.Stretch>;
    side?: Side;
    delayShowMs?: number;
    delayHideMs?: number;
    onHide?: () => void;
    onShow?: () => void;
    services: UiServiceSet;
    type?: "description" | "label";
}
export const TooltipAnchor: React.FC<TooltipAnchorProps> = ({ children, layer, services, delayShowMs, delayHideMs, align = Align.Middle, side, onShow, onHide, type = "description", }) => {
    const tooltipId = UniqueId.useUniqueId();
    const anchorRef = React.useRef<HTMLElement>(null);
    const { showLayer, hideLayer, showLayerImmediate, hideLayerImmediate, isOpen } = useDelayedDisclosureState({
        services,
        delayShowMs,
        delayHideMs,
        onShow,
        onHide,
    });
    const { anchorPosition } = useThrottledPosition({
        anchorRef,
        services,
        throttleDurationMs: UPDATE_THROTTLE_DURATION,
        isRemeasureEnabled: isOpen,
    });
    const isTooltipOnFocusVisibleEnabled = services.experiments.enabled("dsys_tooltip_on_focus");
    const domProps: React.HTMLAttributes<HTMLElement> = React.useMemo(() => ({
        onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
            if (isOpen && event.key === "Escape") {
                hideLayerImmediate();
                event.preventDefault();
            }
        },
        onClick: (event: React.MouseEvent) => {
            hideLayerImmediate();
        },
        onMouseEnter: (event: React.MouseEvent<HTMLElement>) => {
            const target = event.target as HTMLElement;
            if (target.getAttribute("aria-expanded") === "true") {
                return;
            }
            showLayer();
        },
        onMouseLeave: (event: React.MouseEvent) => {
            hideLayer();
        },
        onFocus: (event: React.FocusEvent) => {
            if (isTooltipOnFocusVisibleEnabled) {
                if ((event.target as HTMLElement).matches(":focus-visible")) {
                    showLayerImmediate();
                }
            }
            else {
                if (event.relatedTarget) {
                    showLayerImmediate();
                }
            }
        },
        onBlur: (event: React.FocusEvent) => {
            hideLayerImmediate();
        },
        ...(isOpen &&
            (type === "description"
                ? {
                    "aria-describedby": tooltipId,
                }
                : {
                    "aria-labelledby": tooltipId,
                })),
    }), [
        isOpen,
        type,
        tooltipId,
        hideLayerImmediate,
        showLayer,
        hideLayer,
        showLayerImmediate,
        isTooltipOnFocusVisibleEnabled,
    ]);
    return (<>
            <TooltipAnchorContext>
                <FocusableContext providerComponentName="TooltipAnchor" domProps={domProps} focusableRef={anchorRef} services={services}>
                    {children}
                </FocusableContext>
            </TooltipAnchorContext>
            {anchorPosition ? (<AnchoredLayerRenderer anchorTop={anchorPosition.anchorTop} anchorBottom={anchorPosition.anchorBottom} anchorLeft={anchorPosition.anchorLeft} anchorRight={anchorPosition.anchorRight} layerContents={React.cloneElement(layer, {
                id: concatenateIds(tooltipId, layer.props.id),
            })} onAncestorScroll={hideLayerImmediate} layerSide={side ?? Side.Above} layerAlign={align} services={services} isLayerVisible={isOpen} shouldAnimateOpenAndClosed/>) : null}
        </>);
};
TooltipAnchor.displayName = "TooltipAnchor";

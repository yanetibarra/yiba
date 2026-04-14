import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AnchoredLayerRenderer } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import { useIsOutsideScrollParent } from "asana/web/ui/layer_core/use_is_outside_scroll_parent";
import { useOnWindowResize } from "asana/web/ui/layer_core/use_on_window_resize";
import { usePollingAnchorPosition, POLLING_INTERVAL_MS as _POLLING_INTERVAL_MS, } from "asana/web/ui/layer_core/use_polling_anchor_position";
import { UPDATE_THROTTLE_DURATION, useThrottledPosition, } from "asana/web/ui/layer_core/use_throttled_position";
import { ScrollableContext } from "asana/web/ui/scrollable/scrollable";
import { FindAnchorDOMNode, type FindAnchorDOMNodeProps, } from "asana/web/ui/util/find_anchor_dom_node";
import { pureComponent } from "luna/web/framework/pure_component";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export const POLLING_INTERVAL_MS: number = _POLLING_INTERVAL_MS;
interface PollingLayerAnchorInternalProps {
    className?: string;
    isVisible: boolean;
    children: React.ReactElement;
    layerContents: React.ReactElement;
    layerAlign?: Align;
    layerSide?: Side;
    animatePositionChanges?: boolean;
    services: UiServiceSet;
    anchorRef: React.RefObject<HTMLElement | null>;
    updateAnchorRef: () => void;
}
const PollingLayerAnchorInternal: React.FC<PollingLayerAnchorInternalProps> = ({ className, isVisible, children, layerContents, layerAlign, layerSide, animatePositionChanges, services, anchorRef, updateAnchorRef, }) => {
    const context = React.useContext(ScrollableContext);
    const { anchorPosition, forceAnchorPositionUpdate, requestAnchorPositionUpdate } = useThrottledPosition({
        anchorRef,
        services,
        throttleDurationMs: UPDATE_THROTTLE_DURATION,
        isRemeasureEnabled: isVisible,
        beforeAnchorPositionUpdate: updateAnchorRef,
    });
    useOnWindowResize({
        memoizedCallback: requestAnchorPositionUpdate,
        services,
    });
    const { isOutsideScrollParent } = useIsOutsideScrollParent({
        anchorPosition,
        context,
    });
    usePollingAnchorPosition({
        services,
        isLayerVisible: isVisible,
        requestAnchorPositionUpdate,
    });
    return (<>
            {children}
            {isVisible && !isOutsideScrollParent && anchorPosition ? (<AnchoredLayerRenderer className={className} layerContents={layerContents ?? null} layerSide={layerSide ?? Side.Below} layerAlign={layerAlign ?? Align.Start} onAncestorScroll={forceAnchorPositionUpdate} animatePositionChanges={animatePositionChanges ?? true} services={services} {...anchorPosition}/>) : null}
        </>);
};
PollingLayerAnchorInternal.displayName = "PollingLayerAnchorInternal";
export interface PollingLayerAnchorProps extends Omit<PollingLayerAnchorInternalProps, "anchorRef" | "updateAnchorRef"> {
    anchorRef: React.RefObject<HTMLElement | null> | null;
}
export const PollingLayerAnchor = pureComponent<PollingLayerAnchorProps>(({ className, isVisible, children, layerContents, layerAlign, layerSide, animatePositionChanges, services, anchorRef: anchorRefProp, }) => {
    const render = React.useCallback<FindAnchorDOMNodeProps["render"]>(({ updateAnchorRef, anchorRef }) => (<PollingLayerAnchorInternal className={className} isVisible={isVisible} layerContents={layerContents} layerAlign={layerAlign} layerSide={layerSide} animatePositionChanges={animatePositionChanges} services={services} anchorRef={anchorRefProp ?? anchorRef} updateAnchorRef={anchorRefProp ? Functions.noop : updateAnchorRef}>
                    {children}
                </PollingLayerAnchorInternal>), [
        className,
        isVisible,
        children,
        layerContents,
        layerAlign,
        layerSide,
        animatePositionChanges,
        services,
        anchorRefProp,
    ]);
    return <FindAnchorDOMNode render={render}/>;
});
PollingLayerAnchor.displayName = "PollingLayerAnchor";

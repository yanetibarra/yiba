import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useEventOutsideListener } from "asana/web/ui/events/event_outside_listener";
import { Align, AnchoredLayerRenderer, Side, } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { isElementOutsideNode } from "asana/web/ui/layer_core/helpers/layer_helpers";
import { useOnWindowResize } from "asana/web/ui/layer_core/use_on_window_resize";
import { UPDATE_THROTTLE_DURATION, useThrottledPosition, } from "asana/web/ui/layer_core/use_throttled_position";
import { FindAnchorDOMNode, type FindAnchorDOMNodeProps, } from "asana/web/ui/util/find_anchor_dom_node";
import type * as Cartesian from "asana/web/util/cartesian/cartesian";
import { pureComponent } from "luna/web/framework/pure_component";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
interface LayerAnchorInternalProps {
    className?: string;
    children: React.ReactElement;
    isLayerVisible: boolean;
    layerContents: React.ReactElement | null;
    layerAlign?: Align;
    layerSide?: Side;
    ignoreBounds?: boolean;
    boundingRect?: Cartesian.Rect;
    hidesOnMouseDownOutside: boolean;
    discouraged_allowEventPropagationOnHide?: boolean;
    onHide: () => any;
    animatePositionChanges?: boolean;
    services: UiServiceSet;
    anchorRef: React.RefObject<HTMLElement | null>;
    updateAnchorRef: () => void;
}
const LayerAnchorInternal: React.FC<LayerAnchorInternalProps> = ({ className, children, isLayerVisible, layerContents, layerAlign, layerSide, ignoreBounds, boundingRect, hidesOnMouseDownOutside, discouraged_allowEventPropagationOnHide, onHide, animatePositionChanges, services, anchorRef, updateAnchorRef, }) => {
    const rootElementRef = React.useRef<HTMLElement>(null);
    const { anchorPosition, forceAnchorPositionUpdate, requestAnchorPositionUpdate } = useThrottledPosition({
        anchorRef,
        services,
        throttleDurationMs: UPDATE_THROTTLE_DURATION,
        isRemeasureEnabled: isLayerVisible,
        beforeAnchorPositionUpdate: updateAnchorRef,
    });
    useOnWindowResize({
        memoizedCallback: requestAnchorPositionUpdate,
        services,
    });
    const handleEventOutsideLayer = (event: Event) => {
        const anchorNode = anchorRef.current;
        const isOutsideAnchorNode = !anchorNode ||
            isElementOutsideNode({
                element: event.target as Element,
                node: anchorNode,
            });
        if (isLayerVisible && isOutsideAnchorNode) {
            if (!discouraged_allowEventPropagationOnHide) {
                event.stopPropagation();
            }
            onHide();
        }
    };
    useEventOutsideListener({
        eventName: "mousedown",
        isEnabled: isLayerVisible && !!hidesOnMouseDownOutside,
        onEventOutside: handleEventOutsideLayer,
        updateElementRef: updateAnchorRef,
        services,
        elementRef: rootElementRef,
    });
    return (<>
            {children}
            {anchorPosition ? (<AnchoredLayerRenderer className={className} layerContents={layerContents ?? null} layerSide={layerSide ?? Side.Below} layerAlign={layerAlign ?? Align.Start} ignoreBounds={ignoreBounds} boundingRect={boundingRect} onAncestorScroll={forceAnchorPositionUpdate} animatePositionChanges={!!animatePositionChanges} services={services} isLayerVisible={isLayerVisible} shouldAnimateOpenAndClosed ref={rootElementRef} {...anchorPosition}/>) : null}
        </>);
};
LayerAnchorInternal.displayName = "LayerAnchor";
export interface LayerAnchorProps extends Omit<LayerAnchorInternalProps, "anchorRef" | "updateAnchorRef"> {
    anchorRef: React.RefObject<HTMLElement | null> | null;
}
export const LayerAnchor: React.FC<LayerAnchorProps> = pureComponent(({ className, children, isLayerVisible, layerContents, layerAlign, layerSide, ignoreBounds, boundingRect, hidesOnMouseDownOutside, discouraged_allowEventPropagationOnHide, onHide, animatePositionChanges, services, anchorRef: anchorRefProp, }) => {
    const render = React.useCallback<FindAnchorDOMNodeProps["render"]>(({ updateAnchorRef, anchorRef }) => (<LayerAnchorInternal className={className} isLayerVisible={isLayerVisible} layerContents={layerContents} layerAlign={layerAlign} layerSide={layerSide} ignoreBounds={ignoreBounds} boundingRect={boundingRect} hidesOnMouseDownOutside={hidesOnMouseDownOutside} discouraged_allowEventPropagationOnHide={discouraged_allowEventPropagationOnHide} onHide={onHide} animatePositionChanges={animatePositionChanges} services={services} anchorRef={anchorRefProp ?? anchorRef} updateAnchorRef={anchorRefProp ? Functions.noop : updateAnchorRef}>
                    {children}
                </LayerAnchorInternal>), [
        className,
        children,
        isLayerVisible,
        layerContents,
        layerAlign,
        layerSide,
        ignoreBounds,
        boundingRect,
        hidesOnMouseDownOutside,
        discouraged_allowEventPropagationOnHide,
        onHide,
        animatePositionChanges,
        services,
        anchorRefProp,
    ]);
    return <FindAnchorDOMNode render={render}/>;
});
LayerAnchor.displayName = "LayerAnchor";

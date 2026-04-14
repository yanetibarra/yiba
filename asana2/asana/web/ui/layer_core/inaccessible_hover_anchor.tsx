import * as FocusHelpers from "asana/web/focus_helpers/focus_helpers";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { GlobalKeyboardShortcut, KeyCode } from "asana/web/ui/events/global_keyboard_shortcut";
import { Align, AnchoredLayerRenderer, Side, } from "asana/web/ui/layer_core/anchored_layer_renderer";
import { UPDATE_THROTTLE_DURATION, useThrottledPosition, } from "asana/web/ui/layer_core/use_throttled_position";
import { TooltipAnchorContext } from "asana/web/ui/tooltip/tooltip_anchor_context/tooltip_anchor_context";
import { FindAnchorDOMNode, type FindAnchorDOMNodeProps, } from "asana/web/ui/util/find_anchor_dom_node";
import { pureComponent } from "luna/web/framework/pure_component";
import * as Functions from "luna/web/tsutil/functions";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export const DEFAULT_DELAY_SHOW_MS = 300;
export const DEFAULT_SLOW_DELAY_SHOW_MS = 500;
interface InaccessibleHoverAnchorInternalProps {
    children: React.ReactNode;
    layer: React.ReactNode;
    delayShowMs?: number;
    delayHideMs?: number;
    align?: Align;
    side?: Side;
    overrideIsVisible?: boolean;
    overrideIsNotVisible?: boolean;
    hidesOnClick?: boolean;
    onEscKeyDown?: () => void;
    onHide?: () => void;
    onShow?: () => void;
    services: UiServiceSet;
    anchorRef: React.RefObject<HTMLElement | null>;
    updateAnchorRef: () => void;
}
export interface InaccessibleHoverAnchorProps extends Omit<InaccessibleHoverAnchorInternalProps, "anchorRef" | "updateAnchorRef"> {
    anchorRef: React.RefObject<HTMLElement | null> | null;
}
export const InaccessibleHoverAnchor = pureComponent<InaccessibleHoverAnchorProps>(({ children, layer, delayShowMs, delayHideMs, align, side, overrideIsVisible, overrideIsNotVisible, hidesOnClick, onEscKeyDown, onHide, onShow, services, anchorRef: anchorRefProp, }) => {
    const maybeSolTuningContext = useSolPlaygroundTuningContext();
    const shouldHideInaccessibleTooltips = maybeSolTuningContext?.hideInaccessibleTooltips ?? false;
    const render = React.useCallback<FindAnchorDOMNodeProps["render"]>(({ updateAnchorRef, anchorRef }) => (<InaccessibleHoverAnchorInternal layer={layer} delayShowMs={delayShowMs} delayHideMs={delayHideMs} align={align} side={side} overrideIsVisible={overrideIsVisible} overrideIsNotVisible={overrideIsNotVisible} hidesOnClick={hidesOnClick} onEscKeyDown={onEscKeyDown} onHide={onHide} onShow={onShow} services={services} anchorRef={anchorRefProp ?? anchorRef} updateAnchorRef={anchorRefProp ? Functions.noop : updateAnchorRef}>
                    {children}
                </InaccessibleHoverAnchorInternal>), [
        children,
        layer,
        delayShowMs,
        delayHideMs,
        align,
        side,
        overrideIsVisible,
        overrideIsNotVisible,
        hidesOnClick,
        onEscKeyDown,
        onHide,
        onShow,
        services,
        anchorRefProp,
    ]);
    if (shouldHideInaccessibleTooltips) {
        return <>{children}</>;
    }
    return <FindAnchorDOMNode render={render}/>;
});
InaccessibleHoverAnchor.displayName = "InaccessibleHoverAnchor";
const useHoverVisibility = ({ overrideIsNotVisible, overrideIsVisible, }: {
    overrideIsNotVisible?: boolean;
    overrideIsVisible?: boolean;
}) => {
    const [defaultIsLayerVisible, setDefaultIsLayerVisible] = React.useState(false);
    const showLayer = React.useCallback(() => {
        setDefaultIsLayerVisible(true);
    }, []);
    const hideLayer = React.useCallback(() => {
        setDefaultIsLayerVisible(false);
    }, []);
    const isLayerVisibleRef = React.useRef(false);
    const isLayerVisible = React.useMemo(() => {
        const getIsLayerVisible = () => {
            if (overrideIsNotVisible) {
                return false;
            }
            if (overrideIsVisible) {
                return true;
            }
            return defaultIsLayerVisible;
        };
        const isLayerVisible = getIsLayerVisible();
        isLayerVisibleRef.current = isLayerVisible;
        return isLayerVisible;
    }, [defaultIsLayerVisible, overrideIsNotVisible, overrideIsVisible]);
    return { isLayerVisible, showLayer, hideLayer, isLayerVisibleRef };
};
const useAttachAnchorListeners = ({ hidesOnClick, showLayer, hideLayer, isLayerVisibleRef, services, delayShowMs, delayHideMs, updateAnchorRef, anchorRef, }: {
    hidesOnClick?: boolean;
    showLayer: () => void;
    hideLayer: () => void;
    isLayerVisibleRef: React.MutableRefObject<boolean>;
    services: UiServiceSet;
    updateAnchorRef: () => void;
    anchorRef: React.RefObject<HTMLElement | null>;
    delayShowMs?: number;
    delayHideMs?: number;
}) => {
    const currentTimeoutRef = React.useRef(new ReleasableRef());
    const activeAnchorNodeRef = React.useRef<Element | null>(null);
    const onClick = React.useCallback(() => {
        if (hidesOnClick) {
            currentTimeoutRef.current.ensureReleased();
            hideLayer();
        }
    }, [hideLayer, hidesOnClick]);
    const onKeyDown = React.useCallback((event: KeyboardEvent) => {
        if (isLayerVisibleRef.current && event.key === "Escape") {
            hideLayer();
            event.preventDefault();
        }
    }, [hideLayer, isLayerVisibleRef]);
    const maybeDelayAction = React.useCallback((action: () => any, delayMs?: number) => {
        currentTimeoutRef.current.ensureReleased();
        if (delayMs) {
            currentTimeoutRef.current.update(services.chronometer.timeout(action, delayMs));
        }
        else {
            action();
        }
    }, [services.chronometer]);
    const onMouseEnter = React.useCallback(() => {
        maybeDelayAction(showLayer, delayShowMs);
    }, [delayShowMs, maybeDelayAction, showLayer]);
    const onMouseLeave = React.useCallback(() => {
        maybeDelayAction(hideLayer, delayHideMs);
    }, [delayHideMs, hideLayer, maybeDelayAction]);
    const maybeAttachListeners = React.useCallback(() => {
        updateAnchorRef();
        const node = anchorRef.current;
        if (node && node === activeAnchorNodeRef.current) {
            return;
        }
        currentTimeoutRef.current.ensureReleased();
        hideLayer();
        if (node && !!node.addEventListener) {
            node.addEventListener("mouseenter", onMouseEnter);
            node.addEventListener("mouseleave", onMouseLeave);
            node.addEventListener("click", onClick);
            node.addEventListener("keydown", onKeyDown);
            const internalTabOrder = FocusHelpers.focusableNodes(node);
            const firstFocusableNode = internalTabOrder[0];
            if (firstFocusableNode) {
                firstFocusableNode.addEventListener("focus", event => {
                    if (event.relatedTarget) {
                        onMouseEnter();
                    }
                });
                firstFocusableNode.addEventListener("blur", onMouseLeave);
            }
            activeAnchorNodeRef.current = node;
        }
    }, [anchorRef, onClick, onKeyDown, onMouseEnter, onMouseLeave, updateAnchorRef, hideLayer]);
    React.useEffect(() => {
        const currentTimeout = currentTimeoutRef.current;
        return () => {
            currentTimeout.ensureReleased();
        };
    }, []);
    React.useEffect(() => {
        maybeAttachListeners();
    });
};
const InaccessibleHoverAnchorInternal: React.FC<InaccessibleHoverAnchorInternalProps> = ({ children, overrideIsVisible, overrideIsNotVisible, layer, delayShowMs, delayHideMs, align = Align.Middle, side = Side.Above, hidesOnClick = true, onEscKeyDown, onHide, onShow, services, anchorRef, updateAnchorRef, }) => {
    const isFirstRenderRef = React.useRef(true);
    const { isLayerVisible, showLayer, hideLayer, isLayerVisibleRef } = useHoverVisibility({
        overrideIsNotVisible,
        overrideIsVisible,
    });
    useAttachAnchorListeners({
        hidesOnClick,
        showLayer,
        hideLayer,
        isLayerVisibleRef,
        services,
        delayShowMs,
        delayHideMs,
        updateAnchorRef,
        anchorRef,
    });
    const { anchorPosition } = useThrottledPosition({
        anchorRef,
        services,
        throttleDurationMs: UPDATE_THROTTLE_DURATION,
        isRemeasureEnabled: isLayerVisible,
        beforeAnchorPositionUpdate: updateAnchorRef,
    });
    React.useEffect(() => {
        if (isLayerVisible) {
            onShow?.();
        }
        else if (!isFirstRenderRef.current) {
            onHide?.();
        }
        isFirstRenderRef.current = false;
    }, [isLayerVisible]);
    return (<TooltipAnchorContext>
            {children}
            {anchorPosition ? (<AnchoredLayerRenderer {...anchorPosition} layerContents={<>
                            {layer}
                            {onEscKeyDown && (<GlobalKeyboardShortcut keyCode={KeyCode.Escape} handler={() => {
                        hideLayer();
                        onEscKeyDown();
                    }}/>)}
                        </>} layerSide={side} layerAlign={align} onAncestorScroll={hideLayer} services={services} isLayerVisible={isLayerVisible} shouldAnimateOpenAndClosed/>) : null}
        </TooltipAnchorContext>);
};
InaccessibleHoverAnchorInternal.displayName = "InaccessibleHoverAnchor";

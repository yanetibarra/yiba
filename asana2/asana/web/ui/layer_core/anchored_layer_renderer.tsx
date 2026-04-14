import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { isPlaygroundAnimationEnabled, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { ContextualLayerPortal } from "asana/web/ui/layer_core/internal/contextual_layer_portal";
import { LayerPositioner, type LayerPositionerProps, } from "asana/web/ui/layer_core/internal/layer_positioner";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import * as DomHelpers from "asana/web/util/dom_helpers/dom_helpers";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
interface AnchoredLayerRendererScrollListenersOptions {
    onAncestorScroll?: () => void;
    services: UiServiceSet;
    sentinelRef: React.RefObject<HTMLElement>;
    isDisabled?: boolean;
}
const useAttachAncestorScrollListeners = ({ services, onAncestorScroll, sentinelRef, isDisabled, }: AnchoredLayerRendererScrollListenersOptions) => {
    React.useLayoutEffect(() => {
        const scrollListeners: ReleasableRef[] = [];
        if (!onAncestorScroll || !sentinelRef.current || isDisabled) {
            return;
        }
        const addScrollListener = (element: Element, onScrollCallback: () => void) => {
            const scrollListenerRef = new ReleasableRef();
            const scrollableParent = DomHelpers.findFirstScrollableParent(element);
            const eventListener = onScrollCallback;
            if (scrollableParent) {
                scrollableParent.addEventListener("scroll", eventListener);
                scrollListenerRef.update(new ReleasableImpl(() => scrollableParent.removeEventListener("scroll", eventListener)));
                addScrollListener(scrollableParent, onScrollCallback);
            }
            else {
                scrollListenerRef.update(services.document.addEventListener("scroll", eventListener));
            }
            scrollListeners.push(scrollListenerRef);
        };
        addScrollListener(sentinelRef.current, onAncestorScroll);
        return () => {
            scrollListeners.forEach(scrollListener => {
                scrollListener.ensureReleased();
            });
        };
    }, [isDisabled]);
};
export interface AnchoredLayerRendererProps extends LayerPositionerProps {
    isLayerVisible?: boolean;
    onAncestorScroll?: () => void;
    services: UiServiceSet;
}
export const AnchoredLayerRenderer: React.ForwardRefComponent<HTMLElement, AnchoredLayerRendererProps> = React.forwardRef<HTMLElement, AnchoredLayerRendererProps>(({ isLayerVisible = true, onAncestorScroll, services, ...forwardedProps }, ref) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const isLayerAnimationsEnabled = isPlaygroundAnimationEnabled(solPlaygroundTuningContext);
    const sentinelRef = React.useRef<HTMLElement>(null);
    useAttachAncestorScrollListeners({
        services,
        onAncestorScroll,
        sentinelRef,
        isDisabled: !isLayerVisible,
    });
    if (!isLayerAnimationsEnabled && !isLayerVisible) {
        return null;
    }
    return (<ContextualLayerPortal layer={<LayerPositioner services={services} isLayerVisible={isLayerVisible} {...forwardedProps}/>} services={services} ref={mergeRefs([sentinelRef, ref])}/>);
});
AnchoredLayerRenderer.displayName = "AnchoredLayerRenderer";

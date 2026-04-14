import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { InaccessibleHoverAnchor, type InaccessibleHoverAnchorProps, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export interface MousePersistedHoverAnchorProps extends Pick<InaccessibleHoverAnchorProps, "align" | "side"> {
    children: React.ReactNode;
    layer: React.ReactNode;
    delayShowMs?: number;
    delayHideMs?: number;
    onHide?: () => void;
    onShow?: () => void;
    services: UiServiceSet;
}
export interface MousePersistedHoverAnchorState {
    isHoveringOverHoverAnchor: boolean;
}
export const DEFAULT_DELAY_MS = 200;
export const usePersistedLayerHover = ({ services, delayHideMs, }: {
    services: UiServiceSet;
    delayHideMs: number;
}) => {
    const [isHoveringOnLayer, setIsHoveringOnLayer] = React.useState(false);
    const timeout = React.useRef(new ReleasableRef());
    React.useEffect(() => {
        const currentTimeout = timeout.current;
        return () => currentTimeout.ensureReleased();
    }, []);
    const onLayerMouseEnter = () => {
        timeout.current.ensureReleased();
        setIsHoveringOnLayer(true);
    };
    const onLayerMouseLeave = () => {
        timeout.current.update(services.chronometer.timeout(() => setIsHoveringOnLayer(false), delayHideMs));
    };
    return {
        isHoveringOnLayer,
        onLayerMouseEnter,
        onLayerMouseLeave,
    };
};
export const MousePersistedHoverAnchor: React.FC<MousePersistedHoverAnchorProps> = ({ children, layer, onHide, onShow, services, delayShowMs = DEFAULT_DELAY_MS, delayHideMs = DEFAULT_DELAY_MS, ...hoverAnchorProps }) => {
    const { isHoveringOnLayer, onLayerMouseEnter, onLayerMouseLeave } = usePersistedLayerHover({
        services,
        delayHideMs,
    });
    return (<InaccessibleHoverAnchor {...hoverAnchorProps} anchorRef={null} delayShowMs={delayShowMs} delayHideMs={delayHideMs} onShow={onShow} overrideIsVisible={isHoveringOnLayer} services={services} layer={<div onMouseEnter={onLayerMouseEnter} onMouseLeave={onLayerMouseLeave}>
                    {layer}
                </div>}>
            {children}
        </InaccessibleHoverAnchor>);
};
MousePersistedHoverAnchor.displayName = "MousePersistedHoverAnchor";

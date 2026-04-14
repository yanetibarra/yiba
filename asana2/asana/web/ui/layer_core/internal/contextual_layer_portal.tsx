import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLayerDestination } from "asana/web/ui/layer_core/context/layer_destination";
import { LayerPortal } from "asana/web/ui/layer_core/internal/layer_portal";
import React from "react";
export interface ContextualLayerPortalProps {
    layer: React.ReactNode;
    services: UiServiceSet;
}
export const ContextualLayerPortal: React.ForwardRefComponent<HTMLElement, ContextualLayerPortalProps> = React.forwardRef<HTMLElement, ContextualLayerPortalProps>(({ layer, services }, ref) => {
    const destination = useLayerDestination();
    return (<LayerPortal layer={layer} layerContainer={destination || services.document.body()} services={services} sentinelRef={ref}/>);
});
ContextualLayerPortal.displayName = "ContextualLayerPortal";

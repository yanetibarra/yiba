import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useBodyLayerContext } from "asana/web/ui/layer_core/context/body_layer_context";
import { LayerPortal } from "asana/web/ui/layer_core/internal/layer_portal";
import React from "react";
export interface BodyLayerRendererProps {
    layer: React.ReactElement<{}>;
    services: UiServiceSet;
}
export const BodyLayerRenderer: React.FC<BodyLayerRendererProps> = ({ layer, services }) => {
    const context = useBodyLayerContext();
    return (<LayerPortal layer={layer} services={services} layerContainer={context || services.document.body()}/>);
};
BodyLayerRenderer.displayName = "BodyLayerRenderer";

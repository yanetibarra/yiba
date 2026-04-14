import React from "react";
export type LayerDestinationContextValue = HTMLElement | null;
export const LayerDestinationContext: React.Context<LayerDestinationContextValue> = React.createContext<LayerDestinationContextValue>(null);
export type LayerDestinationContextLayerContainer = HTMLElement | null;
export const LAYER_DESTINATION_CONTAINER_TEST_ID = "layer-context-container";
export const LayerDestination: React.FC<{
    children?: React.ReactNode;
}> = ({ children }) => {
    const [layerContainer, setLayerContainer] = React.useState<LayerDestinationContextLayerContainer>(null);
    return (<LayerDestinationContext.Provider value={layerContainer}>
            {children}
            <div ref={setLayerContainer} className="LayerDestination-layerContainer" data-testid={LAYER_DESTINATION_CONTAINER_TEST_ID}/>
        </LayerDestinationContext.Provider>);
};
LayerDestination.displayName = "LayerDestination";
export const useLayerDestination = (): LayerDestinationContextValue => {
    return React.useContext(LayerDestinationContext);
};

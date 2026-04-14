import React from "react";
export type BodyLayerContextContext = HTMLElement | null;
export const BodyLayerContextReactContext: React.Context<BodyLayerContextContext> = React.createContext<BodyLayerContextContext>(null);
export type BodyLayerContextLayerContainer = HTMLElement | null;
export const BODY_LAYER_DESTINATION_CONTAINER_TEST_ID = "body-layer-context-container";
export const BodyLayerContext: React.FC<{
    children?: React.ReactNode;
}> = ({ children }) => {
    const [layerContainer, setLayerContainer] = React.useState<BodyLayerContextLayerContainer>(null);
    return (<BodyLayerContextReactContext.Provider value={layerContainer}>
            {children}
            <div ref={setLayerContainer} className="BodyLayerContext-layerContainer" data-testid={BODY_LAYER_DESTINATION_CONTAINER_TEST_ID}/>
        </BodyLayerContextReactContext.Provider>);
};
BodyLayerContext.displayName = "BodyLayerContext";
export const useBodyLayerContext = (): BodyLayerContextContext => {
    return React.useContext(BodyLayerContextReactContext);
};

import React from "react";
export type LayerBoundsContextBoundingElement = HTMLElement | null;
export const LayerBoundsContextReactContext: React.Context<LayerBoundsContextBoundingElement> = React.createContext<LayerBoundsContextBoundingElement>(null);
export interface LayerBoundsContextProps {
    render: (ref: React.Dispatch<React.SetStateAction<LayerBoundsContextBoundingElement>>) => React.ReactNode;
}
export const LayerBoundsContext: React.FC<LayerBoundsContextProps> = ({ render }) => {
    const [boundingContainer, setBoundingContainer] = React.useState<LayerBoundsContextBoundingElement>(null);
    return (<LayerBoundsContextReactContext.Provider value={boundingContainer}>
            {render(setBoundingContainer)}
        </LayerBoundsContextReactContext.Provider>);
};
LayerBoundsContext.displayName = "LayerBoundsContext";
export const useLayerBoundsContext = (): LayerBoundsContextBoundingElement => {
    return React.useContext(LayerBoundsContextReactContext);
};

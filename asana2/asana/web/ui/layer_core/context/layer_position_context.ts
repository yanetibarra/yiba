import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import React from "react";
export { Align, Side };
interface LayerPosition {
    layerSide: Side;
    layerAlign: Align;
}
export const LayerPositionContext: React.Context<LayerPosition> = React.createContext<LayerPosition>({
    layerSide: Side.Below,
    layerAlign: Align.Middle,
});
LayerPositionContext.displayName = "LayerPositionContext";
export const useAncestorLayerReposition = (onAncestorLayerReposition: () => void): void => {
    const { layerSide, layerAlign } = React.useContext(LayerPositionContext);
    const isFirstRender = React.useRef(true);
    React.useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        onAncestorLayerReposition();
    }, [layerSide, layerAlign, onAncestorLayerReposition]);
};

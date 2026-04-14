import "react";
let _layerCounter = 0;
const _layerIdToOwnerNode: Record<number, Element> = {};
export type LayerId = number & {
    __layerIdBrand: "LayerId";
};
export const LAYER_ID_ATTRIBUTE_NAME = "data-layerid";
declare module "react" {
    interface HTMLAttributes<T> {
        [LAYER_ID_ATTRIBUTE_NAME]?: LayerId;
    }
}
export const claimLayerId = () => {
    return _layerCounter++ as LayerId;
};
export const layerOwner = (layerId: LayerId): Element | null | undefined => {
    return _layerIdToOwnerNode[layerId];
};
export const setLayerOwner = (layerId: LayerId, ownerNode: Element): void => {
    _layerIdToOwnerNode[layerId] = ownerNode;
};
export const removeLayerOwner = (layerId: LayerId): void => {
    delete _layerIdToOwnerNode[layerId];
};

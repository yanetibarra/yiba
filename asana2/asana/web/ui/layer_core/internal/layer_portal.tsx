import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as LayerMap from "asana/web/ui/layer_core/helpers/layer_map";
import { ScrollableContext } from "asana/web/ui/scrollable/scrollable";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
import ReactDOM from "react-dom";
export interface LayerPortalProps {
    layer: React.ReactNode;
    layerContainer: HTMLElement;
    services: UiServiceSet;
    sentinelRef?: React.LegacyRef<HTMLElement>;
}
export const LAYER_PORTAL_TEST_ID = "layer-portal-container";
export const NOSCRIPT_TEST_ID = "noscript-container";
export class LayerPortal extends PureComponent<LayerPortalProps, {}> {
    static readonly displayName = "LayerPortal";
    private _layerId = LayerMap.claimLayerId();
    private _layerMountNode: Element | null = null;
    private _scrollableContextValue: React.ContextType<typeof ScrollableContext> = {
        scrollParent: null as any,
    };
    UNSAFE_componentWillMount(): void {
        const documentService = this.props.services.document;
        this._layerMountNode = documentService.createElement("div");
        this._layerMountNode.setAttribute(LayerMap.LAYER_ID_ATTRIBUTE_NAME, this._layerId.toString());
        this._layerMountNode.setAttribute("data-testid", LAYER_PORTAL_TEST_ID);
        this.props.layerContainer.appendChild(this._layerMountNode);
    }
    componentDidUpdate(prevProps: LayerPortalProps): void {
        if (prevProps.layerContainer !== this.props.layerContainer && this._layerMountNode) {
            this.props.layerContainer.appendChild(this._layerMountNode);
        }
    }
    componentWillUnmount(): void {
        try {
            if (this._layerMountNode) {
                this.props.layerContainer.removeChild(this._layerMountNode);
            }
            this._layerMountNode = null;
        }
        catch (error) {
            this.props.services.errorNotification.recordWarning("Tried to remove a child node that was not in the parent node", {
                error,
                assigneeTaskId: "89900454379584",
                additionalProjectIds: ["1152078837860003"],
            });
        }
    }
    render(): React.ReactNode {
        return (<ScrollableContext.Provider value={this._scrollableContextValue}>
                <noscript key="NoScript" ref={mergeRefs([this.props.sentinelRef, this._ref])} data-testid={NOSCRIPT_TEST_ID}/>
                {(ReactDOM as any).createPortal(this.props.layer, this._layerMountNode)}
            </ScrollableContext.Provider>);
    }
    private _ref = (e: HTMLElement | null) => {
        if (e) {
            LayerMap.setLayerOwner(this._layerId, e);
        }
        else {
            LayerMap.removeLayerOwner(this._layerId);
        }
    };
}

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LayerDestination } from "asana/web/ui/layer_core/context/layer_destination";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DecorativeModalLayerProps {
    className?: string;
    onClick?: React.MouseEventHandler;
    onMouseDown?: React.MouseEventHandler;
    onKeyDown?: React.KeyboardEventHandler;
    modalNodeRef?: (n: HTMLElement | null) => void;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const DecorativeModalLayer: React.FC<DecorativeModalLayerProps> = ({ children, className, modalNodeRef, onClick, onKeyDown, onMouseDown, services, }) => {
    return (<div className={cx("DecorativeModalLayer", className)} ref={modalNodeRef} tabIndex={-1} onClick={onClick} onMouseDown={onMouseDown} onKeyDown={onKeyDown}>
            <Scrollable services={services} className="DecorativeModalLayer-scrollable" disableCompositingLayer>
                <LayerDestination>{children}</LayerDestination>
            </Scrollable>
        </div>);
};
DecorativeModalLayer.displayName = "DecorativeModalLayer";

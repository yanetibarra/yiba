import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { BodyLayerRenderer } from "asana/web/ui/layer_core/internal/body_layer_renderer";
import { DecorativeModalLayer } from "asana/web/ui/modal/modal_scaffold/decorative_modal_layer";
import React from "react";
export interface DecorativeModalProps {
    className?: string;
    onClick?: React.MouseEventHandler;
    onKeyDown?: React.KeyboardEventHandler;
    onMouseDown?: React.MouseEventHandler;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const DecorativeModal: React.FC<DecorativeModalProps> = ({ children, className, onClick, onKeyDown, onMouseDown, services, }) => (<BodyLayerRenderer layer={<DecorativeModalLayer className={className} onClick={onClick} onKeyDown={onKeyDown} onMouseDown={onMouseDown} services={services}>
                {children}
            </DecorativeModalLayer>} services={services}/>);
DecorativeModal.displayName = "DecorativeModal";

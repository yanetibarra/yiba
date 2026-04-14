import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { BodyLayerRenderer } from "asana/web/ui/layer_core/internal/body_layer_renderer";
import { ModalLayer } from "asana/web/ui/modal/modal_scaffold/modal_layer";
import React from "react";
export interface ModalOverlayProps {
    className?: string;
    onClick: React.MouseEventHandler;
    onMouseDown?: React.MouseEventHandler;
    onKeyDown: React.KeyboardEventHandler;
    onDismissFocus?: () => void;
    services: UiServiceSet;
}
export const ModalOverlay: {
    ({ className, children, onClick, onMouseDown, onKeyDown, onDismissFocus, services, }: React.PropsWithChildren<ModalOverlayProps>): JSX.Element;
    displayName: string;
} = ({ className, children, onClick, onMouseDown, onKeyDown, onDismissFocus, services, }: React.PropsWithChildren<ModalOverlayProps>) => {
    return (<BodyLayerRenderer layer={<ModalLayer className={className} onClick={onClick} onMouseDown={onMouseDown} onKeyDown={onKeyDown} onDismissFocus={onDismissFocus} services={services}>
                    {children}
                </ModalLayer>} services={services}/>);
};
ModalOverlay.displayName = "ModalOverlay";

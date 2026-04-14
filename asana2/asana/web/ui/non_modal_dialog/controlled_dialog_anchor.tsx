import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LayerAnchor, type Side, type Align } from "asana/web/ui/layer_core/layer_anchor";
import React from "react";
export interface AnchorProps {
    "aria-expanded": boolean;
    onClick: () => void;
}
export interface DialogProps {
    onHide: () => void;
}
export interface ControlledDialogAnchorProps {
    renderAnchor: (anchorProps: AnchorProps) => React.ReactElement<{
        onClick?: React.MouseEventHandler<HTMLElement>;
    }>;
    renderDialog: (dialogProps: DialogProps) => React.ReactElement;
    layerAlign?: Align;
    layerSide?: Side;
    isDialogOpen: boolean;
    onDialogClose: (isClosedByDialogContents: boolean) => void;
    onDialogOpen: () => void;
    focusAnchor: () => void;
    hidesOnMouseDownOutside?: boolean;
    anchorRef?: React.RefObject<HTMLElement | null>;
    className?: string;
    services: UiServiceSet;
}
export const ControlledDialogAnchor: React.FC<ControlledDialogAnchorProps> = ({ className, services, renderAnchor, renderDialog, layerAlign, layerSide, focusAnchor, onDialogOpen, onDialogClose, isDialogOpen, hidesOnMouseDownOutside = true, anchorRef, }) => {
    return (<LayerAnchor className={className} layerContents={isDialogOpen
            ? renderDialog({
                onHide: () => {
                    onDialogClose(true);
                    const activeElement = services.document.activeElement();
                    if (activeElement) {
                        (activeElement as HTMLElement).blur();
                    }
                    focusAnchor();
                },
            })
            : null} isLayerVisible={isDialogOpen} layerAlign={layerAlign} layerSide={layerSide} onHide={() => onDialogClose(false)} services={services} hidesOnMouseDownOutside={hidesOnMouseDownOutside} anchorRef={anchorRef ?? null}>
            {renderAnchor({
            onClick: () => {
                if (isDialogOpen) {
                    onDialogClose(false);
                }
                else {
                    onDialogOpen?.();
                }
            },
            "aria-expanded": isDialogOpen,
        })}
        </LayerAnchor>);
};
ControlledDialogAnchor.displayName = "ControlledDialogAnchor";

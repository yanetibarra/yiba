import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { pureComponent } from "luna/web/framework/pure_component";
import type React from "react";
export interface ScrollableDialogProps {
    ariaLabel: string;
    onHide: () => void;
    services: UiServiceSet;
}
export const ScrollableDialog: React.FC<React.PropsWithChildren<ScrollableDialogProps>> = pureComponent(({ ariaLabel, onHide, children, services }) => {
    return (<NonModalDialog aria-label={ariaLabel} onHide={onHide} services={services}>
                <LayerBoxStructure className="ScrollableDialog-layerBox">
                    <Scrollable className="ScrollableDialog-scrollable" services={services}>
                        {children}
                    </Scrollable>
                </LayerBoxStructure>
            </NonModalDialog>);
});
ScrollableDialog.displayName = "ScrollableDialog";

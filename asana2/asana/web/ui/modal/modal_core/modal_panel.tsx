import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type ModalPanelWidth = "240" | "360";
export interface ModalPanelProps {
    className?: string;
    children?: React.ReactNode;
    width?: ModalPanelWidth;
    isResponsive?: boolean;
    services: UiServiceSet;
}
export const ModalPanel: React.FC<ModalPanelProps> = ({ isResponsive, className, children, width = "240", services, }) => {
    return (<div className={cx({
            "ModalPanel--responsive": isResponsive ?? false,
        }, "ModalPanel", `ModalPanel--width${width}`, className)}>
            {children}
        </div>);
};
ModalPanel.displayName = "ModalPanel";

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import useFocusTrap from "asana/web/ui/focus_trap/use_focus_trap";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface FocusTrapProps {
    className?: string;
    children?: React.ReactNode;
    trapOnMount?: boolean;
    trapOnContainer?: boolean;
    services: UiServiceSet;
}
export const FocusTrap: React.FC<FocusTrapProps> = ({ className, children, trapOnMount = true, trapOnContainer = false, services, }) => {
    const focusTrapRef = useFocusTrap({ trapOnMount, trapOnContainer, services });
    return (<div data-testid="FocusTrap" className={cx("FocusTrap", className)} ref={(n: HTMLDivElement) => focusTrapRef(n)} tabIndex={-1}>
            {children}
        </div>);
};
FocusTrap.displayName = "FocusTrap";

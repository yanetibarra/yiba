import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type ModalWithStepperContentPrimaryButtonProps = {
    isDisabled?: boolean;
    label?: string;
    onClick: () => void;
};
export interface ModalWithStepperContentProps {
    children?: React.ReactNode;
    className?: string;
    services: UiServiceSet;
}
export const ModalWithStepperContent: React.FC<ModalWithStepperContentProps> = ({ className, services, children, }) => {
    return (<Scrollable className={withHighlightSol(cx("ModalWithStepperContent", className))} services={services}>
            {children}
        </Scrollable>);
};
ModalWithStepperContent.displayName = "ModalWithStepperContent";

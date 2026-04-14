import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { ArrowLeftIcon } from "asana/web/ui/icons/arrow_left_icon";
import { ModalHeaderWithCenteredTitle } from "asana/web/ui/modal/modal_core/modal_header_with_centered_title";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ModalWithStepperHeaderProps {
    className?: string;
    headingId: string;
    headingText: React.ReactNode;
    isLoading: boolean;
    onDismiss?: () => void;
    onBack?: () => void;
    services: UiServiceSet;
}
export const ModalWithStepperHeader: React.FC<ModalWithStepperHeaderProps> = ({ onBack, className, services, isLoading, headingId, headingText, onDismiss, }) => {
    return (<ModalHeaderWithCenteredTitle className={withHighlightSol(cx(className, "ModalWithStepperHeader"))} headingId={headingId} headingText={headingText} isLoading={isLoading} onDismiss={onDismiss} leftButton={onBack ? (<SubtleIconButton aria-label={services.localization.tx("Go to previous step")} icon={<ArrowLeftIcon />} isDisabled={isLoading} onClick={onBack} services={services}/>) : undefined} services={services}/>);
};
ModalWithStepperHeader.displayName = "ModalWithStepperHeader";

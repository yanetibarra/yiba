import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { PrimaryDangerButton } from "asana/web/ui/buttons/primary_danger_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { Modal } from "asana/web/ui/modal/modal_core/modal";
import { ModalContent } from "asana/web/ui/modal/modal_core/modal_content";
import { ModalFooter } from "asana/web/ui/modal/modal_core/modal_footer";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export type DecisionModalPrimaryButtonProps = {
    icon?: React.ReactElement<{
        className?: string;
    }>;
    isDangerButton?: boolean;
    isDisabled?: boolean;
    children: string;
    onClick: () => void;
};
export type DecisionModalBanner = React.ReactElement<{
    size: ModalPropTypes.ModalSize;
}>;
export type DecisionModalSize = "small" | "medium";
export interface DecisionModalProps {
    banner?: DecisionModalBanner | null;
    children?: React.ReactNode;
    className?: string;
    footerContent?: React.ReactNode;
    headingText: React.ReactNode;
    isLoading?: boolean;
    isResponsive?: boolean;
    isScrollable?: boolean;
    onDismissFocus?: () => void;
    onDismiss: () => void;
    primaryButtonProps: DecisionModalPrimaryButtonProps;
    secondaryButtonLabel?: string;
    services: UiServiceSet;
    size: DecisionModalSize;
}
export const DecisionModal: React.FC<DecisionModalProps> = ({ className, headingText, isLoading, isResponsive, isScrollable, onDismiss, onDismissFocus, size, services, banner, children, footerContent, primaryButtonProps, secondaryButtonLabel, }) => {
    return (<Modal className={withHighlightSol(className)} headingText={headingText} isLoading={isLoading ?? false} onDismiss={undefined} size={size} services={services} isResponsive={isResponsive} onDismissFocus={onDismissFocus}>
            {Maybe.isSome(banner) ? banner : null}
            <ModalContent size={size} services={services} isScrollable={isScrollable}>
                {children}
            </ModalContent>
            <ModalFooter content={footerContent} primaryButton={primaryButtonProps.isDangerButton ? (<PrimaryDangerButton isDisabled={primaryButtonProps.isDisabled} onClick={primaryButtonProps.onClick} services={services}>
                            {primaryButtonProps.children}
                        </PrimaryDangerButton>) : (<PrimaryButton icon={primaryButtonProps.icon} isDisabled={primaryButtonProps.isDisabled} onClick={primaryButtonProps.onClick} services={services}>
                            {primaryButtonProps.children}
                        </PrimaryButton>)} secondaryButton={<SecondaryButton onClick={onDismiss} services={services}>
                        {secondaryButtonLabel ?? services.localization.tx("Cancel [verb]")}
                    </SecondaryButton>} isLoading={isLoading ?? false} isBorderHidden={false} size={size} services={services}/>
        </Modal>);
};
DecisionModal.displayName = "DecisionModal";

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { PrimaryDangerButton } from "asana/web/ui/buttons/primary_danger_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { Modal } from "asana/web/ui/modal/modal_core/modal";
import { ModalContent } from "asana/web/ui/modal/modal_core/modal_content";
import { ModalFooter } from "asana/web/ui/modal/modal_core/modal_footer";
import type { ModalMessageBannerProps } from "asana/web/ui/modal/modal_core/modal_message_banner";
import type { ModalMessageBannerWithButtonProps } from "asana/web/ui/modal/modal_core/modal_message_banner_with_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Typography } from "asana/web/ui/typography/typography";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export type ConfirmationModalPrimaryButtonProps = {
    isDisabled: boolean;
    label: string;
    isDangerous: boolean;
    onClick: () => void;
};
export type ConfirmationModalSecondaryButtonProps = {
    label: string;
};
export type ConfirmationModalSource = "modal" | "cancelButton";
export type ConfirmationModalBanner = React.ReactElement<ModalMessageBannerProps | ModalMessageBannerWithButtonProps>;
export interface ConfirmationModalProps {
    className?: string;
    banner?: ConfirmationModalBanner | null;
    primaryButtonProps: ConfirmationModalPrimaryButtonProps;
    secondaryButtonProps?: ConfirmationModalSecondaryButtonProps;
    children?: React.ReactNode;
    headingText: React.ReactNode;
    isLoading: boolean;
    onDismiss: (source?: ConfirmationModalSource) => void;
    footerContent?: React.ReactNode;
    isResponsive?: boolean;
    services: UiServiceSet;
}
export const ConfirmationModal: React.FC<ConfirmationModalProps> = (props: ConfirmationModalProps) => {
    const primaryButtonProps = {
        children: props.primaryButtonProps.label,
        isDisabled: props.primaryButtonProps.isDisabled,
        onClick: props.services.logger.wrapInteraction("DialogConfirmed", props.primaryButtonProps.onClick),
        services: props.services,
        size: "large" as const,
    };
    return (<Modal className={withHighlightSol(props.className, { type: "deprecated" })} headingText={props.headingText} isLoading={props.isLoading} onDismiss={undefined} size="small" services={props.services} isResponsive={props.isResponsive}>
            {Maybe.isSome(props.banner) ? props.banner : null}
            <ModalContent size="small" services={props.services}>
                <Typography color="default" size="medium">
                    {props.children}
                </Typography>
            </ModalContent>
            <ModalFooter primaryButton={props.primaryButtonProps.isDangerous ? (<PrimaryDangerButton {...primaryButtonProps}/>) : (<PrimaryButton {...primaryButtonProps}/>)} secondaryButton={<SecondaryButton children={props.secondaryButtonProps?.label ??
                props.services.localization.tx("Cancel [verb]")} onClick={() => {
                props.services.logger.wrapInteraction("DialogCancelled", props.onDismiss)("cancelButton");
            }} services={props.services} {...props.secondaryButtonProps}/>} content={props.footerContent} isLoading={props.isLoading} isBorderHidden={false} size="small" services={props.services}/>
        </Modal>);
};
ConfirmationModal.displayName = "ConfirmationModal";

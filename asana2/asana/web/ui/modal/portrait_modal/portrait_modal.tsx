import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PrimaryButton, type PrimaryButtonProps } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton, type SecondaryButtonProps } from "asana/web/ui/buttons/secondary_button";
import { ModalContent } from "asana/web/ui/modal/modal_core/modal_content";
import { ModalFooter } from "asana/web/ui/modal/modal_core/modal_footer";
import { ModalHeaderCloseButton } from "asana/web/ui/modal/modal_core/modal_header_close_button";
import type { ModalMessageBannerProps } from "asana/web/ui/modal/modal_core/modal_message_banner";
import { ModalPanel, type ModalPanelWidth } from "asana/web/ui/modal/modal_core/modal_panel";
import { ModalWrapper } from "asana/web/ui/modal/modal_core/modal_wrapper";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Heading } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { isSome } from "luna/web/tsutil/maybe";
import React from "react";
export type PortraitModalBanner = React.ReactElement<ModalMessageBannerProps>;
export type PortralModalPanelWidth = ModalPanelWidth;
export interface PortraitModalProps {
    children?: React.ReactNode;
    className?: string;
    banner?: PortraitModalBanner;
    footerContent?: React.ReactNode;
    headingText: string;
    asset: React.ReactElement;
    isLoading: boolean;
    onDismiss: (() => void) | null;
    shouldHideCancelButton?: boolean;
    primaryButtonProps: Omit<PrimaryButtonProps, "size" | "services">;
    secondaryButtonProps?: Omit<SecondaryButtonProps, "size" | "services">;
    panelWidth?: PortralModalPanelWidth;
    services: UiServiceSet;
}
const _maybeRenderSecondaryButton = (props: PortraitModalProps) => {
    if (props.secondaryButtonProps) {
        return (<SecondaryButton {...props.secondaryButtonProps} size="large" services={props.services}/>);
    }
    else if (isSome(props.onDismiss) && !props.shouldHideCancelButton) {
        return (<SecondaryButton onClick={props.onDismiss} size="large" services={props.services}>
                {props.services.localization.tx("Cancel [verb]")}
            </SecondaryButton>);
    }
    else {
        return undefined;
    }
};
export const PortraitModal: React.FC<PortraitModalProps> = (props: PortraitModalProps) => {
    const headingId = UniqueId.useUniqueId();
    return (<ModalWrapper className={withHighlightSol(cx("PortraitModal", props.className))} headingId={headingId} isLoading={props.isLoading} isResponsive isTransparentPane onDismiss={isSome(props.onDismiss) ? props.onDismiss : undefined} size="large" services={props.services}>
            <ModalPanel className="PortraitModal-illustrationContainer" isResponsive width={props.panelWidth} services={props.services}>
                {props.asset}
            </ModalPanel>
            <VStack align="stretch" className="PortraitModal-main" justify="start">
                <ModalContent className="PortraitModal-content" isScrollable size="small" services={props.services}>
                    {props.onDismiss ? (<ModalHeaderCloseButton className="PortraitModal-closeButton" isLoading={props.isLoading} onClick={props.onDismiss} services={props.services}/>) : null}
                    {props.banner
            ? React.cloneElement(props.banner, {
                className: "PortraitModal-banner",
                size: "small",
                isInHeaderlessModal: true,
            })
            : null}
                    <VStack align="stretch" className="PortraitModal-subContent" justify="start">
                        <Heading className="PortraitModal-heading" level="h3" id={headingId}>
                            {props.headingText}
                        </Heading>
                        {props.children}
                    </VStack>
                </ModalContent>
                <ModalFooter content={props.footerContent} primaryButton={<PrimaryButton {...props.primaryButtonProps} size="large" services={props.services}/>} secondaryButton={_maybeRenderSecondaryButton(props)} isLoading={props.isLoading} isBorderHidden={false} size="small" services={props.services}/>
            </VStack>
        </ModalWrapper>);
};
PortraitModal.displayName = "PortraitModal";

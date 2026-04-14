import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ShroudedIconButton } from "asana/web/ui/buttons/icon_buttons/shrouded_icon_button";
import type { ButtonPrimaryPresentationProps } from "asana/web/ui/buttons/presentation/button_primary_presentation";
import type { ThemeableButtonProps } from "asana/web/ui/buttons/presentation/themeable_button";
import { XIcon } from "asana/web/ui/icons/icons";
import { CircularLoadingIndicator } from "asana/web/ui/loading_indicator/circular_loading_indicator";
import { ModalContent } from "asana/web/ui/modal/modal_core/modal_content";
import { ModalWrapper } from "asana/web/ui/modal/modal_core/modal_wrapper";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface CompactModalProps {
    headingText: string;
    children?: React.ReactNode;
    onDismiss: () => void;
    primaryButton?: React.ReactElement<Pick<ButtonPrimaryPresentationProps, "className" | "icon" | "isDisabled" | "size" | "children">>;
    secondaryButton?: React.ReactElement<ThemeableButtonProps>;
    asset: React.ReactElement;
    onBackgroundClick?: () => void;
    isLoading?: boolean;
    isResponsive?: boolean;
    className?: string;
    services: UiServiceSet;
}
export const CompactModal: React.FC<CompactModalProps> = (props: CompactModalProps) => {
    if (props.services.experiments.enabled("twa_disable_all_in_product_cues", {
        log_enrollment: false,
    })) {
        return null;
    }
    const isLoading = !!props.isLoading;
    const headingId = `CompactModal-heading${UniqueId.claim()}`;
    const hasButtons = !!props.primaryButton || !!props.secondaryButton;
    return (<ModalWrapper className={withHighlightSol(cx("CompactModal", props.className))} headingId={headingId} isLoading={isLoading} onDismiss={props.onDismiss} onBackgroundClick={props.onBackgroundClick} size="xsmall" services={props.services} isResponsive={props.isResponsive} isTransparentPane>
            <ShroudedIconButton className="CompactModal-closeButton" aria-label={props.services.localization.tx("Close this dialog")} icon={<XIcon />} onClick={props.onDismiss} isDisabled={isLoading} services={props.services}/>
            <div className="CompactModal-assetContainer">{props.asset}</div>
            <ModalContent className="CompactModal-content" size="small" services={props.services} isScrollable={false}>
                <Heading className="CompactModal-heading" level="h4" id={headingId} align="center">
                    {props.headingText}
                </Heading>
                <BlockText size="medium" className="CompactModal-text" align="center">
                    {props.children}
                </BlockText>
                {hasButtons ? (<HStack className="CompactModal-buttons" align="center" justify="center">
                        {props.secondaryButton
                ? React.cloneElement(props.secondaryButton, {
                    className: "CompactModal-button",
                    isDisabled: isLoading || props.secondaryButton.props.isDisabled,
                    size: "large",
                })
                : null}
                        {props.primaryButton
                ? React.cloneElement(props.primaryButton, {
                    className: "CompactModal-button",
                    isDisabled: isLoading || props.primaryButton.props.isDisabled,
                    icon: isLoading ? (<CircularLoadingIndicator className="CompactModal-loadingIndicator" size="small" services={props.services}/>) : (props.primaryButton.props.icon),
                    size: "large",
                })
                : null}
                    </HStack>) : null}
            </ModalContent>
        </ModalWrapper>);
};
CompactModal.displayName = "CompactModal";

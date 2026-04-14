import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { SubtleIconButtonProps } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { SubtleButtonProps } from "asana/web/ui/buttons/subtle_button";
import { ModalHeaderCloseButton } from "asana/web/ui/modal/modal_core/modal_header_close_button";
import { ModalHeadingWithOverflow } from "asana/web/ui/modal/modal_core/modal_heading_with_overflow";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ModalHeaderWithCenteredTitleProps {
    className?: string;
    headingId: string;
    focusOnMount?: boolean;
    headingText: React.ReactNode;
    isLoading: boolean;
    onDismiss?: () => void;
    renderAdditionalRightButtons?: () => React.ReactElement | null;
    leftButton?: React.ReactElement<SubtleIconButtonProps | SubtleButtonProps>;
    isBorderHidden?: boolean;
    services: UiServiceSet;
}
export const ModalHeaderWithCenteredTitle: React.FC<ModalHeaderWithCenteredTitleProps> = ({ leftButton, className, services, isLoading, headingId, focusOnMount, headingText, onDismiss, renderAdditionalRightButtons, isBorderHidden = false, }) => {
    const headingRef = React.useRef<HTMLHeadingElement>(null);
    React.useEffect(() => {
        if (focusOnMount) {
            headingRef.current?.focus();
        }
    }, [focusOnMount]);
    return (<HStack as="header" align="center" className={withHighlightSol(cx({ "ModalHeaderWithCenteredTitle--borderHidden": isBorderHidden }, "ModalHeaderWithCenteredTitle", className))} justify="space-between">
            <div className="ModalHeaderWithCenteredTitle-left">
                {leftButton
            ? React.cloneElement(leftButton, {
                isDisabled: isLoading,
                size: "medium",
            })
            : null}
            </div>
            <div className="ModalHeaderWithCenteredTitle-center">
                <ModalHeadingWithOverflow align="center" id={headingId} ref={headingRef} services={services}>
                    {headingText}
                </ModalHeadingWithOverflow>
            </div>
            <div className="ModalHeaderWithCenteredTitle-right">
                {renderAdditionalRightButtons ? renderAdditionalRightButtons() : null}
                {onDismiss ? (<ModalHeaderCloseButton isLoading={isLoading} onClick={onDismiss} services={services}/>) : null}
            </div>
        </HStack>);
};
ModalHeaderWithCenteredTitle.displayName = "ModalHeaderWithCenteredTitle";

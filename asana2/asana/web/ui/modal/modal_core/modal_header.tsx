import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { SubtleIconButtonProps } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { SubtleButtonProps } from "asana/web/ui/buttons/subtle_button";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { ModalHeaderCloseButton } from "asana/web/ui/modal/modal_core/modal_header_close_button";
import { ModalHeadingWithOverflow } from "asana/web/ui/modal/modal_core/modal_heading_with_overflow";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export type ModalHeaderSize = ModalPropTypes.ModalSize;
export interface ModalHeaderProps {
    className?: string;
    headingId: string;
    focusOnMount?: boolean;
    headingText: React.ReactNode;
    isBorderHidden: boolean;
    isLoading: boolean;
    onDismiss?: React.MouseEventHandler;
    renderAdditionalRightButtons?: () => React.ReactElement | null;
    leftButton?: React.ReactElement<SubtleIconButtonProps | SubtleButtonProps>;
    size: ModalHeaderSize;
    services: UiServiceSet;
}
export const ModalHeader: React.FC<ModalHeaderProps> = ({ isBorderHidden, size, className, headingId, focusOnMount, headingText, services, onDismiss, renderAdditionalRightButtons, leftButton, isLoading, }) => {
    const headingRef = React.useRef<HTMLHeadingElement>(null);
    React.useEffect(() => {
        if (focusOnMount && headingRef.current) {
            const activeElement = services.document.activeElement();
            if (activeElement) {
                (activeElement as HTMLElement).blur?.();
            }
            headingRef.current.focus();
        }
    }, [focusOnMount, services]);
    return (<HStack align="center" className={withHighlightSol(cx({ "ModalHeader--borderHidden": isBorderHidden }, "ModalHeader", `ModalHeader--size${capitalize(size)}`, className))} justify="space-between" data-testid="modal-header-root">
            {leftButton ? (<div className="ModalHeader-leftButtonContainer">
                    {React.cloneElement(leftButton, {
                isDisabled: isLoading,
                size: "medium",
            })}
                </div>) : null}
            <div className="ModalHeader-headingTextContainer">
                <ModalHeadingWithOverflow ref={headingRef} id={headingId} services={services}>
                    {headingText}
                </ModalHeadingWithOverflow>
            </div>
            <HStack className="ModalHeader-rightButtonsContainer" gap="spacing-8">
                {renderAdditionalRightButtons ? renderAdditionalRightButtons() : null}
                {onDismiss ? (<ModalHeaderCloseButton className="ModalHeader-closeButton" isLoading={isLoading} onClick={onDismiss} services={services}/>) : null}
            </HStack>
        </HStack>);
};
ModalHeader.displayName = "ModalHeader";

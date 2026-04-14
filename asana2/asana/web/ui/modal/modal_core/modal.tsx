import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { ModalHeader } from "asana/web/ui/modal/modal_core/modal_header";
import { ModalWrapper } from "asana/web/ui/modal/modal_core/modal_wrapper";
import type { StackJustify } from "asana/web/ui/stack/stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface ModalProps {
    focusOnMount?: boolean;
    children?: React.ReactNode;
    className?: string;
    headingText: React.ReactNode;
    isLoading: boolean;
    isBorderHidden?: boolean;
    isResponsive?: boolean;
    isFullHeight?: boolean;
    onBackgroundClick?: () => void;
    onDismissFocus?: () => void;
    onDismiss?: () => void;
    size: ModalPropTypes.ModalSize;
    services: UiServiceSet;
    justify?: StackJustify;
}
export const Modal: React.FC<ModalProps> = ({ focusOnMount, className, isLoading, onBackgroundClick, onDismissFocus, onDismiss, size, services, isResponsive, isFullHeight, headingText, isBorderHidden, children, justify, }) => {
    const headingId = `Modal-heading${UniqueId.claim()}`;
    return (<ModalWrapper className={withHighlightSol(cx("Modal", className))} headingId={headingId} isLoading={isLoading} onBackgroundClick={onBackgroundClick} onDismiss={onDismiss} size={size} services={services} isResponsive={isResponsive} isFullHeight={isFullHeight} justify={justify} onDismissFocus={onDismissFocus}>
            <ModalHeader focusOnMount={focusOnMount} className="Modal-header" headingId={headingId} headingText={headingText} isBorderHidden={isBorderHidden || false} isLoading={isLoading} onDismiss={onDismiss} services={services} size={size}/>
            {children}
        </ModalWrapper>);
};
Modal.displayName = "Modal";

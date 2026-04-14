import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ModalBreakpointContext } from "asana/web/ui/modal/modal_breakpoint/modal_breakpoint_context";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { ModalPaneWithBuffer } from "asana/web/ui/modal/modal_scaffold/modal_pane_with_buffer";
import type { StackJustify } from "asana/web/ui/stack/stack";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export interface ModalWrapperProps {
    children?: React.ReactNode;
    className?: string;
    headingId: string;
    isLoading: boolean;
    isResponsive?: boolean;
    isFullHeight?: boolean;
    isTransparentPane?: boolean;
    "aria-describedby"?: string;
    onBackgroundClick?: () => void;
    onDismissFocus?: () => void;
    onDismiss?: () => void;
    size: ModalPropTypes.ModalWrapperSize;
    services: UiServiceSet;
    justify?: StackJustify;
}
export const ModalWrapper: React.FC<ModalWrapperProps> = ({ size, isLoading, onBackgroundClick, onDismiss, services, isFullHeight, isResponsive, isTransparentPane, className, headingId, children, "aria-describedby": ariaDescribedby, justify, onDismissFocus, }) => {
    const sizeClassName = `ModalWrapper--size${capitalize(size)}`;
    return (<ModalBreakpointContext services={services} defaultSize={size} isResponsive={isResponsive}>
            <ModalPaneWithBuffer isNewRoundedCorner onBackgroundClick={isLoading ? undefined : onBackgroundClick || onDismiss} onEscKeyDown={isLoading ? undefined : onDismiss} services={services} isFullHeight={isFullHeight} isResponsive={isResponsive} isTransparent={isTransparentPane} justify={justify} onDismissFocus={onDismissFocus}>
                <div className={cx({
            [`${sizeClassName}Responsive`]: isResponsive,
            "ModalWrapper--isFullHeight": !!isFullHeight,
        }, "ModalWrapper", sizeClassName, className)} role="dialog" aria-modal aria-labelledby={headingId} aria-describedby={ariaDescribedby}>
                    {children}
                </div>
            </ModalPaneWithBuffer>
        </ModalBreakpointContext>);
};
ModalWrapper.displayName = "ModalWrapper";

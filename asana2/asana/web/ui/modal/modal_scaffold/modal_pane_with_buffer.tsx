import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Border, isPlaygroundAnimationEnabled, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { PresentationAria } from "asana/web/ui/a11y/presentation_aria";
import { useOpacityTransition } from "asana/web/ui/animation/use_opacity_transition";
import { useScaleTransition } from "asana/web/ui/animation/use_scale_transition";
import { ModalTransitionerContext } from "asana/web/ui/modal/modal_manager/modal_transitioner";
import { ModalBuffer } from "asana/web/ui/modal/modal_scaffold/modal_buffer";
import { ModalOverlay } from "asana/web/ui/modal/modal_scaffold/modal_overlay";
import type { StackJustify } from "asana/web/ui/stack/stack";
import cx from "asana/web/ui/util/class_names";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
export interface ModalPaneWithBufferProps {
    className?: string;
    isNewRoundedCorner?: boolean;
    onBackgroundClick?: () => void;
    onEscKeyDown?: () => void;
    onDismissFocus?: () => void;
    services: UiServiceSet;
    isFullHeight?: boolean;
    isResponsive?: boolean;
    isTransparent?: boolean;
    justify?: StackJustify;
}
export const ModalPaneWithBuffer: {
    ({ className, children, isFullHeight, isNewRoundedCorner, onBackgroundClick, onEscKeyDown, onDismissFocus, services, isResponsive, isTransparent, justify, }: React.PropsWithChildren<ModalPaneWithBufferProps>): JSX.Element;
    displayName: string;
} = ({ className, children, isFullHeight, isNewRoundedCorner, onBackgroundClick, onEscKeyDown, onDismissFocus, services, isResponsive, isTransparent, justify, }: React.PropsWithChildren<ModalPaneWithBufferProps>) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const _onPaneClick = (event: React.MouseEvent) => {
        event.stopPropagation();
    };
    const _onKeyDown = (event: React.KeyboardEvent) => {
        switch (event.key) {
            case "Escape":
                if (event.defaultPrevented) {
                    break;
                }
                onEscKeyDown?.();
                break;
        }
    };
    const { isOpen, onHide } = React.useContext(ModalTransitionerContext);
    const playgroundAnimationEnabled = isPlaygroundAnimationEnabled(solPlaygroundTuningContext);
    const { className: opacityClassName } = useOpacityTransition({
        isOpen,
        services,
        onExit: onHide,
        isDisabled: !playgroundAnimationEnabled,
    });
    const { className: scaleClassName } = useScaleTransition({
        isOpen,
        transformOrigin: "center",
        services,
        isDisabled: !playgroundAnimationEnabled,
    });
    return (<ModalOverlay className={cx("ModalPaneWithBuffer", className, opacityClassName)} onKeyDown={_onKeyDown} onMouseDown={onBackgroundClick ? onBackgroundClick : Functions.noop} onClick={Functions.noop} onDismissFocus={onDismissFocus} services={services}>
            <ModalBuffer isFullHeight={isFullHeight} isResponsive={isResponsive} services={services} justify={justify}>
                <PresentationAria className={cx({
            "ModalPaneWithBuffer-pane--isNewRoundedCorner": isNewRoundedCorner ?? false,
            "ModalPaneWithBuffer-pane--responsive": isResponsive,
            "ModalPaneWithBuffer-pane--transparent": isTransparent,
            "ModalPaneWithBuffer-pane--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
            "ModalPaneWithBuffer-pane--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
        }, "ModalPaneWithBuffer-pane", scaleClassName)} onMouseDown={_onPaneClick}>
                    {children}
                </PresentationAria>
            </ModalBuffer>
        </ModalOverlay>);
};
ModalPaneWithBuffer.displayName = "ModalPaneWithBuffer";

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
import { CSSTransition } from "react-transition-group";
export const TOAST_TRANSITION_MS = 800;
export interface ToastSlideInTransitionProps {
    services: UiServiceSet;
    children?: React.ReactNode;
}
export const ToastSlideInTransition: React.FC<ToastSlideInTransitionProps> = ({ children, services, ...otherProps }) => {
    return (<CSSTransition classNames={{
            enter: "ToastSlideInTransition--enter",
            exit: "ToastSlideInTransition--exit",
        }} timeout={{ enter: TOAST_TRANSITION_MS, exit: TOAST_TRANSITION_MS }} {...otherProps}>
            <div className="ToastSlideInTransition">{children}</div>
        </CSSTransition>);
};
ToastSlideInTransition.displayName = "ToastSlideInTransition";

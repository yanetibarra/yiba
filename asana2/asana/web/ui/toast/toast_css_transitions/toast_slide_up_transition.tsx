import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
import { CSSTransition } from "react-transition-group";
export const TOAST_TRANSITION_IN_MS = 300;
export const TOAST_TRANSITION_OUT_MS = 200;
export interface ToastSlideUpTransitionProps {
    services: UiServiceSet;
    leftOffsetPx?: number;
    children?: React.ReactNode;
}
export const ToastSlideUpTransition: React.FC<ToastSlideUpTransitionProps> = ({ children, services, leftOffsetPx, ...otherProps }) => {
    return (<CSSTransition classNames={{
            enter: "ToastSlideUpTransition--enter",
            exit: "ToastSlideUpTransition--exit",
        }} timeout={{ enter: TOAST_TRANSITION_IN_MS, exit: TOAST_TRANSITION_OUT_MS }} {...otherProps}>
            <div className="ToastSlideUpTransition" style={{ left: leftOffsetPx }}>
                {children}
            </div>
        </CSSTransition>);
};
ToastSlideUpTransition.displayName = "ToastSlideUpTransition";

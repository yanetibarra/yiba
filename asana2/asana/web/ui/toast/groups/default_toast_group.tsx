import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ToastSlideUpTransition } from "asana/web/ui/toast/toast_css_transitions/toast_slide_up_transition";
import type * as Immutable from "immutable";
import React from "react";
import { TransitionGroup } from "react-transition-group";
export interface DefaultToastGroupProps {
    toasts: Immutable.List<React.ReactElement>;
    leftOffsetPx?: number;
    services: UiServiceSet;
}
export const DefaultToastGroup: React.FC<DefaultToastGroupProps> = ({ toasts, leftOffsetPx, services, }) => {
    return (<TransitionGroup component="div" data-testid="DefaultToastGroup" className="DefaultToastGroup">
            {toasts.map(toast => (<ToastSlideUpTransition key={toast.key ?? undefined} leftOffsetPx={leftOffsetPx} services={services}>
                    {toast}
                </ToastSlideUpTransition>))}
        </TransitionGroup>);
};
DefaultToastGroup.displayName = "DefaultToastGroup";

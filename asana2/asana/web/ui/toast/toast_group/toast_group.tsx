import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastGroupVisibilityToggleButton } from "asana/web/ui/toast/action_buttons/toast_group_visibility_toggle_button";
import { useToastBase } from "asana/web/ui/toast/base/toast_base";
import { ToastGroupPresentation, type ToastGroupPresentationSentiment, } from "asana/web/ui/toast/presentation/toast_group_presentation";
import * as React from "react";
export interface ToastGroupProps {
    className?: string;
    title: React.ReactNode;
    onDismiss: () => void;
    services: UiServiceSet;
    children?: React.ReactNode;
    logEvent?: LunaUiEvent;
    sentiment: ToastGroupPresentationSentiment;
}
export const ToastGroup: React.FC<ToastGroupProps> = ({ className, children, title, onDismiss, services, sentiment, logEvent, }) => {
    const domProps = useToastBase({ className: withHighlightSol(className ?? "") });
    const [isExpanded, setIsExpanded] = React.useState(false);
    const formattedLogEvent = {
        ...new LunaUiEvent(),
        ...logEvent,
        location: "ToastGroup",
    };
    return (<ToastGroupPresentation {...domProps} title={title} sentiment={sentiment} services={services} isExpanded={isExpanded} dismissButton={<ToastDismissButton onDismiss={() => {
                onDismiss();
                services.logger.buildAndLogUserActionEvent({
                    ...formattedLogEvent,
                    action: "PopupDismissed",
                });
            }} services={services}/>} toggleButton={<ToastGroupVisibilityToggleButton isExpanded={isExpanded} services={services} onToggleVisibility={() => {
                services.logger.buildAndLogUserActionEvent({
                    ...formattedLogEvent,
                    action: isExpanded ? "DropdownClosed" : "DropdownOpened",
                });
                setIsExpanded(prevIsExpanded => !prevIsExpanded);
            }}/>}>
            {children}
        </ToastGroupPresentation>);
};
ToastGroup.displayName = "ToastGroup";

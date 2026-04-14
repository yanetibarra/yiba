import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { AutomationFillIcon } from "asana/web/ui/icons/automation_fill_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { ToastSlideUpTransition } from "asana/web/ui/toast/toast_css_transitions/toast_slide_up_transition";
import { ToastGroup } from "asana/web/ui/toast/toast_group/toast_group";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import { formatCompactNumber } from "asana/web/util/i18n/helpers/number_format_helpers";
import type * as Immutable from "immutable";
import React from "react";
import { TransitionGroup } from "react-transition-group";
export interface AutomationToastGroupProps {
    toasts: Immutable.List<React.ReactElement>;
    leftOffsetPx?: number;
    services: UiServiceSet;
    onRemoveAllAutomation: () => void;
}
export const AutomationToastGroup: React.FC<AutomationToastGroupProps> = ({ toasts, leftOffsetPx, services, onRemoveAllAutomation, }) => {
    const getFormattedCount = (count: number) => {
        if (count > 999) {
            return formatCompactNumber(services, count);
        }
        return count;
    };
    const logEvent = {
        ...new LunaUiEvent(),
        location: "AutomationToastGroup",
    };
    React.useEffect(() => {
        services.logger.buildAndLogNonUserActionEvent({
            ...logEvent,
            action: "PopupShown",
            subAction: "AutomationToastGroupShown",
        });
    }, []);
    const isAiRebrandEnabled = services.experiments.enabled("ai_2026_branding_adjustment");
    return (<TransitionGroup component="div" data-testid="AutomationToastGroup" className="AutomationToastGroup">
            {toasts.size > 0 && (<ToastSlideUpTransition leftOffsetPx={leftOffsetPx} services={services}>
                    <ToastGroup sentiment={isAiRebrandEnabled ? "default" : "warning-strong"} className="AutomationToastGroup-toasts" title={<HStack align="center" gap="spacing-8">
                                <HStack align="center" className={cx({
                    "AutomationToastGroup-icon--aiRebrand": isAiRebrandEnabled,
                }, "AutomationToastGroup-icon")}>
                                    <AutomationFillIcon />
                                </HStack>
                                <Typography size="medium">
                                    {services.localization.tx("Running {count} rules", {
                    count: getFormattedCount(toasts.size),
                })}
                                </Typography>
                            </HStack>} onDismiss={onRemoveAllAutomation} logEvent={logEvent} services={services}>
                        {toasts}
                    </ToastGroup>
                </ToastSlideUpTransition>)}
        </TransitionGroup>);
};
AutomationToastGroup.displayName = "AutomationToastGroup";

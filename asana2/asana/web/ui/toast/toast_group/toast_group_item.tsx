import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TxNode } from "asana/web/services/localization/localization_service";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { InaccessibleHoverAnchor, Side, Align, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TypographyPresentation } from "asana/web/ui/typography/presentation/typography_presentation";
import { cx } from "asana/web/ui/util/class_names";
import * as React from "react";
export interface ToastGroupItemProps extends React.HTMLAttributes<HTMLLIElement> {
    itemText: TxNode;
    tooltipContent: React.ReactNode;
    className?: string;
    services: UiServiceSet;
    logEvent?: LunaUiEvent;
}
export const ToastGroupItem: React.FC<ToastGroupItemProps> = ({ className, itemText, tooltipContent, services, logEvent, ...domProps }) => {
    const listItemRef = React.useRef<HTMLLIElement>(null);
    React.useEffect(() => {
        const formattedLogEvent = {
            ...(logEvent ?? new LunaUiEvent()),
            location: "AutomationProgressPopup",
        };
        services.logger.buildAndLogNonUserActionEvent({
            ...formattedLogEvent,
            action: "PopupShown",
        });
    }, []);
    return (<InaccessibleHoverAnchor layer={<Tooltip services={services}>{tooltipContent}</Tooltip>} side={Side.Right} align={Align.Middle} services={services} anchorRef={listItemRef}>
            <li className={withHighlightSol(cx("ToastGroupItem", className))} {...domProps} ref={listItemRef}>
                <HStack align="center" gap="spacing-8">
                    <TypographyPresentation as="div" overflow="truncate" color="weak" size="medium">
                        {itemText}
                    </TypographyPresentation>
                </HStack>
            </li>
        </InaccessibleHoverAnchor>);
};
ToastGroupItem.displayName = "ToastGroupItem";

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ModalVerticalTabPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    isSelected: boolean;
    label: string;
    services: UiServiceSet;
}
export const ModalVerticalTabPresentation: React.ForwardRefComponent<HTMLDivElement, ModalVerticalTabPresentationProps> = React.forwardRef<HTMLDivElement, ModalVerticalTabPresentationProps>(({ className, isSelected, label, services, ...domProps }, ref) => {
    return (<HStack align="center" className={withHighlightSol(cx({
            "ModalVerticalTabPresentation--isSelected": isSelected,
        }, "ModalVerticalTabPresentation", className), {
            type: "buildingBlock",
        })} ref={ref} {...domProps}>
                <InlineText className="ModalVerticalTabPresentation-label" fontWeight="medium" overflow="truncate">
                    {label}
                </InlineText>
            </HStack>);
});
ModalVerticalTabPresentation.displayName = "ModalVerticalTabPresentation";

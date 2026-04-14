import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SelectHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    id: string;
    label: string;
}
export const SelectHeader: React.FC<SelectHeaderProps> = ({ className, id, label, services, ...domProps }) => {
    return (<div className={withHighlightSol(cx("SelectHeader", className), { type: "core" })} id={id} {...domProps}>
            <InlineText size="small" color="weak" fontWeight="medium" overflow="truncate">
                {label}
            </InlineText>
        </div>);
};
SelectHeader.displayName = "SelectHeader";

import { SelectItemThemeablePresentation, type SelectItemThemeablePresentationProps, } from "asana/web/ui/forms/selects/presentation/select_item_themeable_presentation";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SingleSelectItemPresentationProps extends Omit<SelectItemThemeablePresentationProps, "leftIcon"> {
    isSelected: boolean;
}
export const SingleSelectItemPresentation: React.ForwardRefComponent<HTMLDivElement, SingleSelectItemPresentationProps> = React.forwardRef<HTMLDivElement, SingleSelectItemPresentationProps>(({ className, services, children, isSelected, ...restProps }, ref) => {
    return (<SelectItemThemeablePresentation {...restProps} className={withHighlightSol(cx("SingleSelectItemPresentation", className), {
            type: "buildingBlock",
        })} leftIcon={isSelected ? <CheckMiniIcon /> : null} services={services} ref={ref}>
                {children}
            </SelectItemThemeablePresentation>);
});
SingleSelectItemPresentation.displayName = "SingleSelectItemPresentation";

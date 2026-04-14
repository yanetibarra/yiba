import { VisualOnlyCheckbox } from "asana/web/ui/forms/checkable_inputs/visual_only_checkbox";
import { SelectItemThemeablePresentation, type SelectItemThemeablePresentationProps, } from "asana/web/ui/forms/selects/presentation/select_item_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface MultiSelectItemPresentationProps extends Omit<SelectItemThemeablePresentationProps, "leftIcon"> {
    isChecked: boolean;
}
export const MultiSelectItemPresentation: React.ForwardRefComponent<HTMLDivElement, MultiSelectItemPresentationProps> = React.forwardRef<HTMLDivElement, MultiSelectItemPresentationProps>(({ className, services, children, isChecked, isDisabled, ...restProps }, ref) => {
    return (<SelectItemThemeablePresentation {...restProps} className={withHighlightSol(cx("MultiSelectItemPresentation", className), {
            type: "buildingBlock",
        })} isDisabled={isDisabled} leftIcon={<VisualOnlyCheckbox checked={isChecked} disabled={isDisabled} services={services}/>} services={services} ref={ref}>
                {children}
            </SelectItemThemeablePresentation>);
});
MultiSelectItemPresentation.displayName = "MultiSelectItemPresentation";

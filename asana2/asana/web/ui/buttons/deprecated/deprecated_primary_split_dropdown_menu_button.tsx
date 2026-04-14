import { type ThemeableButtonProps, ThemeableButton, } from "asana/web/ui/buttons/presentation/themeable_button";
import { type DropdownMenuButtonItemElement, DeprecatedDropdownMenuButton, } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown_menu_button";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { SHORT_SHOW_DELAY_MS, TooltipAnchor, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DeprecatedPrimarySplitDropdownMenuButtonSize = "medium" | "large";
export interface DeprecatedPrimarySplitDropdownMenuButtonProps extends Omit<ThemeableButtonProps, "rightIcon"> {
    size?: DeprecatedPrimarySplitDropdownMenuButtonSize;
    dropdownButtonAriaLabel: string;
    onDropdownOpen?: () => void;
    onDropdownClose?: () => void;
    menuItems: DropdownMenuButtonItemElement[];
}
export const DeprecatedPrimarySplitDropdownMenuButton: React.FC<DeprecatedPrimarySplitDropdownMenuButtonProps> = props => {
    return (<div className={withHighlightSol(cx({ "DeprecatedPrimarySplitDropdownMenuButton--isDisabled": !!props.isDisabled }, "DeprecatedPrimarySplitDropdownMenuButton", props.className), { type: "deprecated" })}>
            <ThemeableButton {...props} className="DeprecatedPrimarySplitDropdownMenuButton-leftButton"/>
            <TooltipAnchor services={props.services} layer={<Tooltip services={props.services}>{props.dropdownButtonAriaLabel}</Tooltip>} delayShowMs={SHORT_SHOW_DELAY_MS} type="label">
                <DeprecatedDropdownMenuButton button={<ThemeableButton className="DeprecatedPrimarySplitDropdownMenuButton-rightButton" icon={<ChevronDownMiniIcon />} isDisabled={props.isDisabled} size={props.size} services={props.services}>
                            {null}
                        </ThemeableButton>} menuItems={props.menuItems} onDropdownOpen={props.onDropdownOpen} onDropdownClose={props.onDropdownClose} services={props.services}/>
            </TooltipAnchor>
        </div>);
};
DeprecatedPrimarySplitDropdownMenuButton.displayName = "DeprecatedPrimarySplitDropdownMenuButton";

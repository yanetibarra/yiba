import { PremiumSmallIcon } from "asana/web/ui/icons/premium_small_icon";
import { type MenuItemProps, MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PremiumIconMenuItemProps extends MenuItemProps {
}
export const PremiumIconMenuItem: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<PremiumIconMenuItemProps>> = React.forwardRef<HTMLDivElement, React.PropsWithChildren<PremiumIconMenuItemProps>>(({ className, onItemSelect, leftIcon, children, services, parentFileName, ...otherProps }, ref) => {
    return (<MenuItem {...otherProps} ref={ref} onItemSelect={onItemSelect} className={withHighlightSol(cx("PremiumIconMenuItem", className), { type: "core" })} leftIcon={leftIcon} rightIcon={<PremiumSmallIcon className="PremiumIconMenuItem-premiumIcon"/>} services={services} parentFileName={`PremiumIconMenuItem-${parentFileName}`}>
                {children}
            </MenuItem>);
});
PremiumIconMenuItem.displayName = "PremiumIconMenuItem";

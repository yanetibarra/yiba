import { type BaseIconProps, BaseIcon } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface NavIconProps extends BaseIconProps {
    kind?: NavIconKind;
}
export type NavIconKind = "nav";
export type NavIconType = React.FC<NavIconProps>;
const VIEW_BOX = "0 0 40 40";
export function defineNavIcon(iconClassName: string, path: string): NavIconType {
    const NavIcon: NavIconType = React.memo(({ ariaLabel, className, ...domProps }) => (<BaseIcon data-testid={iconClassName} {...domProps} className={withHighlightSol(cx("NavIcon", className, iconClassName))} viewBox={VIEW_BOX} ariaLabel={ariaLabel}>
            <path d={path}/>
        </BaseIcon>));
    NavIcon.displayName = iconClassName;
    return NavIcon;
}

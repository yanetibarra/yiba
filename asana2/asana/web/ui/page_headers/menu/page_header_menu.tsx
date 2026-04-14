import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuAnchor, type MenuAnchorButtonProps, type MenuAnchorProps, } from "asana/web/ui/menus/util/menu_anchor";
import { PageHeaderMenuButton, type PageHeaderMenuButtonProps, } from "asana/web/ui/page_headers/menu_button/page_header_menu_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderMenuProps {
    className?: string;
    children: React.ReactElement<{}> | React.ReactElement<{}>[];
    buttonWrapper?: (button: React.ReactElement<PageHeaderMenuButtonProps>) => React.ReactElement<{}>;
    services: UiServiceSet;
    onDropdownOpen?: MenuAnchorProps["onDropdownOpen"];
    onDropdownClose?: MenuAnchorProps["onDropdownClose"];
}
export const PageHeaderMenu: React.FC<PageHeaderMenuProps> = pureComponent(({ className, services, children, onDropdownOpen, onDropdownClose, buttonWrapper }) => {
    const renderButton = (buttonProps: MenuAnchorButtonProps): React.ReactElement<{}> => {
        const button: React.ReactElement<PageHeaderMenuButtonProps> = (<PageHeaderMenuButton {...buttonProps} isExpanded={buttonProps["aria-expanded"]} services={services}/>);
        return buttonWrapper ? buttonWrapper(button) : button;
    };
    return (<MenuAnchor renderButton={buttonProps => renderButton(buttonProps)} renderMenu={menuProps => (<Menu {...menuProps} className={withHighlightSol(cx(className, "PageHeaderMenu-menu"), {
                type: "core",
            })} services={services}>
                        {children}
                    </Menu>)} services={services} onDropdownOpen={onDropdownOpen} onDropdownClose={onDropdownClose}/>);
});
PageHeaderMenu.displayName = "PageHeaderMenu";

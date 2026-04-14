import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type DeprecatedMenuItemBaseItemProps, DeprecatedMenuItemBase, } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item_base";
import { CheckIcon } from "asana/web/ui/icons/check_icon";
import cx from "asana/web/ui/util/class_names";
import { isSafeExternalLink } from "asana/web/util/url_helpers/url_helpers";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export { MenuItemSize } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
export const MediumHeight = 36;
export const LargeHeight = 48;
export type MenuItemItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface DeprecatedMenuItemProps extends DeprecatedMenuItemBaseItemProps {
    href?: string;
    opensInNewWindow?: boolean;
    isExternalLink?: boolean;
    label: React.ReactNode;
    itemIcon?: MenuItemItemIcon;
    title?: string;
    services: UiServiceSet;
}
export class DeprecatedMenuItem extends PureComponent<DeprecatedMenuItemProps, {}> {
    static readonly displayName = "DeprecatedMenuItem";
    render(): React.ReactNode {
        if (this.props.isExternalLink && !isSafeExternalLink(this.props.href!)) {
            throw new Error("Href must be a safe link if isExternalLink is true.");
        }
        return (<DeprecatedMenuItemBase<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement> {...this.props} elementType="a" elementProps={{
                target: this.props.opensInNewWindow ? "_blank" : undefined,
                href: this.props.href,
                rel: this.props.isExternalLink ? "nofollow noreferrer" : undefined,
            }}>
                {renderMenuItemContent(this.props)}
            </DeprecatedMenuItemBase>);
    }
}
export const renderMenuItemContent = ({ isSelected, isDisabled, itemIcon, label, title, services, }: DeprecatedMenuItemProps): JSX.Element => {
    return (<>
            {isSelected ? <CheckIcon className="DeprecatedMenuItem-selectedIcon"/> : null}
            {itemIcon
            ? React.cloneElement(itemIcon, {
                className: cx({
                    "DeprecatedMenuItem-itemIcon": true,
                    "is-disabled": !!isDisabled,
                }, itemIcon.props.className),
            })
            : null}
            <span className="DeprecatedMenuItem-label" title={title}>
                {label}
            </span>
        </>);
};

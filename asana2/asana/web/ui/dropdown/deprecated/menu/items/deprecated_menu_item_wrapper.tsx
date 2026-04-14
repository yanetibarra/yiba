import type { DeprecatedMenuItemProps, MenuItemElement, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export type DeprecatedMenuItemWrapperProps = DeprecatedMenuItemProps & {
    renderMenuItem: (itemProps: DeprecatedMenuItemProps) => React.ReactNode;
};
export class DeprecatedMenuItemWrapper extends PureComponent<DeprecatedMenuItemWrapperProps, {}> {
    static readonly displayName = "DeprecatedMenuItemWrapper";
    render(): React.ReactNode {
        const { renderMenuItem, ...itemProps } = this.props;
        return renderMenuItem(itemProps);
    }
}
type RequiredPreservingUndefined<T> = {
    [K in keyof T & keyof any]: T[K];
};
export function deprecatedWrapMenuItem(menuItem: MenuItemElement, wrap: (menuItem: MenuItemElement) => React.ReactNode): JSX.Element {
    const menuItemProps: RequiredPreservingUndefined<DeprecatedMenuItemProps> = {
        isSelected: menuItem.props.isSelected,
        isHighlightedItem: menuItem.props.isHighlightedItem,
        itemSize: menuItem.props.itemSize,
        onMenuHide: menuItem.props.onMenuHide,
        onItemHighlight: menuItem.props.onItemHighlight,
        className: menuItem.props.className,
        onItemSelect: menuItem.props.onItemSelect,
        onClick: menuItem.props.onClick,
        menuItemStyle: menuItem.props.menuItemStyle,
    };
    return (<DeprecatedMenuItemWrapper renderMenuItem={itemProps => wrap(React.cloneElement(menuItem, itemProps))} {...menuItemProps} key={menuItem.key ?? undefined}/>);
}

import { type DeprecatedMenuItemProps, MenuItemSize, MenuStyle, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export { MenuItemSize } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
export interface DeprecatedStaticMenuItemBaseItemProps extends DeprecatedMenuItemProps {
    id?: string;
    isDisabled?: boolean;
    isDangerous?: boolean;
}
export interface DeprecatedStaticMenuItemBaseProps<P extends React.HTMLAttributes<T>, T extends HTMLElement> extends DeprecatedStaticMenuItemBaseItemProps {
    children?: React.ReactNode;
    elementProps?: (React.ClassAttributes<T> & P) | null;
    elementType: keyof React.ReactHTML;
    onMouseDown?: React.MouseEventHandler;
    onMouseEnter?: React.MouseEventHandler;
}
export class DeprecatedStaticMenuItemBase<P extends React.HTMLAttributes<T>, T extends HTMLElement> extends PureComponent<DeprecatedStaticMenuItemBaseProps<P, T>, {}> {
    static readonly displayName = "DeprecatedStaticMenuItemBase";
    render(): React.ReactNode {
        const props = this.props;
        if (props.itemSize === null || props.itemSize === undefined) {
            throw new Error("DeprecatedStaticMenuItemBase: `props.itemSize` is null or undefined. " +
                "`DeprecatedStaticMenuItemBase`s must be direct children of `Menu`, " +
                "or have `Menu.ItemProps` explicitly forwarded to them.");
        }
        const maybeStyleClassName = this.props.menuItemStyle !== undefined
            ? `DeprecatedStaticMenuItemBase--${MenuStyle[this.props.menuItemStyle!]!.toLowerCase()}`
            : "";
        return React.createElement<React.HTMLAttributes<HTMLElement> & {
            "data-testid": string;
        }, HTMLElement>(props.elementType, {
            id: props.id,
            "data-testid": "static-menu-item-base",
            className: withHighlightSol(cx({
                "DeprecatedStaticMenuItemBase-button": true,
                "is-highlighted": !!props.isHighlightedItem,
                "DeprecatedStaticMenuItemBase--disabled": !!props.isDisabled,
                "DeprecatedStaticMenuItemBase--dangerous": !!props.isDangerous,
            }, "DeprecatedStaticMenuItemBase--" +
                MenuItemSize[props.itemSize!]!.toLowerCase(), maybeStyleClassName, props.className), { type: "deprecated" }),
            onClick: props.onClick,
            onMouseDown: props.onMouseDown,
            onMouseEnter: props.onMouseEnter,
            ...props.elementProps,
        }, props.children);
    }
}

import type { DeprecatedMenuItemProps } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { DeprecatedStaticMenuItemBase } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_static_menu_item_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export { MenuItemSize as DeprecatedMenuItemSize } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
export interface DeprecatedMenuItemBaseItemProps extends DeprecatedMenuItemProps {
    id?: string;
    isDisabled?: boolean;
    isDangerous?: boolean;
    onMouseEnter?: React.MouseEventHandler;
    preventMenuHideOnClick?: boolean;
}
export interface DeprecatedMenuItemBaseProps<P extends React.HTMLAttributes<T>, T extends HTMLElement> extends DeprecatedMenuItemBaseItemProps {
    children?: React.ReactNode;
    elementProps?: (React.ClassAttributes<T> & P) | null;
    elementType: keyof React.ReactHTML;
}
export class DeprecatedMenuItemBase<P extends React.HTMLAttributes<T>, T extends HTMLElement> extends PureComponent<DeprecatedMenuItemBaseProps<P, T>, {}> {
    static readonly displayName = "DeprecatedMenuItemBase";
    render(): React.ReactNode {
        const props = this.props;
        if (props.itemSize === null || props.itemSize === undefined) {
            throw new Error("DeprecatedMenuItemBase: `props.itemSize` is null or undefined. " +
                "`DeprecatedMenuItemBase`s must be direct children of `Menu`, " +
                "or have `Menu.ItemProps` explicitly forwarded to them.");
        }
        return (<DeprecatedStaticMenuItemBase<P, T> {...props} className={withHighlightSol(cx("DeprecatedMenuItemBase", props.className), {
                type: "deprecated",
            })} elementProps={props.elementProps} elementType={props.elementType} isDisabled={props.isDisabled} isDangerous={props.isDangerous} isHighlightedItem={props.isHighlightedItem} onClick={() => {
                if (props.onClick && !props.isDisabled) {
                    props.onClick();
                    if (!props.preventMenuHideOnClick) {
                        props.onMenuHide!();
                    }
                }
                else if (props.onItemSelect && !props.isDisabled) {
                    props.onItemSelect();
                    if (!props.preventMenuHideOnClick) {
                        props.onMenuHide!();
                    }
                }
            }} onMouseDown={event => event.preventDefault()} onMouseEnter={event => {
                if (!props.isDisabled) {
                    props.onItemHighlight!();
                    if (props.onMouseEnter) {
                        props.onMouseEnter(event);
                    }
                }
            }}>
                {props.children}
            </DeprecatedStaticMenuItemBase>);
    }
}

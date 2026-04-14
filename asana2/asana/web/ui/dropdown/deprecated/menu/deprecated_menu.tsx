import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface DeprecatedMenuItemProps {
    isSelected?: boolean;
    isHighlightedItem?: boolean;
    itemSize?: MenuItemSize;
    onMenuHide?: () => any;
    onItemHighlight?: () => any;
    className?: string;
    onItemSelect?: () => void;
    onClick?: () => void;
    menuItemStyle?: MenuStyle;
}
export type MenuScrollVerticalAlignment = "start" | "center" | "end" | "nearest";
export type MenuItemElement = React.ReactElement<DeprecatedMenuItemProps>;
export enum MenuItemSize {
    Medium,
    Large,
    Flexible
}
export enum MenuStyle {
    Default,
    Select
}
export interface DeprecatedMenuProps {
    autoHighlight?: boolean;
    className?: string;
    itemSize?: MenuItemSize;
    menuItems: MenuItemElement[];
    menuStyle?: MenuStyle;
    alignmentOnMenuOpen?: MenuScrollVerticalAlignment;
    onComponentMount?: () => any;
    onHide: () => any;
    services: CoreServiceSet;
}
export interface MenuState {
    highlightedIndex: number;
}
export interface IMenu {
    highlightPrevious: () => void;
    highlightNext: () => void;
    selectHighlighted: () => void;
}
export class DeprecatedMenu extends PureComponent<DeprecatedMenuProps, MenuState> implements IMenu {
    static readonly displayName = "DeprecatedMenu";
    state: MenuState = {
        highlightedIndex: this._initialHighlightedIndex(),
    };
    private _highlightedItemRefs: React.RefObject<HTMLDivElement>[] = [];
    componentDidMount(): void {
        if (this.props.onComponentMount) {
            this.props.onComponentMount();
        }
        if (this.props.autoHighlight) {
            this.highlightItem(this.state.highlightedIndex, this.props.alignmentOnMenuOpen);
        }
    }
    render(): React.ReactNode {
        this._highlightedItemRefs = this.props.menuItems.map(menuItem => {
            return React.createRef<HTMLDivElement>();
        });
        return (<div className={withHighlightSol(cx("DeprecatedMenu", this.props.className), {
                type: "deprecated",
            })}>
                {...this.props.menuItems.map(this._renderMenuItem, this)}
            </div>);
    }
    highlightPrevious(): void {
        if (this.state.highlightedIndex > 0) {
            this._updateHighlightedItem({
                index: this.state.highlightedIndex - 1,
                alignment: "nearest",
            });
        }
        else {
            this._updateHighlightedItem({
                index: this.props.menuItems.length - 1,
                alignment: "nearest",
            });
        }
    }
    highlightNext(): void {
        if (this.state.highlightedIndex < this.props.menuItems.length - 1) {
            this._updateHighlightedItem({
                index: this.state.highlightedIndex + 1,
                alignment: "nearest",
            });
        }
        else {
            this._updateHighlightedItem({ index: 0, alignment: "nearest" });
        }
    }
    selectHighlighted(): void {
        const highlightedItem = this.props.menuItems[this.state.highlightedIndex];
        if (highlightedItem) {
            if (highlightedItem.props.onItemSelect) {
                highlightedItem.props.onItemSelect();
            }
            else if (highlightedItem.props.onClick) {
                highlightedItem.props.onClick();
            }
            this.props.onHide();
        }
    }
    highlightItem(index: number, alignment: MenuScrollVerticalAlignment = "start"): void {
        this._updateHighlightedItem({ index, alignment });
    }
    private _initialHighlightedIndex() {
        if (this.props.autoHighlight) {
            const menuItems = this.props.menuItems;
            const index = menuItems.findIndex(menuItem => {
                if (menuItem) {
                    return menuItem.props.isSelected;
                }
                else {
                    return false;
                }
            });
            return index;
        }
        else {
            return -1;
        }
    }
    private _updateHighlightedItem = (attrs: {
        index: number;
        alignment: MenuScrollVerticalAlignment;
    }): void => {
        if (attrs.index === -1) {
            return;
        }
        this.setState({
            highlightedIndex: attrs.index,
        });
        const node = this._highlightedItemRefs[attrs.index]?.current;
        if (!node || !node.scrollIntoView) {
            return;
        }
        node.scrollIntoView({ block: attrs.alignment });
    };
    private _renderMenuItem(menuItem: MenuItemElement, i: number) {
        if (!menuItem) {
            return null;
        }
        const { itemSize = MenuItemSize.Medium, menuStyle = MenuStyle.Default } = this.props;
        return (<div key={menuItem.key || i} ref={this._highlightedItemRefs[i]}>
                {React.cloneElement(menuItem, {
                isHighlightedItem: this.state.highlightedIndex === i,
                itemSize: menuItem.props.itemSize || itemSize,
                menuItemStyle: menuItem.props.menuItemStyle ?? menuStyle,
                onMenuHide: this.props.onHide,
                className: cx(menuItem.props.className, "DeprecatedMenu-menuItem"),
                onItemHighlight: () => this.setState({
                    highlightedIndex: i,
                }),
                services: this.props.services,
            } as DeprecatedMenuItemProps)}
            </div>);
    }
}

import { DeprecatedDropdownButton, Align, Side, } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown_button";
import * as DropdownMenuButtonCore from "asana/web/ui/dropdown/deprecated/dropdown_menu_button_core";
import { type MenuItemElement, MenuItemSize, MenuStyle, DeprecatedMenu, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export type DropdownMenuButtonItemElement = MenuItemElement;
export { Side, Align } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown_button";
export { MenuStyle } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
export type { ButtonProps, MenuScrollVerticalAlignment, } from "asana/web/ui/dropdown/deprecated/dropdown_menu_button_core";
export interface DeprecatedDropdownMenuButtonProps extends DropdownMenuButtonCore.CoreProps {
    menuItems: DropdownMenuButtonItemElement[];
    customizeDropdownContents?: (menu: React.ReactElement) => React.ReactElement;
    isDropdownVisibleOnFirstRender?: boolean;
}
export class DeprecatedDropdownMenuButton extends PureComponent<DeprecatedDropdownMenuButtonProps, {}> {
    static readonly displayName = "DeprecatedDropdownMenuButton";
    private _dropdownButton!: DeprecatedDropdownButton;
    private _menu!: DeprecatedMenu;
    showDropdown(): void {
        this._dropdownButton.showDropdown();
    }
    hideDropdown = (): void => {
        this._dropdownButton.hideDropdown();
    };
    render(): React.ReactNode {
        const menu = (<DeprecatedMenu menuItems={this.props.menuItems} autoHighlight alignmentOnMenuOpen={this.props.alignmentOnMenuOpen} className={cx("DeprecatedDropdownMenuButton-menu", this.props.menuClassName)} itemSize={this.props.itemSize ?? MenuItemSize.Medium} menuStyle={this.props.menuStyle ?? MenuStyle.Default} onHide={() => this._dropdownButton.hideDropdown()} ref={(c: DeprecatedMenu) => {
                this._menu = c;
            }} services={this.props.services}/>);
        return (<DeprecatedDropdownButton ref={(c: DeprecatedDropdownButton) => {
                this._dropdownButton = c;
            }} button={React.cloneElement(this.props.button, {
                className: withHighlightSol(this.props.button.props.className, {
                    type: "deprecated",
                }),
                onKeyDown: this._handleKeyDown,
            } as DropdownMenuButtonCore.ButtonProps)} className={this.props.className} dropdownClassName={cx(this.props.dropdownClassName)} dropdownContents={this.props.customizeDropdownContents?.(menu) ?? menu} isDropdownVisibleOnFirstRender={this.props.isDropdownVisibleOnFirstRender} layerAlign={this.props.layerAlign ?? Align.Start} layerSide={this.props.layerSide ?? Side.Below} onDropdownOpen={this.props.onDropdownOpen} onDropdownClose={this.props.onDropdownClose} logEvent={this.props.logEvent} services={this.props.services}/>);
    }
    isDropdownVisible = (): boolean => {
        return this._dropdownButton.isDropdownVisible();
    };
    highlightItem = (index: number, alignment: DropdownMenuButtonCore.MenuScrollVerticalAlignment = "start"): void => {
        return DropdownMenuButtonCore.highlightItem(index, this._dropdownButton, this._menu, alignment);
    };
    private _handleKeyDown = (event: React.KeyboardEvent) => {
        DropdownMenuButtonCore.handleKeyboardShortcuts(event, this._dropdownButton, this._menu);
        if (this.props.button.props.onKeyDown) {
            this.props.button.props.onKeyDown(event);
        }
    };
}

import * as DropdownSpec from "asana/web/logging/specs/base_component/dropdown_spec";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ButtonPropTypes from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type DropdownMenuButtonItemElement, DeprecatedDropdownMenuButton, MenuStyle, } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown_menu_button";
import { type MenuItemItemIcon, DeprecatedMenuItem, MenuItemSize, renderMenuItemContent, } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item";
import { DeprecatedMenuItemWithDescription } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item_with_description";
import { deprecatedWrapMenuItem } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item_wrapper";
import { DeprecatedSectionLabel } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_section_label";
import { DeprecatedSeparator } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_separator";
import { type FormElementButtonStyle, type FormElementButtonSize, FormElementButton, } from "asana/web/ui/forms/form_element_button";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { InaccessibleHoverAnchor, Side, Align, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import cx from "asana/web/ui/util/class_names";
import { KeyCode } from "asana/web/util/event_helpers/index";
import PureComponent from "luna/web/framework/pure_component";
import * as Lists from "luna/web/tsutil/lists";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export type { FormElementButtonStyle, FormElementButtonSize, } from "asana/web/ui/forms/form_element_button";
export type ButtonSelectItemIcon = MenuItemItemIcon;
export interface ButtonSelectOption<T extends number | string = string> {
    isSectionLabel?: false;
    className?: string;
    itemIcon?: ButtonSelectItemIcon;
    value: T;
    isDisabled?: boolean;
    tooltipText?: string;
    label: React.ReactNode;
    labelTitle?: string;
    description?: string;
    typeToRefineText?: string;
    labelForAnchor?: React.ReactNode | null;
}
export interface ButtonSelectLabel {
    isSectionLabel: true;
    className?: string;
    itemIcon?: ButtonSelectItemIcon;
    label: string;
}
export type ButtonSelectItem<T extends number | string = string> = ButtonSelectOption<T> | ButtonSelectLabel | "separator";
export interface ButtonSelectProps<T extends number | string = string> {
    id?: string;
    className?: string;
    buttonStyle?: FormElementButtonStyle;
    buttonSize?: FormElementButtonSize;
    layerAlign?: Align;
    layerSide?: Side;
    onChange?: (value: T | null) => any;
    items: ButtonSelectItem<T>[];
    menuItemSize?: MenuItemSize;
    tabIndex?: ButtonPropTypes.TabIndex;
    value: T;
    isDisabled?: boolean;
    invalid?: boolean;
    onMenuToggle?: (isVisible: boolean) => void;
    onBlur?: (event: React.FocusEvent) => void;
    unrecognizedOptionDefault?: ButtonSelectOption<T>;
    services: UiServiceSet;
    ariaDescribedby?: string;
}
export interface ButtonSelectState {
    typeToRefineText: string;
}
export class ButtonSelect<T extends number | string = string> extends PureComponent<ButtonSelectProps<T>, ButtonSelectState> {
    static readonly displayName = "ButtonSelect";
    state: ButtonSelectState = {
        typeToRefineText: "",
    };
    private _formElementButton!: ButtonPropTypes.ButtonElement;
    private _dropdownMenuButton!: DeprecatedDropdownMenuButton;
    focus(options?: FocusOptions): void {
        this._formElementButton.focus(options);
    }
    offsetTop(): number {
        return this._formElementButton.offsetTop;
    }
    showDropdown(): void {
        this._formElementButton.focus();
        this._dropdownMenuButton.showDropdown();
    }
    hideDropdown = (): void => {
        this._dropdownMenuButton.hideDropdown();
    };
    render(): React.ReactNode {
        const { buttonStyle = "secondary", menuItemSize = MenuItemSize.Medium } = this.props;
        const selectedOption = Lists.find(this.props.items, item => this._isMenuOption(item) && item.value === this.props.value) as ButtonSelectOption<T>;
        if (Maybe.isNone(selectedOption) && !this.props.unrecognizedOptionDefault) {
            this.props.services.errorNotification.panic("Provided value does not match any option in ButtonSelect", { metadata: { value: this.props.value?.toString() } });
        }
        const displayedOption = (selectedOption ?? this.props.unrecognizedOptionDefault)!;
        const button = (<FormElementButton id={this.props.id} className={withHighlightSol(cx({
                "ButtonSelect--subtle": buttonStyle === "subtle",
                "ButtonSelect--disabled": !!this.props.isDisabled,
                "ButtonSelect--invalid": !!this.props.invalid,
            }, "ButtonSelect", this.props.className), { type: "deprecated" })} tabIndex={this.props.tabIndex} isDisabled={this.props.isDisabled} aria-invalid={this.props.invalid} style={buttonStyle} size={this.props.buttonSize} onBlur={this._onBlur} onKeyDown={this._onButtonKeyDown} ref={this._formElementButtonRef} services={this.props.services} rightIcon={<ChevronDownMiniIcon className="ButtonSelect-downIcon" size="small"/>} aria-describedby={this.props.ariaDescribedby}>
                {this._renderLabel(displayedOption)}
            </FormElementButton>);
        const menuItems: DropdownMenuButtonItemElement[] = this.props.items.map(item => {
            if (item === "separator") {
                return <DeprecatedSeparator key="separator"/>;
            }
            else if (item.isSectionLabel) {
                return (<DeprecatedSectionLabel key={item.label} className={item.className} label={item.label}/>);
            }
            const menuItem = item.description !== undefined ? (<DeprecatedMenuItemWithDescription className={cx("ButtonSelect-item", item.className)} key={item.value} itemSize={menuItemSize} isDisabled={item.isDisabled} isSelected={displayedOption.value === item.value} onItemSelect={() => {
                    if (!item.isDisabled) {
                        this._onChange(item.value);
                    }
                }} label={item.label} description={item.description} services={this.props.services}/>) : (<DeprecatedMenuItem className={cx("ButtonSelect-item", item.className)} key={item.value} itemSize={menuItemSize} isDisabled={item.isDisabled} isSelected={displayedOption.value === item.value} itemIcon={item.itemIcon} title={item.labelTitle} onItemSelect={() => {
                    if (!item.isDisabled) {
                        this._onChange(item.value);
                    }
                }} label={item.label} services={this.props.services}/>);
            return item.tooltipText
                ? deprecatedWrapMenuItem(menuItem, temp => (<InaccessibleHoverAnchor anchorRef={null} side={Side.Right} layer={<Tooltip services={this.props.services} children={item.tooltipText}/>} services={this.props.services}>
                          {temp}
                      </InaccessibleHoverAnchor>))
                : menuItem;
        });
        return this.props.isDisabled ? (button) : (<DeprecatedDropdownMenuButton button={button} menuClassName={cx({
                "ButtonSelect-menu--stretchWidth": this.props.layerAlign === Align.Stretch,
            })} dropdownClassName={cx({
                "ButtonSelect-dropdownMenu": true,
                "ButtonSelect-dropdownMenu--withMediumItems": menuItemSize === MenuItemSize.Medium,
            })} layerSide={this.props.layerSide} layerAlign={this.props.layerAlign} menuItems={menuItems} menuStyle={MenuStyle.Select} onDropdownOpen={this._onDropdownOpen} onDropdownClose={this._onDropdownClose} services={this.props.services} ref={this._dropdownMenuButtonRef}/>);
    }
    private _renderLabel(option: ButtonSelectOption<T>) {
        const labelText = option.labelForAnchor ?? option.label;
        return renderMenuItemContent({
            label: labelText,
            itemIcon: option.itemIcon,
            className: option.className,
            title: option.labelTitle,
            services: this.props.services,
        });
    }
    private _onBlur = (event: React.FocusEvent) => {
        this.setState({ typeToRefineText: "" });
        if (this.props.onBlur) {
            this.props.onBlur(event);
        }
    };
    private _onDropdownOpen = () => {
        if (this.props.onMenuToggle) {
            this.props.onMenuToggle(true);
        }
    };
    private _onDropdownClose = () => {
        if (this.props.onMenuToggle) {
            this.props.onMenuToggle(false);
        }
    };
    private _onChange = (value: T | null) => {
        this.props.services.logger.runWithMetadata<DropdownSpec.DropdownEvents>({
            semanticAction: "ItemSelected",
            semanticSubAction: value,
            specId: DropdownSpec.SpecId.DropdownEvents,
        }, () => {
            if (this.props.onChange) {
                this.props.onChange(value);
            }
        });
    };
    private _checkOptionForText = (textToFind: string, option: ButtonSelectOption<T>) => {
        if (!option.isDisabled) {
            const toCheck = typeof option.label === "string" ? option.label : option.typeToRefineText;
            return toCheck && toCheck.toString().toUpperCase().startsWith(textToFind);
        }
        else {
            return false;
        }
    };
    private _findIndexAndHighlightItem = (textToFind: string) => {
        const index = this.props.items.findIndex(item => this._isMenuOption(item) && !!this._checkOptionForText(textToFind, item));
        if (index !== -1 && this._dropdownMenuButton) {
            if (this._dropdownMenuButton.isDropdownVisible()) {
                this._dropdownMenuButton.highlightItem(index);
            }
            else {
                const elementAtIndex = this.props.items[index]!;
                const value = this._isMenuOption(elementAtIndex) ? elementAtIndex.value : null;
                if (this.props.onChange) {
                    this._onChange(value);
                }
            }
            return true;
        }
        return false;
    };
    private _onButtonKeyDown = (event: React.KeyboardEvent) => {
        const keycode = event.keyCode;
        if ((keycode >= KeyCode.Zero && keycode <= KeyCode.Nine) ||
            (keycode >= KeyCode.A && keycode <= KeyCode.Z)) {
            event.stopPropagation();
            const character = String.fromCharCode(keycode).toUpperCase();
            const typeToRefineText = this.state.typeToRefineText + character;
            const foundText = this._findIndexAndHighlightItem(typeToRefineText);
            if (foundText) {
                this.setState({ typeToRefineText });
                return;
            }
            const foundCharacter = this._findIndexAndHighlightItem(character);
            if (foundCharacter) {
                this.setState({ typeToRefineText: character });
                return;
            }
            this.setState({ typeToRefineText: "" });
        }
        else if (keycode === KeyCode.ArrowUp ||
            keycode === KeyCode.ArrowDown ||
            keycode === KeyCode.Enter ||
            keycode === KeyCode.Escape ||
            keycode === KeyCode.Tab ||
            event.key === " ") {
            event.stopPropagation();
            this.setState({ typeToRefineText: "" });
        }
    };
    private _dropdownMenuButtonRef = (button: DeprecatedDropdownMenuButton) => (this._dropdownMenuButton = button);
    private _formElementButtonRef = (button: ButtonPropTypes.ButtonElement) => (this._formElementButton = button);
    private _isMenuOption = (item: ButtonSelectItem<T>): item is ButtonSelectOption<T> => item !== "separator" && !item.isSectionLabel;
}

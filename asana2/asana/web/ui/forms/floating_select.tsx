import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { InverseSubtleButton } from "asana/web/ui/buttons/inverse_subtle_button";
import { type SubtleButtonSize, SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { DeprecatedDropdownButton, Align, } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown_button";
import { type MenuItemElement, MenuStyle, DeprecatedMenu, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export { Align } from "asana/web/ui/layer_core/position/constants";
export enum FloatingSelectStyle {
    Selectable = MenuStyle.Select,
    Actionable = MenuStyle.Default
}
export type FloatingSelectSize = SubtleButtonSize;
export interface FloatingSelectProps {
    anchorClassName?: string;
    dropdownClassName?: string;
    isCompact?: boolean;
    isInverse?: boolean;
    isDisabled?: boolean;
    label: React.ReactNode;
    layerAlign?: Align;
    menuItems: MenuItemElement[];
    menuStyle?: FloatingSelectStyle;
    size?: FloatingSelectSize;
    onOpen?: () => void;
    onClose?: (isClosedByDropdownContents: boolean) => void;
    services: UiServiceSet;
    formPermissionsMenuRef?: React.RefObject<DeprecatedDropdownButton>;
}
export function renderButtonWithLabel({ children, className, isCompact, size, isInverse, isDisabled, buttonRef, services, }: {
    children: React.ReactNode;
    className?: string;
    isCompact?: boolean;
    size?: FloatingSelectSize;
    isInverse?: boolean;
    isDisabled?: boolean;
    buttonRef?: React.RefObject<ButtonElement>;
    services: UiServiceSet;
}): JSX.Element {
    const sharedProps = {
        className: withHighlightSol(cx("FloatingSelect", className), { type: "deprecated" }),
        children: <span className="FloatingSelect-label">{children}</span>,
        rightIcon: <ChevronDownMiniIcon />,
        size: size || "medium",
        isCompact,
        isDisabled,
        ref: buttonRef,
        services,
    };
    return isInverse ? <InverseSubtleButton {...sharedProps}/> : <SubtleButton {...sharedProps}/>;
}
export class FloatingSelect extends PureComponent<FloatingSelectProps, {}> {
    static readonly displayName = "FloatingSelect";
    private _dropdownButtonRef: React.RefObject<DeprecatedDropdownButton> = this.props.formPermissionsMenuRef ?? React.createRef();
    render(): React.ReactNode {
        const { menuStyle = FloatingSelectStyle.Selectable } = this.props;
        return (<DeprecatedDropdownButton ref={this._dropdownButtonRef} button={renderButtonWithLabel({
                children: this.props.label,
                className: this.props.anchorClassName,
                isInverse: this.props.isInverse,
                isCompact: this.props.isCompact,
                size: this.props.size,
                isDisabled: this.props.isDisabled,
                services: this.props.services,
            })} dropdownClassName={this.props.dropdownClassName} dropdownContents={<DeprecatedMenu menuItems={this.props.menuItems} menuStyle={menuStyle as unknown as MenuStyle} onHide={this._onMenuHide} services={this.props.services}/>} layerAlign={this.props.layerAlign ?? Align.Start} onDropdownOpen={this.props.onOpen} onDropdownClose={this.props.onClose} services={this.props.services}/>);
    }
    private _onMenuHide = () => {
        this._dropdownButtonRef.current?.hideDropdown();
    };
}

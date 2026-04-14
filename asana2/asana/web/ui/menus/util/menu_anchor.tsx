import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { FocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import { type ControlledMenuAnchorButtonProps, type ControlledMenuAnchorMenuProps, type ControlledMenuAnchorBaseProps, ControlledMenuAnchor, } from "asana/web/ui/menus/util/controlled_menu_anchor";
import { mergeProps } from "asana/web/ui/util/merge_props";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export type MenuAnchorButtonProps = ControlledMenuAnchorButtonProps;
export type MenuAnchorMenuProps = ControlledMenuAnchorMenuProps;
export interface MenuAnchorProps extends Omit<ControlledMenuAnchorBaseProps, "focusButton"> {
    services: UiServiceSet;
    renderMenu: (menuProps: MenuAnchorMenuProps) => React.ReactElement<{}>;
    renderButton: (buttonProps: MenuAnchorButtonProps) => React.ReactElement<{}>;
    onDropdownOpen?: () => void;
    onDropdownClose?: (isClosedByDropdownContents: boolean) => void;
}
export const MenuAnchor: React.FC<MenuAnchorProps> = ({ renderMenu, renderButton, onDropdownOpen, onDropdownClose, services, ...otherProps }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const focusableRef = React.useRef<HTMLElement>(null);
    const focusButton = React.useCallback(() => {
        focusableRef.current?.focus();
    }, []);
    return (<ControlledMenuAnchor isDropdownOpen={isOpen} renderButton={anchorProps => {
            const buttonProps: MenuAnchorButtonProps = mergeProps(anchorProps, {
                onClick: () => setIsOpen(!isOpen),
            });
            return (<FocusableContext providerComponentName="MenuAnchor" focusableRef={focusableRef} services={services}>
                        {renderButton(buttonProps)}
                    </FocusableContext>);
        }} renderMenu={dialogProps => {
            const menuProps: MenuAnchorMenuProps = mergeProps(dialogProps, {
                onHide: () => setIsOpen(false),
            });
            return renderMenu(menuProps);
        }} onDropdownClose={isClosedByDialogContents => {
            onDropdownClose?.(isClosedByDialogContents);
            setIsOpen(false);
        }} onDropdownOpen={() => {
            onDropdownOpen?.();
            setIsOpen(true);
        }} focusButton={focusButton} services={services} {...otherProps}/>);
};
MenuAnchor.displayName = "MenuAnchor";

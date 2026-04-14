import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { FocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import { type ControlledSelectAnchorButtonProps, type ControlledSelectAnchorSelectProps, type ControlledSelectAnchorBaseProps, ControlledSelectAnchor, } from "asana/web/ui/forms/selects/util/controlled_select_anchor";
import { mergeProps } from "asana/web/ui/util/merge_props";
import React from "react";
export { Align, Side } from "asana/web/ui/layer_core/position/constants";
export type SelectAnchorButtonProps = ControlledSelectAnchorButtonProps;
export type SelectAnchorSelectProps = ControlledSelectAnchorSelectProps;
export interface SelectAnchorProps extends Omit<ControlledSelectAnchorBaseProps, "focusButton"> {
    services: UiServiceSet;
    renderSelect: (selectProps: SelectAnchorSelectProps) => React.ReactElement<{}>;
    renderButton: (buttonProps: SelectAnchorButtonProps) => React.ReactElement<{}>;
    onDropdownOpen?: () => void;
    onDropdownClose?: (isClosedByDropdownContents: boolean) => void;
}
export const SelectAnchor: React.FC<SelectAnchorProps> = ({ renderSelect, renderButton, onDropdownOpen, onDropdownClose, services, ...otherProps }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const focusableRef = React.useRef<HTMLElement>(null);
    const focusButton = React.useCallback(() => {
        focusableRef.current?.focus();
    }, []);
    return (<ControlledSelectAnchor isDropdownOpen={isOpen} renderButton={anchorProps => {
            const buttonProps: SelectAnchorButtonProps = mergeProps(anchorProps, {
                onClick: () => setIsOpen(!isOpen),
            });
            return (<FocusableContext providerComponentName="SelectAnchor" focusableRef={focusableRef} services={services}>
                        {renderButton(buttonProps)}
                    </FocusableContext>);
        }} renderSelect={dialogProps => {
            const selectProps: SelectAnchorSelectProps = mergeProps(dialogProps, {
                onHide: () => setIsOpen(false),
            });
            return renderSelect(selectProps);
        }} onDropdownClose={isClosedByDialogContents => {
            onDropdownClose?.(isClosedByDialogContents);
            setIsOpen(false);
        }} onDropdownOpen={() => {
            onDropdownOpen?.();
            setIsOpen(true);
        }} focusButton={focusButton} services={services} {...otherProps}/>);
};
SelectAnchor.displayName = "SelectAnchor";

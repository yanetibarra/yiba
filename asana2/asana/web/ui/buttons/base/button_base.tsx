import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import type { ButtonElementName } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type CommandOptions, useCommand } from "asana/web/ui/command/command";
const defaultElement = "div" as const;
type DefaultElement = typeof defaultElement;
export interface ButtonBaseOptions<T extends ButtonElementName = DefaultElement> extends CommandOptions<T> {
    isDisabled?: boolean;
    services: UiServiceSet;
}
export type ButtonBaseProps<T extends ButtonElementName = DefaultElement> = Omit<TypesProps<ButtonBaseOptions<T>>, "ref">;
export const ButtonBase: Types<ButtonBaseOptions> = createComponent<ButtonBaseOptions>(props => {
    const buttonProps = useButtonBase(props);
    return <Base {...buttonProps}/>;
});
ButtonBase.displayName = "ButtonBase";
export const useButtonBase: TypesHook<ButtonBaseOptions> = createHook<ButtonBaseOptions>(options => {
    const { isDisabled, as = defaultElement, ...props } = options;
    return useCommand({
        as,
        disabled: isDisabled,
        focusableIfDisabled: props.tabIndex !== undefined,
        role: "button",
        ...props,
    });
});

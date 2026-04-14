import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useFocusReturnItem } from "asana/web/ui/a11y/focus_return/focus_return_item";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { useFocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { KeyCode } from "asana/web/util/event_helpers/index";
import React from "react";
export interface CommandOptions<T extends TypesAs = "div"> extends TypesOptions<T> {
    clickOnEnter?: boolean;
    clickOnSpace?: boolean;
    disabled?: boolean;
    focusableIfDisabled?: boolean;
    services: UiServiceSet;
}
export const useCommand: TypesHook<CommandOptions> = createHook<CommandOptions>(options => {
    const { clickOnEnter = true, clickOnSpace = true, focusableIfDisabled = true, ref, services, tabIndex: tabIndexProp = 0, ...props } = options;
    const focusableContext = useFocusableContext();
    const { ref: focusReturnItemRef, ...focusReturnItemDomProps } = useFocusReturnItem() || {};
    const mergedProps = mergeProps(focusableContext?.domProps ?? {}, focusReturnItemDomProps ?? {}, props);
    const { disabled, onClick: onClickProp, onKeyDown: onKeyDownProp, ...domProps } = mergedProps;
    const shouldPreventFocus = disabled && !focusableIfDisabled;
    const tabIndex = shouldPreventFocus ? undefined : tabIndexProp;
    return {
        ...domProps,
        "aria-disabled": domProps["aria-disabled"] ?? disabled,
        onClick: event => {
            if (disabled) {
                return;
            }
            onClickProp?.(event);
        },
        onKeyDown: event => {
            if (disabled) {
                return;
            }
            onKeyDownProp?.(event);
            if (event.defaultPrevented) {
                return;
            }
            if (event.nativeEvent?.isComposing || event.keyCode === 229) {
                return;
            }
            const isEnter = event.key === "Enter" || event.keyCode === KeyCode.Enter;
            const isSpace = event.key === " " || event.keyCode === KeyCode.Spacebar;
            if ((isEnter && !clickOnEnter) || (isSpace && !clickOnSpace)) {
                if (event.target === event.currentTarget) {
                    event.preventDefault();
                }
                return;
            }
            if (isEnter || isSpace) {
                if (event.target === event.currentTarget) {
                    event.preventDefault();
                }
                onClickProp?.(event as any as React.MouseEvent<HTMLDivElement>);
            }
        },
        ref: mergeRefs([focusableContext?.focusableRef, focusReturnItemRef, ref]),
        tabIndex,
    };
});
export type CommandProps<T extends TypesAs = "div"> = TypesProps<CommandOptions<T>>;
export const Command: Types<CommandOptions> = createComponent<CommandOptions>(props => {
    const attrs = useCommand(props);
    return <Base {...attrs}/>;
});
Command.displayName = "Command";

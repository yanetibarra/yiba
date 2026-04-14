import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useFocusReturnItem } from "asana/web/ui/a11y/focus_return/focus_return_item";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesHTMLProps, TypesProps, Types, TypesHook, } from "asana/web/ui/base/types";
import { useFocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import type { SwitchStateState } from "asana/web/ui/forms/switch/switch_state";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import React from "react";
export const SwitchBase: Types<SwitchBaseOptions> = createComponent<SwitchBaseOptions>(props => {
    const htmlProps = useSwitchBase(props);
    return <Base {...htmlProps}/>;
});
SwitchBase.displayName = "SwitchBase";
type DefaultElement = "div";
export const useSwitchBase: TypesHook<SwitchBaseOptions> = createHook<SwitchBaseOptions>(({ state: { checked, setChecked }, disabled = false, services, ...props }) => {
    const focusableContext = useFocusableContext();
    const { ref: focusReturnItemRef, ...focusReturnItemDomProps } = useFocusReturnItem() || {};
    const mergedProps = mergeProps(focusableContext?.domProps ?? {}, focusReturnItemDomProps ?? {}, props);
    const { onClick: onClickProp, onKeyDown: onKeyDownProp, ...domProps } = mergedProps;
    const tabIndex = disabled ? undefined : (props.tabIndex ?? 0);
    const onClick = React.useCallback((event: React.MouseEvent<HTMLDivElement>) => {
        if (disabled) {
            return;
        }
        setChecked(!checked);
        onClickProp?.(event);
    }, [disabled, checked, setChecked, onClickProp]);
    const onKeyDown = React.useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
        if (disabled) {
            return;
        }
        onKeyDownProp?.(event);
        if (event.nativeEvent.isComposing || event.keyCode === 229) {
            return;
        }
        if (event.key === " ") {
            event.preventDefault();
            setChecked(!checked);
            onClickProp?.(event as any as React.MouseEvent<HTMLDivElement>);
        }
    }, [disabled, checked, setChecked, onClickProp, onKeyDownProp]);
    const attrs: TypesHTMLProps<SwitchBaseOptions> = {
        ...domProps,
        tabIndex,
        onClick,
        onKeyDown,
        role: "switch",
        "aria-checked": checked,
        "aria-disabled": disabled,
        ref: mergeRefs([props.ref, focusableContext?.focusableRef, focusReturnItemRef]),
    };
    return attrs;
});
export type SwitchBaseOptions<T extends TypesAs = DefaultElement> = TypesOptions<T> & {
    state: SwitchStateState;
    disabled?: boolean;
    services: UiServiceSet;
};
export type SwitchBaseProps<T extends TypesAs = DefaultElement> = TypesProps<SwitchBaseOptions<T>>;

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createHook } from "asana/web/ui/base/system";
import type { TypesOptions, TypesHook, TypesProps } from "asana/web/ui/base/types";
import type { UseDebounceTextInputStateState } from "asana/web/ui/forms/text_input/debounce_text_input_state";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
type DefaultElement = "input";
type ElementType = "input" | "textarea";
export type UseDebounceTextInputOptions<T extends ElementType = DefaultElement> = TypesOptions<T> & {
    services: UiServiceSet;
    state: UseDebounceTextInputStateState;
};
export type UseDebounceTextInputProps<T extends ElementType = DefaultElement> = TypesProps<UseDebounceTextInputOptions<T>>;
export type DebounceTextInputReturn<T extends ElementType = DefaultElement> = Omit<UseDebounceTextInputProps<T>, "children">;
export function useDebounceTextInput<T extends ElementType = DefaultElement>(props: UseDebounceTextInputProps<T>): DebounceTextInputReturn<T> {
    const { children: _discardChildren, ...rest } = useDebounceTextInputImpl(props as any);
    return rest as DebounceTextInputReturn<T>;
}
const useDebounceTextInputImpl: TypesHook<UseDebounceTextInputOptions> = createHook<UseDebounceTextInputOptions>(({ state, services, defaultValue: initialValue = "", value: controlledValue, onBlur: onBlurProp, onChange: onChangeProp, onFocus: onFocusProp, ...domProps }) => {
    const { setValue, setValueImmediate, commitImmediate } = state;
    const syncInitialValue = React.useRef(() => setValueImmediate(String(controlledValue ?? initialValue)));
    React.useEffect(() => {
        syncInitialValue.current();
    }, []);
    useOnValueChange(controlledValue, () => {
        const next = controlledValue === undefined ? "" : String(controlledValue);
        if (next !== state.value) {
            setValueImmediate(next);
        }
    });
    const onBlur = React.useCallback((event: React.FocusEvent<HTMLInputElement>) => {
        commitImmediate();
        onBlurProp?.(event);
    }, [commitImmediate, onBlurProp]);
    const onChange = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
        onChangeProp?.(event);
    }, [setValue, onChangeProp]);
    const onFocus = React.useCallback((event: React.FocusEvent<HTMLInputElement>) => {
        onFocusProp?.(event);
    }, [onFocusProp]);
    return React.useMemo(() => ({
        ...domProps,
        value: state.value,
        onBlur,
        onChange,
        onFocus,
    }), [onBlur, onChange, onFocus, state.value, domProps]);
});

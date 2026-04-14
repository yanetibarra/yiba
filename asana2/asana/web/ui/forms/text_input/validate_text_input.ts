import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createHook } from "asana/web/ui/base/system";
import type { TypesOptions, TypesHook, TypesProps } from "asana/web/ui/base/types";
import type { UseValidateTextInputStateState } from "asana/web/ui/forms/text_input/validate_text_input_state";
import { concatenateIds } from "asana/web/ui/util/ids";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
type DefaultElement = "input";
type ElementType = "input" | "textarea";
export type UseValidateTextInputOptions<T extends ElementType = DefaultElement> = TypesOptions<T> & {
    services: UiServiceSet;
    state: UseValidateTextInputStateState;
};
export type UseValidateTextInputProps<T extends ElementType = DefaultElement> = TypesProps<UseValidateTextInputOptions<T>>;
export type ValidateTextInputReturn<T extends ElementType = DefaultElement> = Omit<UseValidateTextInputProps<T>, "children">;
export function useValidateTextInput<T extends ElementType = DefaultElement>(props: UseValidateTextInputProps<T>): ValidateTextInputReturn<T> {
    const { children: _discardChildren, ...rest } = useValidateTextInputImpl(props as any);
    return rest as ValidateTextInputReturn<T>;
}
const useValidateTextInputImpl: TypesHook<UseValidateTextInputOptions> = createHook<UseValidateTextInputOptions>(({ state, services, value: controlledValue, onBlur: onBlurProp, onFocus: onFocusProp, onChange: onChangeProp, ...domProps }) => {
    const initialValue = React.useRef(controlledValue ?? domProps.defaultValue ?? "");
    const initialIsFocused = React.useRef(domProps.autoFocus ?? false);
    const { setValue, setIsFocused, setHasInteracted, errorId, isErrorVisible } = state;
    React.useEffect(() => {
        setValue(String(initialValue.current));
        if (initialIsFocused.current) {
            setIsFocused(true);
        }
    }, [setValue, setIsFocused]);
    useOnValueChange(controlledValue, () => {
        setValue(controlledValue === undefined ? "" : String(controlledValue));
    });
    const onBlur = React.useCallback((event: React.FocusEvent<HTMLInputElement>) => {
        setHasInteracted(true);
        setIsFocused(false);
        onBlurProp?.(event);
    }, [setHasInteracted, setIsFocused, onBlurProp]);
    const onChange = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setHasInteracted(true);
        setValue(event.target.value);
        onChangeProp?.(event);
    }, [setHasInteracted, setValue, onChangeProp]);
    const onFocus = React.useCallback((event: React.FocusEvent<HTMLInputElement>) => {
        setIsFocused(true);
        onFocusProp?.(event);
    }, [setIsFocused, onFocusProp]);
    const ariaDescribedByProp = domProps["aria-describedby"];
    const ariaDescribedby = React.useMemo(() => {
        if (isErrorVisible &&
            ariaDescribedByProp &&
            !ariaDescribedByProp.split(/\s+/).includes(errorId)) {
            return concatenateIds(ariaDescribedByProp, errorId);
        }
        else if (isErrorVisible && !ariaDescribedByProp) {
            return errorId;
        }
        return ariaDescribedByProp;
    }, [ariaDescribedByProp, isErrorVisible, errorId]);
    return React.useMemo(() => ({
        ...domProps,
        value: controlledValue,
        onBlur,
        onChange,
        onFocus,
        "aria-describedby": ariaDescribedby,
    }), [domProps, ariaDescribedby, onBlur, onChange, onFocus, controlledValue]);
});

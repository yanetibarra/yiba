import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
export interface UseValidateTextInputStateProps {
    validate: (value: string) => boolean;
    shouldShowErrorMessageBeforeInteraction?: boolean;
    shouldShowErrorMessageWhenFocused?: boolean;
    services: UiServiceSet;
    errorId: string;
}
export interface UseValidateTextInputStateState {
    value: string;
    setValue: (value: string) => void;
    isValid: boolean;
    isFocused: boolean;
    hasInteracted: boolean;
    isErrorVisible: boolean;
    errorId: string;
    setIsFocused: (isFocused: boolean) => void;
    setHasInteracted: (hasInteracted: boolean) => void;
}
export const useValidateTextInputState = ({ validate, shouldShowErrorMessageBeforeInteraction = false, shouldShowErrorMessageWhenFocused = false, errorId, }: UseValidateTextInputStateProps): UseValidateTextInputStateState => {
    const [hasInteracted, setHasInteracted] = React.useState<boolean>(false);
    const [isFocused, setIsFocused] = React.useState<boolean>(false);
    const [value, setValue] = React.useState<string>("");
    const [isValid, setIsValid] = React.useState<boolean>(() => validate(""));
    useOnValueChange(value, () => {
        setIsValid(validate(value));
    });
    const isErrorVisible = React.useMemo(() => {
        if (!shouldShowErrorMessageWhenFocused && isFocused) {
            return false;
        }
        return (shouldShowErrorMessageBeforeInteraction || hasInteracted) && !isValid;
    }, [
        shouldShowErrorMessageWhenFocused,
        shouldShowErrorMessageBeforeInteraction,
        hasInteracted,
        isFocused,
        isValid,
    ]);
    return React.useMemo(() => ({
        value,
        setValue,
        isValid,
        isErrorVisible,
        isFocused,
        hasInteracted,
        errorId,
        setIsFocused,
        setHasInteracted,
    }), [
        value,
        setValue,
        isValid,
        isErrorVisible,
        isFocused,
        hasInteracted,
        errorId,
        setIsFocused,
        setHasInteracted,
    ]);
};

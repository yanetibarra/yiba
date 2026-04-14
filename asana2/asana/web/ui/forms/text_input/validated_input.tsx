import { ErrorText } from "asana/web/ui/forms/error_text";
import { HelperText } from "asana/web/ui/forms/helper_text";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface ValidatedInputInputProps {
    invalid: boolean;
    onChange: (value: any) => void;
    onBlur: React.FocusEventHandler;
    onFocus: React.FocusEventHandler;
    onKeyDown: React.KeyboardEventHandler;
    "aria-describedby"?: string;
}
export interface ValidatedInputProps {
    autoFocus?: boolean;
    className?: string;
    errorMessage?: React.ReactNode;
    helperMessage?: React.ReactNode;
    shouldShowErrorMessageBeforeInteraction?: boolean;
    shouldShowErrorMessageWhenFocused?: boolean;
    renderInput: (props: ValidatedInputInputProps) => React.ReactElement<{}>;
    onChange?: (value: any) => void;
    onBlur?: React.FocusEventHandler;
    onFocus?: React.FocusEventHandler;
    onKeyDown?: React.KeyboardEventHandler;
}
export const ValidatedInput: React.FC<ValidatedInputProps> = pureComponent(props => {
    const helperTextId = React.useId();
    const [userHasInteracted, setUserHasInteracted] = React.useState<boolean>(false);
    const [isFocused, setIsFocused] = React.useState<boolean>(!!props.autoFocus);
    const shouldShowErrorMessage = () => {
        if (!props.shouldShowErrorMessageWhenFocused && isFocused) {
            return false;
        }
        return ((props.shouldShowErrorMessageBeforeInteraction || userHasInteracted) &&
            !!props.errorMessage);
    };
    const renderMessage = () => {
        const className = "ValidatedInput-message";
        if (shouldShowErrorMessage()) {
            return <ErrorText className={className}>{props.errorMessage}</ErrorText>;
        }
        if (props.helperMessage) {
            return (<HelperText className={className} id={helperTextId}>
                    {props.helperMessage}
                </HelperText>);
        }
        return null;
    };
    const onBlur: React.FocusEventHandler = event => {
        setUserHasInteracted(true);
        setIsFocused(false);
        if (props.onBlur) {
            props.onBlur(event);
        }
    };
    const onChange = (value: any) => {
        setUserHasInteracted(true);
        if (props.onChange) {
            props.onChange(value);
        }
    };
    const onFocus: React.FocusEventHandler = event => {
        setIsFocused(true);
        if (props.onFocus) {
            props.onFocus(event);
        }
    };
    const onKeyDown: React.KeyboardEventHandler = event => {
        if (props.onKeyDown) {
            props.onKeyDown(event);
        }
    };
    const message = renderMessage();
    const ariaDescribedby = message && !shouldShowErrorMessage() ? helperTextId : undefined;
    return (<div className={withHighlightSol(cx({
            ValidatedInput: true,
        }, props.className))}>
            {props.renderInput({
            invalid: shouldShowErrorMessage(),
            onBlur,
            onChange,
            onFocus,
            onKeyDown,
            "aria-describedby": ariaDescribedby,
        })}
            {message}
        </div>);
});
ValidatedInput.displayName = "ValidatedInput";

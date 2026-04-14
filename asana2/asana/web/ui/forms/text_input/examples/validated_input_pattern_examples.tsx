import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { FormRowLayout } from "asana/web/ui/forms/form_row_layout";
import { Label } from "asana/web/ui/forms/label/label";
import { HelperTextLayout } from "asana/web/ui/forms/text_input/helper_text_layout";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { useValidateTextInput } from "asana/web/ui/forms/text_input/validate_text_input";
import { useValidateTextInputState } from "asana/web/ui/forms/text_input/validate_text_input_state";
import { useFormLabel } from "asana/web/ui/forms/use_form_label";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ValidatedInputPattern",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Show errors after interaction, has initial value", () => {
        return <EmailValidationExample services={t.services}/>;
    });
    example("Show errors immediately and while focused", () => {
        return <PasswordValidationExample services={t.services}/>;
    });
    example("Show errors immediately, hide when focused", () => {
        return <UsernameValidationExample services={t.services}/>;
    });
});
const EmailValidationExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const validateEmail = (value: string): boolean => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    };
    const [value, setValue] = React.useState("initial@example.com");
    const errorId = React.useId();
    const state = useValidateTextInputState({
        services,
        validate: validateEmail,
        shouldShowErrorMessageBeforeInteraction: false,
        shouldShowErrorMessageWhenFocused: false,
        errorId,
    });
    const validatedInputProps = useValidateTextInput({
        services,
        state,
        value,
        onChange: e => setValue(e.target.value),
    });
    const { labelProps, inputProps: labeledInputProps } = useFormLabel();
    const inputProps = mergeProps(validatedInputProps, labeledInputProps);
    return (<FormRowLayout className="ValidatedInputPatternExamples" label={<Label services={services} {...labelProps}>
                    Enter your email
                </Label>}>
            
            <HelperTextLayout description={state.isErrorVisible ? (<ErrorText id={errorId}>Please enter a valid email address</ErrorText>) : null}>
                <TextInput {...inputProps} type="email" services={services} invalid={state.isErrorVisible}/>
            </HelperTextLayout>
        </FormRowLayout>);
};
const PasswordValidationExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const validatePassword = (value: string): boolean => {
        return value.length >= 8 && /[A-Z]/.test(value) && /[0-9]/.test(value);
    };
    const errorId = React.useId();
    const state = useValidateTextInputState({
        services,
        validate: validatePassword,
        shouldShowErrorMessageBeforeInteraction: true,
        shouldShowErrorMessageWhenFocused: true,
        errorId,
    });
    const validatedInputProps = useValidateTextInput({
        services,
        state,
    });
    const { labelProps, inputProps: labeledInputProps } = useFormLabel();
    const inputProps = mergeProps(validatedInputProps, labeledInputProps);
    return (<FormRowLayout className="ValidatedInputPatternExamples" label={<Label services={services} {...labelProps}>
                    Enter your password
                </Label>}>
            <HelperTextLayout description={state.isErrorVisible ? (<ErrorText id={errorId}>
                            Password must be at least 8 characters with uppercase and number
                        </ErrorText>) : null}>
                <TextInput {...inputProps} type="password" services={services} invalid={state.isErrorVisible}/>
            </HelperTextLayout>
        </FormRowLayout>);
};
const UsernameValidationExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const validateUsername = (value: string): boolean => {
        return value.length >= 3 && /^[a-zA-Z0-9_]+$/.test(value);
    };
    const errorId = React.useId();
    const state = useValidateTextInputState({
        services,
        validate: validateUsername,
        shouldShowErrorMessageBeforeInteraction: true,
        shouldShowErrorMessageWhenFocused: false,
        errorId,
    });
    const validatedInputProps = useValidateTextInput({
        services,
        state,
    });
    const { labelProps, inputProps: labeledInputProps } = useFormLabel();
    const inputProps = mergeProps(validatedInputProps, labeledInputProps);
    return (<FormRowLayout className="ValidatedInputPatternExamples" label={<Label services={services} {...labelProps}>
                    Enter your username
                </Label>}>
            <HelperTextLayout description={state.isErrorVisible ? (<ErrorText id={errorId}>
                            Username must be at least 3 characters, letters, numbers, and
                            underscores only
                        </ErrorText>) : null}>
                <TextInput {...inputProps} type="text" services={services} invalid={state.isErrorVisible}/>
            </HelperTextLayout>
        </FormRowLayout>);
};

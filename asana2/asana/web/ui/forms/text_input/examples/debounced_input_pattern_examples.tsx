import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { FormRowLayout } from "asana/web/ui/forms/form_row_layout";
import { Label } from "asana/web/ui/forms/label/label";
import { useDebounceTextInput } from "asana/web/ui/forms/text_input/debounce_text_input";
import { useDebounceTextInputState } from "asana/web/ui/forms/text_input/debounce_text_input_state";
import { HelperTextLayout } from "asana/web/ui/forms/text_input/helper_text_layout";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { useValidateTextInput } from "asana/web/ui/forms/text_input/validate_text_input";
import { useValidateTextInputState } from "asana/web/ui/forms/text_input/validate_text_input_state";
import { useFormLabel } from "asana/web/ui/forms/use_form_label";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DebouncedInputPattern",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Debounced input with commit display", () => {
        return <BasicDebouncedExample services={t.services}/>;
    });
    example("Debounced input with live validation, only commits when valid", () => {
        return <DebouncedWithValidationExample services={t.services}/>;
    });
});
const BasicDebouncedExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const [value, setValue] = React.useState("");
    const [committedValue, setCommittedValue] = React.useState("");
    const state = useDebounceTextInputState({
        delay: 500,
        services,
        onInputCommit: setCommittedValue,
    });
    const debouncedInputProps = useDebounceTextInput({
        services,
        state,
        value,
        onChange: e => setValue(e.target.value),
    });
    const { labelProps, inputProps: labeledInputProps } = useFormLabel();
    const inputProps = mergeProps(debouncedInputProps, labeledInputProps);
    return (<FormRowLayout className="DebouncedInputPatternExamples" label={<Label services={services} {...labelProps}>
                    Type something (500ms debounce)
                </Label>}>
            <HelperTextLayout description={<VStack gap="spacing-4">
                        <Paragraph fontWeight="medium">
                            {`Committed value: "${committedValue}"`}
                        </Paragraph>
                        {state.hasPendingChanges && <Paragraph>⏳ Debouncing...</Paragraph>}
                    </VStack>}>
                <TextInput {...inputProps} type="text" services={services} placeholder="Type to see debounce effect"/>
            </HelperTextLayout>
        </FormRowLayout>);
};
const DebouncedWithValidationExample: React.FC<{
    services: UiServiceSet;
}> = ({ services }) => {
    const [value, setValue] = React.useState("");
    const [committedValue, setCommittedValue] = React.useState("");
    const errorId = React.useId();
    const validate = React.useCallback((_value: string) => {
        return /^[a-zA-Z]+$/.test(_value);
    }, []);
    const commitChanges = React.useCallback((_value: string) => {
        if (validate(_value)) {
            setCommittedValue(_value);
        }
    }, [validate]);
    const handleChange = React.useCallback((event: React.ChangeEvent<HTMLInputElement>) => setValue(event.target.value), [setValue]);
    const debounceState = useDebounceTextInputState({
        services,
        onInputCommit: commitChanges,
        delay: 500,
    });
    const validationState = useValidateTextInputState({
        services,
        validate,
        errorId,
        shouldShowErrorMessageBeforeInteraction: false,
        shouldShowErrorMessageWhenFocused: true,
    });
    const debouncedInputProps = useDebounceTextInput({
        value,
        onChange: handleChange,
        services,
        state: debounceState,
    });
    const validatedDebouncedInputProps = useValidateTextInput({
        ...debouncedInputProps,
        services,
        state: validationState,
    });
    const { labelProps, inputProps: labeledInputProps } = useFormLabel();
    const inputProps = mergeProps(validatedDebouncedInputProps, labeledInputProps);
    return (<FormRowLayout className="DebouncedInputPatternExamples" label={<Label services={services} isRequired {...labelProps}>
                    Favorite color
                </Label>}>
            <HelperTextLayout description={<VStack gap="spacing-4">
                        {validationState.isErrorVisible && (<ErrorText id={errorId}>Type letters only</ErrorText>)}
                        <Paragraph fontWeight="medium">
                            {`Committed value: "${committedValue}"`}
                        </Paragraph>
                        {debounceState.hasPendingChanges && <Paragraph>⏳ Debouncing...</Paragraph>}
                    </VStack>}>
                <TextInput {...inputProps} type="text" services={services} placeholder="Type to see debounce + validation effect" invalid={validationState.isErrorVisible}/>
            </HelperTextLayout>
        </FormRowLayout>);
};

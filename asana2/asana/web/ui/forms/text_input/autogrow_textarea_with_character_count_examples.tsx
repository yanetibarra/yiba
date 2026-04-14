import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AutogrowTextareaWithCharacterCount } from "asana/web/ui/forms/text_input/autogrow_textarea_with_character_count";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
interface FakeAppProps {
    initialValue?: string;
    render: (injectedProps: FakeAppInjectedProps) => React.ReactNode;
}
interface FakeAppState {
    value: string | null | undefined;
}
interface FakeAppInjectedProps {
    value: string;
    onInputChange: React.FormEventHandler;
}
class FakeApp extends React.Component<FakeAppProps, FakeAppState> {
    state: FakeAppState = {
        value: null,
    };
    render(): React.ReactNode {
        return this.props.render({
            value: this.state.value ?? (this.props.initialValue || ""),
            onInputChange: this._onInputChange,
        });
    }
    private _onInputChange = (event: React.FormEvent) => {
        this.setState({
            value: (event.target as HTMLInputElement).value,
        });
    };
}
examplesSuite({
    name: "AutogrowTextareaWithCharacterCount",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    function renderExampleComponent({ initialValue, disabled = false, services, }: {
        initialValue?: string;
        disabled?: boolean;
        services?: UiServiceSet;
    }) {
        return (<FakeApp initialValue={initialValue} render={injectedProps => (<AutogrowTextareaWithCharacterCount value={injectedProps.value} onChange={injectedProps.onInputChange} maxCharCount={100} services={services ?? t.services} disabled={disabled}/>)}/>);
    }
    example("empty", () => {
        return renderExampleComponent({});
    });
    example("disabled", () => {
        return renderExampleComponent({ disabled: true });
    });
    example("valid", () => {
        return renderExampleComponent({
            initialValue: "Our mission is to help humanity thrive by enabling the world's teams to work together effortlessly",
        });
    });
    example("invalid", () => {
        return renderExampleComponent({
            initialValue: "Listen up! Our mission is to help humanity thrive by enabling the world's teams to work together effortlessly!",
        });
    });
});

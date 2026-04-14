import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SwitchBase, type SwitchBaseProps } from "asana/web/ui/forms/switch/switch_base";
import { type SwitchPresentationProps, SwitchPresentation, } from "asana/web/ui/forms/switch/switch_presentation";
import { SwitchState } from "asana/web/ui/forms/switch/switch_state";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SwitchBase",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    example("as SwitchPresentation", () => {
        return (<SwitchState>
                    {state => {
                const baseOptions: SwitchBaseProps = {
                    state,
                    services: t.services,
                };
                const presentationProps: SwitchPresentationProps = {
                    isSelected: state.checked,
                };
                return (<SwitchBase as={SwitchPresentation} aria-label="Switch example" {...presentationProps} {...baseOptions}/>);
            }}
                </SwitchState>);
    });
    example("as SwitchPresentation, disabled", () => {
        return (<SwitchState>
                    {state => {
                const baseOptions: SwitchBaseProps = {
                    state,
                    disabled: true,
                    services: t.services,
                };
                const presentationProps: SwitchPresentationProps = {
                    isSelected: state.checked,
                    isDisabled: true,
                };
                return (<SwitchBase as={SwitchPresentation} aria-label="Switch example" {...presentationProps} {...baseOptions}/>);
            }}
                </SwitchState>);
    });
});

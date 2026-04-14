import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { ReadOnlyTextboxWithActionButtons } from "asana/web/ui/forms/textbox_with_button/read_only_textbox_with_action_buttons";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ReadOnlyTextboxWithActionButtons",
    category: "Sol forms - inputs",
    withoutMaxWidth: false,
}, s => s.install(uiServiceSet), t => {
    example("no buttons", () => {
        return <ReadOnlyTextboxWithActionButtons text="Text in a box" services={t.services}/>;
    });
    example("with one secondary button", () => {
        return (<ReadOnlyTextboxWithActionButtons text="Text in a box" services={t.services} actionButtons={[
                <SecondaryButton key="button1" size="medium" services={t.services}>
                            Click me
                        </SecondaryButton>,
            ]}/>);
    });
    example("with two secondary buttons", () => {
        return (<ReadOnlyTextboxWithActionButtons text="Text in a box" services={t.services} actionButtons={[
                <SecondaryButton key="button1" size="medium" services={t.services}>
                            Click me
                        </SecondaryButton>,
                <SecondaryButton key="button2" size="medium" services={t.services}>
                            Click me 2
                        </SecondaryButton>,
            ]}/>);
    });
    example("with short text", () => {
        return (<div style={{ width: 400 }}>
                    <ReadOnlyTextboxWithActionButtons text="Text in a box is short" services={t.services} actionButtons={[
                <SecondaryButton key="button1" size="medium" services={t.services}>
                                Click me
                            </SecondaryButton>,
                <SecondaryButton key="button2" size="medium" services={t.services}>
                                Click me 2
                            </SecondaryButton>,
            ]}/>
                </div>);
    });
    example("with truncated text", () => {
        return (<div style={{ width: 400 }}>
                    <ReadOnlyTextboxWithActionButtons text="Text in a box is long Text in a box is long Text in a box is long" services={t.services} actionButtons={[
                <SecondaryButton key="button1" size="medium" services={t.services}>
                                Click me
                            </SecondaryButton>,
                <SecondaryButton key="button2" size="medium" services={t.services}>
                                Click me 2
                            </SecondaryButton>,
            ]}/>
                </div>);
    });
});

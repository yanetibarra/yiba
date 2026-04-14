import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonSelect, Align } from "asana/web/ui/forms/selects/button_select";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Lists from "luna/web/tsutil/lists";
examplesSuite({
    name: "ButtonSelect",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<ButtonSelect items={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} value="3" onChange={() => { }} services={t.services}/>);
    });
    example("default small", () => {
        return (<ButtonSelect items={[1, 2, 3, 4, 5, 6, 7].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} value="3" buttonSize="small" onChange={() => { }} services={t.services}/>);
    });
    example("subtle", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} buttonStyle="subtle" value="1" onChange={() => { }} services={t.services}/>);
    });
    example("subtle small", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} buttonStyle="subtle" buttonSize="small" value="1" onChange={() => { }} services={t.services}/>);
    });
    example("with title", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
                labelTitle: "Option's title",
            }))} value="2" onChange={() => { }} services={t.services}/>);
    });
    example("with different label for anchor", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
                labelForAnchor: "Anchor Option " + i.toString(),
            }))} value="2" onChange={() => { }} services={t.services}/>);
    });
    example("disabled", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} value="2" isDisabled services={t.services}/>);
    });
    example("with fixed width", () => {
        return (<div style={{
                display: "flex",
                flexDirection: "column",
                width: "200px",
            }}>
                    <ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: (<div style={{
                        backgroundColor: "#62d26f",
                        borderRadius: "8px",
                        fontSize: "11px",
                        height: "16px",
                        lineHeight: "16px",
                        padding: "0 8px",
                    }}>
                                    {"Option " + i.toString()}
                                </div>),
            }))} value="2" onChange={() => { }} services={t.services}/>
                </div>);
    });
    example("with long option name", () => {
        return (<ButtonSelect items={[
                {
                    value: "1",
                    label: "Option with a long name one two three four five six seven eight nine ten",
                },
            ]} value="1" services={t.services}/>);
    });
    example("with separator", () => {
        return (<ButtonSelect items={[
                {
                    value: "1",
                    label: "Option 1",
                },
                "separator",
                {
                    value: "2",
                    label: "Option 2",
                },
            ]} value="1" services={t.services}/>);
    });
    example("with long option name and stretch alignment", () => {
        return (<ButtonSelect items={[
                {
                    value: "1",
                    label: "Option with a long name one two three four five six seven eight nine ten",
                },
            ]} value="1" layerAlign={Align.Stretch} services={t.services}/>);
    });
    example("with disabled option", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
                isDisabled: i === 1,
            }))} value="2" onChange={() => { }} services={t.services}/>);
    });
    example("with tooltips on options", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
                isDisabled: i === 1,
                tooltipText: "Option " + i.toString(),
            }))} value="2" onChange={() => { }} services={t.services}/>);
    });
    example("with a lot of options", () => {
        return (<ButtonSelect items={Lists.range(20).map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} value="2" onChange={() => { }} services={t.services}/>);
    });
    example("with a lot of options that start with different letters", () => {
        const states = [
            "Alabama",
            "Alaska",
            "Arkansas",
            "California",
            "Colorado",
            "Color",
            "Washi",
            "Washin",
            "Washing",
            "Washington",
        ];
        return (<ButtonSelect items={Lists.range(states.length).map(i => ({
                value: i.toString(),
                label: states[i],
                isDisabled: i === 7,
            }))} value="2" onChange={() => { }} services={t.services}/>);
    });
    example("with unrecognized option default", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} value="" onChange={() => { }} unrecognizedOptionDefault={{
                value: "unrecognized",
                label: "Select an Option",
            }} services={t.services}/>);
    });
    example("invalid", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
            }))} invalid value="1" onChange={() => { }} services={t.services}/>);
    });
    example("with label", () => {
        return (<ButtonSelect items={[
                {
                    isSectionLabel: true,
                    label: "Label 1",
                },
                {
                    value: "1",
                    label: "Option 1",
                },
                {
                    value: "2",
                    label: "Option 2",
                },
                {
                    isSectionLabel: true,
                    label: "Label 2",
                },
                {
                    value: "3",
                    label: "Option 3",
                },
            ]} value="1" services={t.services}/>);
    });
    example("with description", () => {
        return (<ButtonSelect items={[1, 2, 3].map(i => ({
                value: i.toString(),
                label: "Option " + i.toString(),
                description: "Description " + i.toString(),
            }))} value="3" onChange={() => { }} services={t.services}/>);
    });
});

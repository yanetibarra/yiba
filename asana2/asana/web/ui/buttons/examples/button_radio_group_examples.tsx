import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type ButtonRadioGroupProps, ButtonRadioGroup, } from "asana/web/ui/buttons/forms/button_radio_group";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ButtonRadioGroup",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const containerStyle = {
        display: "flex",
        width: "490px",
    };
    const WrappedComponentWithState = (props: Partial<ButtonRadioGroupProps>) => {
        const [selectedButton, setSelectedButton] = React.useState("all");
        return (<div style={containerStyle}>
                    <ButtonRadioGroup id="buttonRadioGroup" options={[
                { label: "All", value: "all" },
                { label: "Tasks", value: "tasks" },
                { label: "Conversations", value: "conversations" },
            ]} value={selectedButton} onChange={newSelectedButton => setSelectedButton(newSelectedButton)} isStretched services={t.services} {...props}/>
                </div>);
    };
    example("compact buttons with 'All' selected", () => {
        return <WrappedComponentWithState className="exampleOne" isStretched={false}/>;
    });
    example("full expanded buttons with 'All' selected", () => {
        return <WrappedComponentWithState className="exampleOne" isStretched/>;
    });
    example("full expanded buttons with 'All' selected and 'Tasks' disabled", () => {
        return (<WrappedComponentWithState className="exampleOne" isStretched options={[
                { label: "All", value: "all" },
                {
                    label: "Tasks",
                    value: "tasks",
                    isDisabled: true,
                    disabledTooltipText: "disabled for the purposes of an example",
                },
                { label: "Conversations", value: "conversations" },
            ]}/>);
    });
    example("Small size", () => {
        return <WrappedComponentWithState className="exampleOne" size="small"/>;
    });
    example("Medium size", () => {
        return <WrappedComponentWithState className="exampleOne" size="medium"/>;
    });
    example("Large size", () => {
        return <WrappedComponentWithState className="exampleOne" size="large"/>;
    });
    example("Xlarge size", () => {
        return <WrappedComponentWithState className="exampleOne" size="xlarge"/>;
    });
});

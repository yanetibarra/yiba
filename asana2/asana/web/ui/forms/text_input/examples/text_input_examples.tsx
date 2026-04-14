import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TextInput",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("small", () => {
        return <TextInput services={t.services} inputSize="small" defaultValue="Small"/>;
    });
    example("medium", () => {
        return <TextInput services={t.services} inputSize="medium" defaultValue="Medium"/>;
    });
    example("disabled, empty", () => {
        return <TextInput disabled services={t.services}/>;
    });
    example("disabled, text", () => {
        return <TextInput disabled defaultValue="This is disabled" services={t.services}/>;
    });
    example("invalid", () => {
        return <TextInput invalid defaultValue="This was incorrect" services={t.services}/>;
    });
    example("with placeholder text", () => {
        return (<TextInput placeholder="Not recommended: placeholders add visual clutter and reduce usability" services={t.services}/>);
    });
    suite("Input types", () => {
        example("text (default)", () => {
            return <TextInput services={t.services} type="text" defaultValue="Text value"/>;
        });
        example("password", () => {
            return <TextInput services={t.services} type="password" defaultValue="secret"/>;
        });
        example("number", () => {
            return <TextInput services={t.services} type="number" defaultValue={42}/>;
        });
        example("date", () => {
            return <TextInput services={t.services} type="date" defaultValue="2025-01-15"/>;
        });
        example("datetime-local", () => {
            return (<TextInput services={t.services} type="datetime-local" defaultValue="2025-01-15T13:45"/>);
        });
        example("time", () => {
            return <TextInput services={t.services} type="time" defaultValue="13:45"/>;
        });
        example("tel", () => {
            return (<TextInput services={t.services} type="tel" defaultValue="+1 (555) 123-4567"/>);
        });
        example("email", () => {
            return (<TextInput services={t.services} type="email" defaultValue="user@example.com"/>);
        });
    });
    suite("Custom styling", () => {
        example("right align text", () => {
            return (<TextInput className="TextInputExamples--rightAlign" defaultValue="Right aligned" services={t.services}/>);
        });
        example("weaker placeholder color", () => {
            return (<TextInput className="TextInputExamples--dangerPlaceholder" placeholder="Placeholder color" services={t.services}/>);
        });
        example("warning text color and border", () => {
            return (<TextInput className="TextInputExamples--warningColors" defaultValue="Warning colors" services={t.services}/>);
        });
        example("thicker border", () => {
            return (<TextInput className="TextInputExamples--thickBorder" placeholder="Thicker border" services={t.services}/>);
        });
        example("more padding", () => {
            return (<TextInput className="TextInputExamples--morePadding" placeholder="More padding" services={t.services}/>);
        });
    });
});

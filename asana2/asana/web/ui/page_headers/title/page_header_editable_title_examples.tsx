import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PageHeaderEditableTitle, type PageHeaderEditableTitleProps, } from "asana/web/ui/page_headers/title/page_header_editable_title";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { ContainerDisplay } from "luna/web/testing/examples/example_component_registry";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "PageHeaderEditableTitle",
    category: "Sol page headers",
    containerDisplay: ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PageHeaderEditableTitleProps>) {
        return (<PageHeaderEditableTitle services={t.services} onTitleChange={Functions.noop} title={props.title || "Project Title"} {...props}/>);
    }
    example("editable with short text", () => {
        return render({ title: "Hello" });
    });
    example("editable title with long text, one line", () => {
        return render({ title: loremIpsum({ sentenceCount: 2 }) });
    });
    example("editable title with long text, one line and exceeds max length", () => {
        return render({
            title: loremIpsum({ sentenceCount: 2 }) + "a".repeat(201),
            maxCharacterCount: 200,
        });
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PageHeaderNonEditableTitle, type PageHeaderNonEditableTitleProps, } from "asana/web/ui/page_headers/title/page_header_non_editable_title";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { ContainerDisplay } from "luna/web/testing/examples/example_component_registry";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PageHeaderNonEditableTitle",
    category: "Sol page headers",
    containerDisplay: ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PageHeaderNonEditableTitleProps>) {
        return (<PageHeaderNonEditableTitle services={t.services} title={props.title || "Project Title"} {...props}/>);
    }
    example("non-editable with short text", () => {
        return render({ title: "Hello" });
    });
    example("non-editable title with long text, one line", () => {
        return render({ title: loremIpsum({ sentenceCount: 2 }) });
    });
});

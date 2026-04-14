import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalHeadingWithOverflow, type ModalHeadingWithOverflowProps, } from "asana/web/ui/modal/modal_core/modal_heading_with_overflow";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalHeadingWithOverflow",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<ModalHeadingWithOverflowProps>) {
        return (<div style={{ width: 560 }}>
                    <ModalHeadingWithOverflow id="something-unique" services={t.services} {...props}>
                        {props?.children ?? "Edit project details"}
                    </ModalHeadingWithOverflow>
                </div>);
    }
    example("default", () => {
        return render();
    });
    example("long text", () => {
        return render({
            children: "Edit details for Project With A Super Long Name That It Will Probably Truncate",
        });
    });
    example("center-aligned", () => {
        return render({
            align: "center",
        });
    });
});

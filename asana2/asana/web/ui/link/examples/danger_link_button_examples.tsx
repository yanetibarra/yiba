import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DangerLinkButtonProps, DangerLinkButton, } from "asana/web/ui/link/link_button/danger_link_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DangerLinkButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<DangerLinkButtonProps> = {}) {
        return (<DangerLinkButton services={t.services} {...props}>
                    Delete project
                </DangerLinkButton>);
    }
    example("default", () => {
        return render();
    });
    example("always underlined", () => {
        return render({ alwaysUnderline: true });
    });
});

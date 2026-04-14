import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type PrimaryLinkButtonProps, PrimaryLinkButton, } from "asana/web/ui/link/link_button/primary_link_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PrimaryLinkButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PrimaryLinkButtonProps> = {}) {
        return (<PrimaryLinkButton services={t.services} {...props}>
                    Primary link
                </PrimaryLinkButton>);
    }
    example("default", () => {
        return render();
    });
    example("always underlined", () => {
        return render({ alwaysUnderline: true });
    });
});

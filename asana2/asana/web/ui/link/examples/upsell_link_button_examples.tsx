import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type UpsellLinkButtonProps, UpsellLinkButton, } from "asana/web/ui/link/link_button/upsell_link_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "UpsellLinkButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<UpsellLinkButtonProps> = {}) {
        return (<UpsellLinkButton services={t.services} {...props}>
                    Upgrade
                </UpsellLinkButton>);
    }
    example("default", () => {
        return render();
    });
});

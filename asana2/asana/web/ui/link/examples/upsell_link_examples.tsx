import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type UpsellLinkProps, UpsellLink } from "asana/web/ui/link/upsell_link";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "UpsellLink",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<UpsellLinkProps> = {}) {
        return (<UpsellLink href="/" services={t.services} {...props}>
                    Upgrade
                </UpsellLink>);
    }
    example("default", () => {
        return render();
    });
    example("in a sentence", () => {
        const root = render({ children: "upgrade to business" });
        return <Typography size="medium">If you wanna be cool, {root}</Typography>;
    });
});

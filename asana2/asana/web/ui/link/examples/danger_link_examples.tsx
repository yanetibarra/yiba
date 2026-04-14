import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DangerLinkProps, DangerLink } from "asana/web/ui/link/danger_link";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DangerLink",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<DangerLinkProps> = {}) {
        return (<DangerLink href="/" services={t.services} {...props}>
                    Cancel
                </DangerLink>);
    }
    example("default", () => {
        return render();
    });
    example("in a sentence", () => {
        const root = render({ children: "churn" });
        return <Typography size="medium">Please don't {root}</Typography>;
    });
    example("always underlined", () => {
        return render({ alwaysUnderline: true });
    });
    example("always underlined in a sentence", () => {
        const root = render({ alwaysUnderline: true, children: "churn" });
        return <Typography size="medium">Please don't {root}</Typography>;
    });
});

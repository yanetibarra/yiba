import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type SecondaryLinkProps, SecondaryLink } from "asana/web/ui/link/secondary_link";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SecondaryLink",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<SecondaryLinkProps> = {}) {
        return (<SecondaryLink href="/" services={t.services} {...props}>
                    Go to project
                </SecondaryLink>);
    }
    example("default", () => {
        return render();
    });
    example("in a sentence", () => {
        const root = render({ children: "project" });
        return <Typography size="medium">Navigate to your {root}</Typography>;
    });
});

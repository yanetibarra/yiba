import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryLinkButton } from "asana/web/ui/link/link_button/secondary_link_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SecondaryLinkButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return <SecondaryLinkButton services={t.services}>Follow task</SecondaryLinkButton>;
    });
    example("inverse", () => {
        return (<div className="SecondaryLinkButtonExamples--inverseTheme">
                    <SecondaryLinkButton isInverse services={t.services}>
                        Follow task
                    </SecondaryLinkButton>
                </div>);
    });
});

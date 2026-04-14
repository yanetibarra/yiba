import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type InverseLinkProps, InverseLink } from "asana/web/ui/link/inverse_link";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InverseLink",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<InverseLinkProps> = {}) {
        return (<InverseLink href="/" services={t.services} {...props}>
                    Go to project
                </InverseLink>);
    }
    example("default", () => {
        return (<div className={cx("ExamplesLinks-container", "ExamplesLinks-container--dark")}>
                    {render()}
                </div>);
    });
    example("in a sentence", () => {
        const root = render({ children: "project" });
        return (<div className={cx("ExamplesLinks-container", "ExamplesLinks-container--dark")}>
                    <Typography color="white" size="medium">
                        Navigate to your {root}
                    </Typography>
                </div>);
    });
});

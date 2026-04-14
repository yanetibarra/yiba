import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkInversePresentation, supportedSentiments, } from "asana/web/ui/link/presentation/link_inverse_presentation";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkInversePresentation",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<div className={cx("ExamplesLinks-container", "ExamplesLinks-container--dark")}>
                            <LinkInversePresentation sentiment={sentiment} alwaysUnderline={false}>
                                {sentiment}
                            </LinkInversePresentation>
                        </div>);
            });
            example(`${sentiment} underlined`, () => {
                return (<div className={cx("ExamplesLinks-container", "ExamplesLinks-container--dark")}>
                            <LinkInversePresentation sentiment={sentiment} alwaysUnderline>
                                {sentiment}
                            </LinkInversePresentation>
                        </div>);
            });
        });
    });
});

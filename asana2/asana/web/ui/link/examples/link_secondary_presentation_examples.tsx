import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkSecondaryPresentation, supportedSentiments, } from "asana/web/ui/link/presentation/link_secondary_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkSecondaryPresentation",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<LinkSecondaryPresentation sentiment={sentiment} alwaysUnderline={false}>
                            {sentiment}
                        </LinkSecondaryPresentation>);
            });
            example(`${sentiment} underlined`, () => {
                return (<LinkSecondaryPresentation sentiment={sentiment} alwaysUnderline>
                            {sentiment}
                        </LinkSecondaryPresentation>);
            });
        });
    });
});

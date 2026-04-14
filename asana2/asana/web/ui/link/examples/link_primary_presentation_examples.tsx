import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkPrimaryPresentation, supportedSentiments, } from "asana/web/ui/link/presentation/link_primary_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkPrimaryPresentation",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<LinkPrimaryPresentation sentiment={sentiment}>
                            {sentiment}
                        </LinkPrimaryPresentation>);
            });
            example(`${sentiment} underlined`, () => {
                return (<LinkPrimaryPresentation sentiment={sentiment} alwaysUnderline>
                            {sentiment}
                        </LinkPrimaryPresentation>);
            });
        });
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkHiddenPresentation, supportedSentiments, } from "asana/web/ui/link/presentation/link_hidden_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkHiddenPresentation",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<LinkHiddenPresentation sentiment={sentiment}>
                            {sentiment}
                        </LinkHiddenPresentation>);
            });
            example(`${sentiment} underlined`, () => {
                return (<LinkHiddenPresentation sentiment={sentiment} alwaysUnderline>
                            {sentiment}
                        </LinkHiddenPresentation>);
            });
        });
    });
});

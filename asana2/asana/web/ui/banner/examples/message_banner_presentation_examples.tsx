import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MessageBannerPresentation } from "asana/web/ui/banner/presentation/message_banner_presentation";
import * as ExampleComponentRegistry from "luna/web/testing/examples/example_component_registry";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MessageBannerPresentation",
    category: "Sol banners",
    containerDisplay: ExampleComponentRegistry.ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    suite("Sentiments", () => {
        (["default", "upsell", "warning", "danger", "success", "beta"] as const).forEach(sentiment => {
            example(sentiment, () => {
                return (<MessageBannerPresentation sentiment={sentiment} message="Inline Message Banner Presentation" services={t.services}/>);
            });
        });
    });
    suite("Sizes", () => {
        (["small", "medium"] as const).forEach(size => {
            example(size, () => {
                return (<MessageBannerPresentation size={size} message="Message Banner Presentation" services={t.services}/>);
            });
        });
    });
    suite("Alignments", () => {
        (["start", "center", "space-between"] as const).forEach(align => {
            example(align, () => {
                return (<MessageBannerPresentation className="MessageBannerPresentationExamples-alignmentExample" sentiment="danger" align={align} message="Message Banner Presentation" services={t.services}/>);
            });
        });
    });
});

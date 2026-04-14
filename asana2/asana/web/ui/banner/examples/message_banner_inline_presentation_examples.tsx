import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MessageBannerInlinePresentation } from "asana/web/ui/banner/presentation/message_banner_inline_presentation";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import * as ExampleComponentRegistry from "luna/web/testing/examples/example_component_registry";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MessageBannerInlinePresentation",
    category: "Sol banners",
    containerDisplay: ExampleComponentRegistry.ContainerDisplay.FlexColumn,
}, s => s.install(uiServiceSet), t => {
    suite("Sentiments", () => {
        (["default", "upsell", "warning", "danger", "success", "beta"] as const).forEach(sentiment => {
            example(sentiment, () => {
                return (<MessageBannerInlinePresentation sentiment={sentiment} message="Inline Message Banner Presentation" services={t.services}/>);
            });
        });
    });
    suite("Sizes", () => {
        (["small", "medium"] as const).forEach(size => {
            example(size, () => {
                return (<MessageBannerInlinePresentation size={size} message="Inline Message Banner Presentation" services={t.services}/>);
            });
        });
    });
    suite("Alignments", () => {
        (["start", "center", "space-between"] as const).forEach(align => {
            example(align, () => {
                return (<MessageBannerInlinePresentation className="MessageBannerInlinePresentationExamples-alignmentExample" sentiment="danger" align={align} message="Inline Message Banner Presentation" services={t.services}/>);
            });
        });
    });
    suite("Overrides", () => {
        example("Horizontal padding", () => {
            return (<MessageBannerInlinePresentation sentiment="danger" message="Inline Message Banner Presentation" className="MessageBannerInlinePresentationExamples-hPaddingExample" button={<SecondaryButton services={t.services} size="medium">
                                Button
                            </SecondaryButton>} services={t.services}/>);
        });
    });
});

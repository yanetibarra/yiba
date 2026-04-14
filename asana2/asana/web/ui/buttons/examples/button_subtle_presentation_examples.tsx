import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonSubtlePresentation, supportedSentiments, } from "asana/web/ui/buttons/presentation/button_subtle_presentation";
import { StarFillMiniIcon } from "asana/web/ui/icons/star_fill_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonSubtlePresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<ButtonSubtlePresentation tabIndex={0} sentiment={sentiment} services={t.services} icon={<StarFillMiniIcon />}>
                            {sentiment}
                        </ButtonSubtlePresentation>);
            });
        });
    });
    suite("sizes", () => {
        (["small", "medium", "large"] as const).forEach(size => {
            example(`${size}`, () => {
                return (<ButtonSubtlePresentation tabIndex={0} services={t.services} size={size}>
                            {size}
                        </ButtonSubtlePresentation>);
            });
        });
    });
    suite("states", () => {
        example("disabled", () => {
            return (<ButtonSubtlePresentation isDisabled icon={<StarFillMiniIcon />} services={t.services}>
                        disabled
                    </ButtonSubtlePresentation>);
        });
    });
});

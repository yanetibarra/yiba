import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonSecondaryPresentation, supportedSentiments, } from "asana/web/ui/buttons/presentation/button_secondary_presentation";
import { StarFillMiniIcon } from "asana/web/ui/icons/star_fill_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonSecondaryPresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<ButtonSecondaryPresentation tabIndex={0} sentiment={sentiment} services={t.services} icon={<StarFillMiniIcon />}>
                            {sentiment}
                        </ButtonSecondaryPresentation>);
            });
        });
    });
    suite("sizes", () => {
        (["medium", "large", "xlarge"] as const).forEach(size => {
            example(`${size}`, () => {
                return (<ButtonSecondaryPresentation tabIndex={0} services={t.services} size={size}>
                            {size}
                        </ButtonSecondaryPresentation>);
            });
        });
    });
    suite("states", () => {
        example("disabled", () => {
            return (<ButtonSecondaryPresentation isDisabled icon={<StarFillMiniIcon />} services={t.services}>
                        disabled
                    </ButtonSecondaryPresentation>);
        });
    });
});

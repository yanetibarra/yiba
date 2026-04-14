import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonPrimaryPresentation, supportedSentiments, } from "asana/web/ui/buttons/presentation/button_primary_presentation";
import { StarFillMiniIcon } from "asana/web/ui/icons/star_fill_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonPrimaryPresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    suite("sentiments", () => {
        supportedSentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<ButtonPrimaryPresentation tabIndex={0} sentiment={sentiment} services={t.services} icon={<StarFillMiniIcon />}>
                            {sentiment}
                        </ButtonPrimaryPresentation>);
            });
        });
    });
    suite("sizes", () => {
        (["medium", "large", "xlarge"] as const).forEach(size => {
            example(`${size}`, () => {
                return (<ButtonPrimaryPresentation tabIndex={0} services={t.services} size={size}>
                            {size}
                        </ButtonPrimaryPresentation>);
            });
        });
    });
    suite("states", () => {
        example("disabled", () => {
            return (<ButtonPrimaryPresentation isDisabled services={t.services}>
                        disabled
                    </ButtonPrimaryPresentation>);
        });
    });
    suite("as", () => {
        (["div", "button", "a"] as const).forEach(as => {
            example(as, () => {
                return (<ButtonPrimaryPresentation as={as} tabIndex={0} services={t.services} icon={<StarFillMiniIcon />}>{`as="${as}"`}</ButtonPrimaryPresentation>);
            });
        });
    });
});

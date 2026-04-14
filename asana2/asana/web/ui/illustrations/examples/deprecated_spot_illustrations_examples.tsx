import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SampleDeprecatedSpotIllustration, type DeprecatedSpotIllustration, DeprecatedSpotIllustrations, DeprecatedColorThemeAwareSpotIllustrations, type DeprecatedSpotIllustrationsColorThemeAware, } from "asana/web/ui/illustrations/deprecated_spot_illustrations";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedSpotIllustrations",
    category: "Sol illustrations - deprecated",
}, s => s.install(uiServiceSet), t => {
    suite("Color theme aware", () => {
        Object.keys(DeprecatedColorThemeAwareSpotIllustrations).forEach(key => {
            const Component: DeprecatedSpotIllustrationsColorThemeAware = (DeprecatedColorThemeAwareSpotIllustrations as any)[key];
            example(key, () => {
                return <Component size="large" services={t.services}/>;
            });
        });
    });
    suite("Standard", () => {
        Object.keys(DeprecatedSpotIllustrations).forEach(key => {
            const Component: DeprecatedSpotIllustration = (DeprecatedSpotIllustrations as any)[key];
            example(key, () => {
                return <Component size="large"/>;
            });
        });
    });
    suite("Sample", () => {
        example("SampleDeprecatedSpotIllustration", () => {
            return <SampleDeprecatedSpotIllustration size="large"/>;
        });
    });
});

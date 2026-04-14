import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DeprecatedMiniIllustrationsColorThemeAware, DeprecatedColorThemeAwareMiniIllustrations, type DeprecatedMiniIllustration, DeprecatedMiniIllustrations, SampleMiniIllustration, } from "asana/web/ui/illustrations/deprecated_mini_illustrations";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedMiniIllustrations",
    category: "Sol illustrations - deprecated",
}, s => s.install(uiServiceSet), t => {
    suite("Color theme aware", () => {
        Object.keys(DeprecatedColorThemeAwareMiniIllustrations).forEach(key => {
            const Component: DeprecatedMiniIllustrationsColorThemeAware = (DeprecatedColorThemeAwareMiniIllustrations as any)[key];
            example(key, () => {
                return <Component size="xlargeAvatar" services={t.services}/>;
            });
        });
    });
    suite("Standard", () => {
        Object.keys(DeprecatedMiniIllustrations).forEach(key => {
            const Component: DeprecatedMiniIllustration = (DeprecatedMiniIllustrations as any)[key];
            example(key, () => {
                return <Component size="xlargeAvatar"/>;
            });
        });
    });
    suite("Sample", () => {
        example("SampleMiniIllustration", () => {
            return <SampleMiniIllustration size="xlargeAvatar"/>;
        });
    });
});

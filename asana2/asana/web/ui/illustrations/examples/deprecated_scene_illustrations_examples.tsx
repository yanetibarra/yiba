import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DeprecatedSampleSceneIllustration, type DeprecatedSceneIllustration, type DeprecatedSceneIllustrationsColorThemeAware, DeprecatedSceneIllustrations, DeprecatedColorThemeAwareSceneIllustrations, } from "asana/web/ui/illustrations/deprecated_scene_illustrations";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedSceneIllustrations",
    category: "Sol illustrations - deprecated",
}, s => s.install(uiServiceSet), t => {
    suite("Color theme aware", () => {
        Object.keys(DeprecatedColorThemeAwareSceneIllustrations).forEach(key => {
            const Component: DeprecatedSceneIllustrationsColorThemeAware = (DeprecatedColorThemeAwareSceneIllustrations as any)[key];
            example(key, () => {
                return <Component size="large" services={t.services}/>;
            });
        });
    });
    suite("Standard", () => {
        Object.keys(DeprecatedSceneIllustrations).forEach(key => {
            const Component: DeprecatedSceneIllustration = (DeprecatedSceneIllustrations as any)[key];
            example(key, () => {
                return <Component size="large"/>;
            });
        });
    });
    suite("Sample", () => {
        example("SampleDeprecatedSceneIllustration", () => {
            return <DeprecatedSampleSceneIllustration size="large"/>;
        });
    });
});

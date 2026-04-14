import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SampleCompactModalImage, type CompactModalImage, CompactModalImages, ColorThemeAwareCompactModalImages, type CompactModalImagesColorThemeAware, } from "asana/web/ui/illustrations/compact_modal_images";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "CompactModalImages",
    category: "Sol illustrations - diy",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    Object.keys(CompactModalImages).forEach(key => {
        const Component: CompactModalImage = (CompactModalImages as any)[key];
        example(key, () => {
            return <Component />;
        });
    });
    suite("Color theme aware", () => {
        Object.keys(ColorThemeAwareCompactModalImages).forEach(key => {
            const Component: CompactModalImagesColorThemeAware = (ColorThemeAwareCompactModalImages as any)[key];
            example(key, () => {
                return <Component services={t.services}/>;
            });
        });
        example("SampleCompactModalImage", () => {
            return <SampleCompactModalImage services={t.services}/>;
        });
    });
});

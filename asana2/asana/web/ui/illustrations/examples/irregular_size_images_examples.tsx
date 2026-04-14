import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ColorThemeAwareIrregularSizeImages, IrregularSizeImages, } from "asana/web/ui/illustrations/irregular_size_images";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const exampleStyle = { minWidth: 48, maxWidth: "100%" };
examplesSuite({
    name: "IrregularSizeImages",
    category: "Sol illustrations - diy",
}, s => s.install(uiServiceSet), t => {
    Object.entries(IrregularSizeImages).forEach(([illustrationName, illustration]) => {
        example(illustrationName, () => {
            const src = typeof illustration === "string" ? illustration : illustration.defaultValue;
            return <img alt={illustrationName} style={exampleStyle} src={src}/>;
        });
    });
    Object.entries(ColorThemeAwareIrregularSizeImages).forEach(([illustrationName, Illustration]) => {
        example(illustrationName, () => {
            return <Illustration services={t.services} style={exampleStyle}/>;
        });
    });
});

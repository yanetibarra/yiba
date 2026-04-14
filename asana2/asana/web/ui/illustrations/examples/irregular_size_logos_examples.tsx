import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { IrregularSizeLogos, ColorThemeAwareIrregularSizeLogos, } from "asana/web/ui/illustrations/irregular_size_logos";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "IrregularSizeLogos",
    category: "Sol illustrations - diy",
}, s => s.install(uiServiceSet), t => {
    suite("IrregularSizeLogos", () => {
        Object.entries(IrregularSizeLogos).forEach(([illustrationName, illustration]) => {
            example(illustrationName, () => {
                return (<img alt={illustrationName} style={{ minWidth: 48, maxWidth: "100%" }} src={illustration}/>);
            });
        });
    });
    suite("ColorThemeAwareIrregularSizeLogos", () => {
        Object.entries(ColorThemeAwareIrregularSizeLogos).forEach(([illustrationName, Illustration]) => {
            example(illustrationName, () => {
                return (<Illustration services={t.services} style={{ minWidth: 48, maxWidth: "100%" }}/>);
            });
        });
    });
});

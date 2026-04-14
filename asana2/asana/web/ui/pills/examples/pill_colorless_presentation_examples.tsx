import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PillColorlessPresentation } from "asana/web/ui/pills/presentation/pill_colorless_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PillColorlessPresentation",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    example("static", () => {
        return (<PillColorlessPresentation services={t.services}>
                    Static pill
                </PillColorlessPresentation>);
    });
    example("interactive", () => {
        return (<PillColorlessPresentation isInteractive as="a" services={t.services}>
                    Interactive pill
                </PillColorlessPresentation>);
    });
    example("with long text, truncated", () => {
        return (<div className="PillColorlessPresentationExamples-truncationContainer">
                    <PillColorlessPresentation services={t.services}>
                        This is long text that will be truncated
                    </PillColorlessPresentation>
                </div>);
    });
});

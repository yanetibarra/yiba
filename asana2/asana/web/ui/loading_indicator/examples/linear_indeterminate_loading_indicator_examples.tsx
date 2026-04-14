import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type LinearIndeterminateLoadingIndicatorProps, LinearIndeterminateLoadingIndicator, } from "asana/web/ui/loading_indicator/linear_indeterminate_loading_indicator";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinearIndeterminateLoadingIndicator",
    category: "Sol loading indicators",
}, s => s.install(uiServiceSet), t => {
    const render = (props?: Partial<LinearIndeterminateLoadingIndicatorProps>) => {
        return (<div className="LinearIndeterminateLoadingIndicatorExamples">
                    <LinearIndeterminateLoadingIndicator {...props}/>
                </div>);
    };
    example("default", () => {
        return render();
    });
    example("default with hiddenScreenReaderText", () => {
        return render({ hiddenScreenReaderText: "Loading" });
    });
    suite("Custom theme", () => {
        example("with beta colors", () => {
            return render({
                className: "LinearIndeterminateLoadingIndicatorExamples-betaColors",
            });
        });
        example("custom theme, inverse", () => {
            return (<div className="LinearIndeterminateLoadingIndicatorExamples-inverseThemeContainer">
                        {render({
                    className: "LinearIndeterminateLoadingIndicatorExamples-inverseTheme",
                })}
                    </div>);
        });
    });
});

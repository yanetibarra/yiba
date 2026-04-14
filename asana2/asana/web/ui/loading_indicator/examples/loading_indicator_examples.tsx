import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LoadingIndicator",
    category: "Sol loading indicators",
}, s => s, t => {
    example("default (medium size)", () => {
        return <LoadingIndicator />;
    });
    example("small size", () => {
        return <LoadingIndicator size="small"/>;
    });
    example("inverse (on black background)", () => {
        return (<div style={{ background: "#000" }}>
                    <LoadingIndicator isInverse/>
                </div>);
    });
    example("default with hiddenLoadingIndicatorText", () => {
        return <LoadingIndicator hiddenScreenReaderText="Loading tasks"/>;
    });
});

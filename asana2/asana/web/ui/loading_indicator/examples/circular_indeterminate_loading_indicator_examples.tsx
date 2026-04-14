import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { CircularIndeterminateLoadingIndicator } from "asana/web/ui/loading_indicator/circular_indeterminate_loading_indicator";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "CircularIndeterminateLoadingIndicator",
    category: "Sol loading indicators",
}, s => s.install(uiServiceSet), t => {
    example("default (medium size)", () => {
        return <CircularIndeterminateLoadingIndicator services={t.services}/>;
    });
    example("small size", () => {
        return <CircularIndeterminateLoadingIndicator services={t.services} size="small"/>;
    });
    example("default with hiddenScreenReaderText", () => {
        return (<CircularIndeterminateLoadingIndicator services={t.services} hiddenScreenReaderText="Loading tasks"/>);
    });
    suite("Custom themes", () => {
        example("without a background track", () => {
            return (<CircularIndeterminateLoadingIndicator className="CircularIndeterminateLoadingIndicatorExamples-hiddenTrack" services={t.services}/>);
        });
        example("custom theme, inside a primary button", () => {
            return (<PrimaryButton icon={<CircularIndeterminateLoadingIndicator className="CircularIndeterminateLoadingIndicatorExamples-customTheme" size="small" services={t.services}/>} services={t.services}>
                        Processing
                    </PrimaryButton>);
        });
        example("custom theme, inverse", () => {
            return (<div className="CircularIndeterminateLoadingIndicatorExamples-inverseThemeContainer">
                        <CircularIndeterminateLoadingIndicator className="CircularIndeterminateLoadingIndicatorExamples-inverseTheme" services={t.services}/>
                    </div>);
        });
    });
});

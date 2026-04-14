import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type HStackProps, HStack } from "asana/web/ui/stack/h_stack";
import { AlignOptions, GapOptions, JustifyOptions } from "asana/web/ui/stack/stack";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "HStack",
    category: "Sol stacks",
}, s => s.install(uiServiceSet), t => {
    const renderHStackComponent = (overrideProps: Partial<HStackProps> = {}) => {
        return (<HStack className="HStackExamples" align="stretch" justify="start" {...overrideProps}>
                    <div className="HStackExamples-item">Item 1</div>
                    <div className="HStackExamples-item">Item 2</div>
                    <div className="HStackExamples-item">Item 3</div>
                    <div className="HStackExamples-item">Item 4</div>
                </HStack>);
    };
    [undefined, ...AlignOptions].forEach(align => {
        suite(`align: ${align}`, () => {
            [undefined, ...JustifyOptions].forEach(justify => {
                example(`align: ${align}, justify: ${justify}`, () => {
                    return renderHStackComponent({ align, justify });
                });
            });
        });
    });
    suite("gap", () => {
        GapOptions.forEach(gap => {
            example(`gap: ${gap}`, () => {
                return renderHStackComponent({ gap });
            });
        });
    });
});

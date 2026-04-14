import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AlignOptions, GapOptions, JustifyOptions } from "asana/web/ui/stack/stack";
import { type VStackProps, VStack } from "asana/web/ui/stack/v_stack";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "VStack",
    category: "Sol stacks",
}, s => s.install(uiServiceSet), t => {
    const renderVStackComponent = (overrideProps: Partial<VStackProps> = {}) => {
        return (<VStack className="VStackExamples" align="stretch" justify="start" {...overrideProps}>
                    <div className="VStackExamples-item">Item 1</div>
                    <div className="VStackExamples-item">Item 2</div>
                    <div className="VStackExamples-item">Item 3</div>
                    <div className="VStackExamples-item">Item 4</div>
                </VStack>);
    };
    [undefined, ...AlignOptions].forEach(align => {
        suite(`align: ${align}`, () => {
            [undefined, ...JustifyOptions].forEach(justify => {
                example(`align: ${align}, justify: ${justify}`, () => {
                    return renderVStackComponent({ align, justify });
                });
            });
        });
    });
    suite("gap", () => {
        [undefined, ...GapOptions].forEach(gap => {
            example(`gap: ${gap}`, () => {
                return renderVStackComponent({ gap });
            });
        });
    });
});

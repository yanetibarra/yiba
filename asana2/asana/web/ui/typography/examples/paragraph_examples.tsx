import { VStack } from "asana/web/ui/stack/v_stack";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import type { TypographySize } from "asana/web/ui/typography/typography";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Paragraph",
    category: "Sol typography",
}, s => s, t => {
    const defaultWidth = 240;
    example("align: an optional prop that controls text alignment", () => {
        return (<VStack style={{ width: defaultWidth }}>
                    <Paragraph className="ExamplesTextStyles-sample" align="left">
                        align: left
                    </Paragraph>
                    <Paragraph className="ExamplesTextStyles-sample" align="center">
                        align: center
                    </Paragraph>
                    <Paragraph className="ExamplesTextStyles-sample" align="right">
                        align: right
                    </Paragraph>
                </VStack>);
    });
    example("size: an optional prop, which renders font-size and line-height pairings at different sizes", () => {
        const TextSample = ({ children, size, }: React.PropsWithChildren<{
            size: TypographySize;
        }>) => {
            return (<VStack className="ExamplesTextStyles-sample" gap="spacing-4">
                            {children}
                            <div className="ExamplesTextStyles-descriptionItem">
                                <span className={`ExamplesTextStyles-typeScale--${size}`}/>
                            </div>
                        </VStack>);
        };
        return (<VStack style={{ width: defaultWidth }}>
                        <TextSample size="small">
                            <Paragraph size="small">Small</Paragraph>
                        </TextSample>
                        <TextSample size="medium">
                            <Paragraph size="medium">Medium</Paragraph>
                        </TextSample>
                        <TextSample size="large">
                            <Paragraph size="large">Large</Paragraph>
                        </TextSample>
                        <TextSample size="xlarge">
                            <Paragraph size="xlarge">XLarge</Paragraph>
                        </TextSample>
                    </VStack>);
    });
    example("constrained width, maximum 6 lines", () => {
        return (<div style={{ width: defaultWidth }}>
                    <Paragraph className="ExamplesTextStyles-sample" maxLines={6}>
                        {loremIpsum({ sentenceCount: 5 })}
                    </Paragraph>
                </div>);
    });
    example("constrained width, maximum 2 lines, centered", () => {
        return (<div style={{ width: defaultWidth }}>
                    <Paragraph className="ExamplesTextStyles-sample" maxLines={2} align="center">
                        {loremIpsum({ sentenceCount: 5 })}
                    </Paragraph>
                </div>);
    });
    example("two paragraphs", () => {
        return (<VStack gap="spacing-8" style={{ width: 480 }}>
                    <Paragraph>{loremIpsum({ sentenceCount: 3 })}</Paragraph>
                    <Paragraph>{loremIpsum({ sentenceCount: 3, startingSentence: 3 })}</Paragraph>
                </VStack>);
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { HiddenLink } from "asana/web/ui/link/hidden_link";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InlineText",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("Basic inline text styling", () => {
        return (<Paragraph>
                    This is regular text with{" "}
                    <InlineText size="large" fontWeight="bold">
                        important inline text
                    </InlineText>{" "}
                    mixed within.
                </Paragraph>);
    });
    example("Different font weights inline", () => {
        return (<Paragraph>
                    You can have <InlineText fontWeight="light">light weight</InlineText>,{" "}
                    <InlineText fontWeight="normal">normal weight</InlineText>,{" "}
                    <InlineText fontWeight="medium">medium weight</InlineText>, and{" "}
                    <InlineText fontWeight="bold">bold weight</InlineText> text inline.
                </Paragraph>);
    });
    example("Text colors inline", () => {
        return (<Paragraph>
                    Mix and match <InlineText color="default">default</InlineText>,{" "}
                    <InlineText color="weak">weak</InlineText>,{" "}
                    <InlineText color="disabled">disabled</InlineText>, and{" "}
                    <InlineText color="danger">danger</InlineText> colored text.
                </Paragraph>);
    });
    example("With links", () => {
        return (<Paragraph>
                    Click here to{" "}
                    <InlineText color="upsell" fontWeight="medium">
                        <HiddenLink services={t.services} href="#">
                            upgrade your plan
                        </HiddenLink>
                    </InlineText>{" "}
                    for more features.
                </Paragraph>);
    });
    example("Multiple size variations", () => {
        return (<Paragraph size="medium">
                    Base text with <InlineText size="small">smaller text</InlineText> and{" "}
                    <InlineText size="large">larger text</InlineText> mixed in.
                </Paragraph>);
    });
    example("Complex inline styling", () => {
        return (<Paragraph>
                    You can combine{" "}
                    <InlineText size="large" fontWeight="bold" color="upsell">
                        multiple styling properties
                    </InlineText>{" "}
                    to create{" "}
                    <InlineText size="medium" fontWeight="medium" color="danger">
                        visually distinct
                    </InlineText>{" "}
                    inline text elements.
                </Paragraph>);
    });
    example("Text truncation", () => {
        const longText = "This is a very long text that will be truncated when it exceeds the container width. Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
        return (<HStack style={{ width: "300px" }}>
                    <InlineText overflow="truncate">{longText}</InlineText>
                </HStack>);
    });
});

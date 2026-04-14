import { AutomationMiniIcon } from "asana/web/ui/icons/automation_mini_icon";
import { ChevronRightMiniIcon } from "asana/web/ui/icons/chevron_right_mini_icon";
import { InlineIconPositioner, type Size, } from "asana/web/ui/icons/icon_positioner/inline_icon_positioner";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "InlineIconPositioner",
    category: "Sol icons",
}, s => s, t => {
    const defineExamples = (size: Size) => {
        example(`${size}, with different icons`, () => {
            return (<Paragraph size={size}>
                        <InlineIconPositioner size={size}>
                            <ChevronRightMiniIcon />
                        </InlineIconPositioner>
                        <InlineText>Arrow icon with text</InlineText>
                    </Paragraph>);
        });
        example(`${size}, with wrapping text`, () => {
            const longText = "This is a long paragraph of text that will wrap to multiple lines when the container width is constrained. The icon should remain properly aligned with the first line of text even as it wraps across multiple lines.";
            return (<Paragraph size={size}>
                        <InlineIconPositioner size={size}>
                            <AutomationMiniIcon />
                        </InlineIconPositioner>
                        <InlineText>{longText}</InlineText>
                    </Paragraph>);
        });
        example(`${size}, to the left of text`, () => {
            const longText = "This is a long paragraph of text that will wrap to multiple lines when the container width is constrained. The icon should remain properly aligned with the first line of text even as it wraps across multiple lines.";
            return (<HStack gap="spacing-8">
                        <InlineIconPositioner size={size}>
                            <AutomationMiniIcon />
                        </InlineIconPositioner>
                        <Paragraph size={size}>{longText}</Paragraph>
                    </HStack>);
        });
    };
    (["small", "medium", "large", "xlarge"] as const).forEach(size => defineExamples(size));
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { VStack } from "asana/web/ui/stack/v_stack";
import { BlockText } from "asana/web/ui/typography/block_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "BlockText",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("Basic usage with different sizes", () => {
        return (<VStack>
                    <BlockText size="small">
                        This is a small block of text that demonstrates the BlockText component
                    </BlockText>
                    <BlockText size="medium">
                        This is a medium block of text that demonstrates the BlockText component
                    </BlockText>
                    <BlockText size="large">
                        This is a large block of text that demonstrates the BlockText component
                    </BlockText>
                </VStack>);
    });
    example("Different font weights", () => {
        return (<VStack>
                    <BlockText fontWeight="light">This is light weight text</BlockText>
                    <BlockText fontWeight="normal">This is normal weight text</BlockText>
                    <BlockText fontWeight="medium">This is medium weight text</BlockText>
                    <BlockText fontWeight="bold">This is bold weight text</BlockText>
                </VStack>);
    });
    example("Text alignment", () => {
        return (<VStack style={{ width: "300px" }}>
                    <BlockText align="left">Left-aligned block text</BlockText>
                    <BlockText align="center">Center-aligned block text</BlockText>
                    <BlockText align="right">Right-aligned block text</BlockText>
                </VStack>);
    });
    example("Text colors", () => {
        return (<VStack>
                    <BlockText color="default">Default color text</BlockText>
                    <BlockText color="weak">Weak color text</BlockText>
                    <BlockText color="disabled">Disabled color text</BlockText>
                    <BlockText color="danger">Danger color text</BlockText>
                </VStack>);
    });
    example("Text truncation", () => {
        const longText = "This is a very long text that will be truncated when it exceeds the two lines. Lorem ipsum dolor sit amet, consectetur adipiscing elit.";
        return (<div style={{ width: "300px" }}>
                    <BlockText maxLines={2}>{longText}</BlockText>
                </div>);
    });
});

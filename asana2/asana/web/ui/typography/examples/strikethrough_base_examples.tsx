import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { VStack } from "asana/web/ui/stack/v_stack";
import { StrikethroughBase } from "asana/web/ui/typography/base/strikethrough_base";
import { BlockText } from "asana/web/ui/typography/block_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "StrikethroughBase",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("as <s> element", () => {
        return (<VStack gap="spacing-24">
                    <BlockText color="weak">
                        {"This example uses a native <s> element to render strikethrough text. Although this achieves the visual styling of stricken out text, not all screenreaders will read out the text as stricken through"}
                    </BlockText>
                    <StrikethroughBase as="s" services={t.services}>
                        Lorem ipsum
                    </StrikethroughBase>
                </VStack>);
    });
    example("as <span> element", () => {
        return (<VStack gap="spacing-24">
                    <BlockText color="weak">
                        {"This example uses a native <span> element instead, along with hidden text to denote the start and end of the stricken text. "}
                    </BlockText>
                    <StrikethroughBase as="span" services={t.services}>
                        Lorem ipsum
                    </StrikethroughBase>
                </VStack>);
    });
});

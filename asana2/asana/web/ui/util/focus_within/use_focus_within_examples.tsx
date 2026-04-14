import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { useFocusWithin } from "asana/web/ui/util/focus_within/use_focus_within";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "UseFocusWithin",
    shouldSkipScreenshotTest: true,
}, s => s.install(uiServiceSet), t => {
    example("tracks focus within an element", () => {
        const { isFocusedWithin, ref } = useFocusWithin<HTMLDivElement>(t.services);
        return (<VStack gap="spacing-16">
                    <VStack gap="spacing-8" ref={ref} style={{
                border: isFocusedWithin ? "2px solid red" : "2px solid black",
                borderRadius: "4px",
                padding: "16px",
            }}>
                        <Heading level="h3">Focus tracked within this element</Heading>
                        <input type="text" placeholder="One"/>
                        <input type="text" placeholder="Two"/>
                        <SubtleButton children="Button One" services={t.services}/>
                    </VStack>
                    <VStack gap="spacing-8" style={{
                border: "2px solid gray",
                borderRadius: "4px",
                padding: "16px",
            }}>
                        <Heading level="h3">No focus tracking here</Heading>
                        <input type="text" placeholder="Three"/>
                        <input type="text" placeholder="Four"/>
                        <SubtleButton children="Button Two" services={t.services}/>
                    </VStack>
                </VStack>);
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { VStack } from "asana/web/ui/stack/v_stack";
import { ToastBase } from "asana/web/ui/toast/base/toast_base";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ToastBase",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    example("with actions for a11y testing", () => {
        const messages = [
            "Action was successful.",
            "Peaches are great.",
            "Bananas are great too.",
        ];
        const [messageNumber, updateMessageNumber] = React.useState<number>(0);
        const [isInDom, updateIsInDom] = React.useState<boolean>(true);
        const [isVisible, updateIsVisible] = React.useState<boolean>(true);
        return (<VStack gap="spacing-16">
                    <VStack gap="spacing-8">
                        <PrimaryButton onClick={() => updateMessageNumber(prevNumber => (prevNumber + 1) % messages.length)} services={t.services}>
                            Change message
                        </PrimaryButton>
                        <PrimaryButton onClick={() => updateIsInDom(prev => {
                updateIsVisible(!prev);
                return !prev;
            })} services={t.services}>
                            Toggle presence in dom ({isInDom ? "in dom" : "not in dom"})
                        </PrimaryButton>
                        <PrimaryButton isDisabled={!isInDom} onClick={() => updateIsVisible(prev => !prev)} services={t.services}>
                            Toggle visibility (remain in dom) (
                            {isInDom ? (isVisible ? "visible" : "hidden") : "n/a"})
                        </PrimaryButton>
                    </VStack>
                    {isInDom ? (<div style={{ visibility: isVisible ? "visible" : "hidden" }}>
                            <ToastBase>{messages[messageNumber]}</ToastBase>
                        </div>) : null}
                </VStack>);
    });
});

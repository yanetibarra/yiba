import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DialogBase } from "asana/web/ui/dialog/base/dialog_base";
import { useDialogState } from "asana/web/ui/dialog/state/dialog_state";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { SecondaryLink } from "asana/web/ui/link/secondary_link";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DialogPattern",
    category: "Dialogs",
}, s => s.install(uiServiceSet), t => {
    example("non-modal dialog (no aria-modal)", () => {
        return <DialogExample services={t.services}/>;
    });
});
type DialogExampleProps = {
    services: UiServiceSet;
};
const DialogExample: React.FC<DialogExampleProps> = ({ services }) => {
    const state = useDialogState({
        defaultOpen: true,
    });
    const headingRef = React.useRef<HTMLHeadingElement>(null);
    React.useEffect(() => {
        if (state.open && headingRef.current) {
            headingRef.current.focus();
        }
    }, [state.open]);
    return (<VStack gap="spacing-8" align="start">
            
            <SecondaryButton services={services} onClick={state.show}>
                Open dialog
            </SecondaryButton>
            <DialogBase state={state} services={services} isModal={false} title="Non-modal Dialog" className="DialogPatternExamples-dialog">
                <VStack gap="spacing-16" align="center">
                    <Heading level="h2" tabIndex={-1} ref={headingRef}>
                        Non-modal Dialog
                    </Heading>
                    <Paragraph>Focus trap (try tabbing inside)</Paragraph>
                    <Paragraph>Closes on outside click</Paragraph>
                    <Paragraph>Closes on Escape key</Paragraph>
                    <Paragraph>Custom content</Paragraph>
                    <TextInput services={services} placeholder="Focusable input" style={{ width: 180 }}/>
                    <SecondaryLink services={services} href="/">
                        Focusable link
                    </SecondaryLink>
                    <span style={{ fontSize: 32 }}>🚀</span>
                    <PrimaryButton services={services} onClick={() => state.hide()}>
                        Close dialog
                    </PrimaryButton>
                    <span style={{ fontSize: 32 }}>🎉</span>
                </VStack>
            </DialogBase>
        </VStack>);
};

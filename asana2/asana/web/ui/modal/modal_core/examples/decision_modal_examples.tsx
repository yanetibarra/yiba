import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DecisionModal, type DecisionModalProps, } from "asana/web/ui/modal/modal_core/decision_modal";
import { ModalMessageBanner } from "asana/web/ui/modal/modal_core/modal_message_banner";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "DecisionModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function renderChildren() {
        return (<>
                    <Paragraph>
                        You can render anything you like here. But if it's a form, please try to
                        make the label stack on top of the form element instead of rendering to the
                        side if you're choosing a small modal.
                    </Paragraph>
                </>);
    }
    function render(props: Partial<DecisionModalProps> = {}) {
        const size = props.size || "small";
        const children = renderChildren();
        return (<DecisionModal children={children} headingText="Heading goes here" isLoading={false} onDismiss={Functions.noop} services={t.services} primaryButtonProps={{
                children: "Save",
                onClick: Functions.noop,
            }} size={size} {...props}/>);
    }
    (["small", "medium"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
        example(`size: ${size}, loading`, () => {
            return render({ size, isLoading: true });
        });
        example(`size: ${size}, with banner`, () => {
            return render({
                size,
                banner: (<ModalMessageBanner size={size}>
                            Some important information to flag
                        </ModalMessageBanner>),
            });
        });
        example(`size: ${size}, with footer content`, () => {
            return render({
                size,
                footerContent: <Typography size="medium">Some footer content here</Typography>,
            });
        });
    });
    example(`Sol Example: Decision Modal`, () => {
        return render({
            size: "small",
            children: "Modal content goes here",
        });
    });
    example(`Sol Example: Decision Modal with danger button`, () => {
        return render({
            size: "small",
            children: "Modal content goes here",
            primaryButtonProps: {
                children: "Delete",
                isDangerButton: true,
                onClick: Functions.noop,
            },
        });
    });
    example(`Decision Modal with custom secondary label`, () => {
        return render({
            secondaryButtonLabel: "Custom cancel label",
            size: "small",
            children: "Modal content goes here",
        });
    });
});

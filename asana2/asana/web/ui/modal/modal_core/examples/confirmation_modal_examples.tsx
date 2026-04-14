import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ConfirmationModal, type ConfirmationModalProps, } from "asana/web/ui/modal/modal_core/confirmation_modal";
import { ModalMessageBanner } from "asana/web/ui/modal/modal_core/modal_message_banner";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ConfirmationModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ConfirmationModalProps> = {}) {
        return (<ConfirmationModal headingText="Heading text goes here" isLoading={false} primaryButtonProps={{
                isDisabled: false,
                label: "Confirm",
                isDangerous: false,
                onClick: Functions.noop,
            }} onDismiss={Functions.noop} services={t.services} {...props}>
                    Dialog text here
                </ConfirmationModal>);
    }
    example("default", () => {
        return render();
    });
    example("in a loading state", () => {
        return render({
            isLoading: true,
        });
    });
    example("with a banner", () => {
        return render({
            banner: (<ModalMessageBanner size="small">
                        Some important information to flag
                    </ModalMessageBanner>),
        });
    });
    example("with footer content", () => {
        return render({
            footerContent: "Footer content",
        });
    });
    example("confirmation modal for dangerous actions", () => {
        return render({
            headingText: "Delete {Project name}",
            primaryButtonProps: {
                isDisabled: false,
                label: "Delete",
                isDangerous: true,
                onClick: Functions.noop,
            },
            children: "Are you sure you want to delete this project?",
        });
    });
    example("confirmation modal for dangerous actions in a loading state", () => {
        return render({
            headingText: "Delete {Project name}",
            primaryButtonProps: {
                isDisabled: false,
                label: "Delete",
                isDangerous: true,
                onClick: Functions.noop,
            },
            isLoading: true,
            children: "Are you sure you want to delete this project?",
        });
    });
});

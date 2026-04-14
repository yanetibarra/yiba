import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { CompactModal, type CompactModalProps, } from "asana/web/ui/modal/compact_modal/compact_modal";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "CompactModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<CompactModalProps> = {}, maybeText?: string | null | undefined) {
        const text = maybeText ?? "Modal body text goes here.";
        return (<CompactModal headingText="Compact headline" onDismiss={Functions.noop} services={t.services} primaryButton={<PrimaryButton services={t.services} onClick={Functions.noop}>
                            Primary button label
                        </PrimaryButton>} asset={<div style={{
                    background: "linear-gradient(128deg, rgba(255,88,74,1) 0%, rgba(223,93,255,1) 100%)",
                    height: "100px",
                }}/>} {...props}>
                    {text}
                </CompactModal>);
    }
    example("default", () => {
        return render({});
    });
    example("with secondary button", () => {
        return render({
            secondaryButton: (<SecondaryButton isDisabled={false} services={t.services} onClick={Functions.noop}>
                        Secondary button label
                    </SecondaryButton>),
        });
    });
    example("with long text", () => {
        return render({}, "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non enim praesent elementum facilisis leo vel fringilla. Turpis massa sed elementum tempus egestas.");
    });
    example("loading", () => {
        return render({
            isLoading: true,
        });
    });
    example("without buttons", () => {
        return render({ primaryButton: undefined });
    });
});

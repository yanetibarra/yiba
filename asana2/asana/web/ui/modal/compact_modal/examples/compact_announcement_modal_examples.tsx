import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { SampleCompactModalImage } from "asana/web/ui/illustrations/compact_modal_images";
import { CompactAnnouncementModal, type CompactAnnouncementModalProps, } from "asana/web/ui/modal/compact_modal/compact_announcement_modal";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "CompactAnnouncementModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<CompactAnnouncementModalProps> = {}, maybeText?: string | null | undefined) {
        const text = maybeText ?? "Modal body text goes here.";
        return (<CompactAnnouncementModal headingText="Compact announcement headline" onDismiss={Functions.noop} services={t.services} primaryButton={<PrimaryButton services={t.services} onClick={Functions.noop}>
                            Primary button label
                        </PrimaryButton>} illustration={<SampleCompactModalImage services={t.services}/>} {...props}>
                    {text}
                </CompactAnnouncementModal>);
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
    example("with looping video", () => {
        return render({
            videoSrc: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4897dcef392ac0d1476c900ceda0b0dca4af1f21/compact_announcement_modal_example_video.mp4",
            videoShouldLoop: true,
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

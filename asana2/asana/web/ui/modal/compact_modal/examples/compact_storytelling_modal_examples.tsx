import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { CollaborationTandemBikeStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/collaboration_tandem_bike_storytelling_illustration/collaboration_tandem_bike_storytelling_illustration";
import { CompactStorytellingModal, type CompactStorytellingModalProps, } from "asana/web/ui/modal/compact_modal/compact_storytelling_modal";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "CompactStorytellingModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<CompactStorytellingModalProps> = {}, maybeText?: string | null | undefined) {
        const text = maybeText ?? "Modal body text goes here.";
        return (<CompactStorytellingModal headingText="Compact announcement headline" onDismiss={Functions.noop} services={t.services} primaryButton={<PrimaryButton services={t.services} onClick={Functions.noop}>
                            Primary button label
                        </PrimaryButton>} StorytellingIllustrationComponent={CollaborationTandemBikeStorytellingIllustration} bgColor="coral" {...props}>
                    {text}
                </CompactStorytellingModal>);
    }
    example("default", () => {
        return render({});
    });
    example("with secondary button", () => {
        return render({
            secondaryButton: (<SecondaryButton isDisabled={false} services={t.services} onClick={Functions.noop}>
                        Secondary button label
                    </SecondaryButton>),
            bgColor: "purple",
        });
    });
    example("with long text", () => {
        return render({ bgColor: "green" }, "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non enim praesent elementum facilisis leo vel fringilla. Turpis massa sed elementum tempus egestas.");
    });
    example("loading", () => {
        return render({
            isLoading: true,
            bgColor: "blue",
        });
    });
    example("without buttons", () => {
        return render({ primaryButton: undefined });
    });
});

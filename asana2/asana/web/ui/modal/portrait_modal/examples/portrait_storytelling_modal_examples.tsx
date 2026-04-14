import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CollaborationTandemBikeStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/collaboration_tandem_bike_storytelling_illustration/collaboration_tandem_bike_storytelling_illustration";
import { PortraitStorytellingModal, type PortraitStorytellingModalProps, } from "asana/web/ui/modal/portrait_modal/portrait_storytelling_modal";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "PortraitStorytellingModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PortraitStorytellingModalProps> = {}) {
        const children = "Some text here";
        return (<PortraitStorytellingModal headingText="Portrait modal heading" isLoading={false} onDismiss={Functions.noop} primaryButtonProps={{
                children: "Primary button label",
                onClick: Functions.noop,
            }} StorytellingIllustrationComponent={CollaborationTandemBikeStorytellingIllustration} bgColor="coral" services={t.services} {...props}>
                    {children}
                </PortraitStorytellingModal>);
    }
    example("default", () => {
        return render({});
    });
    example("default and hiding cancel button", () => {
        return render({ shouldHideCancelButton: true, bgColor: "purple" });
    });
    example("loading", () => {
        return render({ isLoading: true, bgColor: "green" });
    });
    example("cannot dismiss (no cancel button and top right close button, background click doesn't do anything)", () => {
        return render({ onDismiss: null, bgColor: "blue" });
    });
    example("custom secondary button", () => {
        return render({
            onDismiss: null,
            secondaryButtonProps: {
                children: "Custom secondary button label",
                onClick: Functions.noop,
            },
            bgColor: "coral",
        });
    });
    example("with footer content", () => {
        return render({
            footerContent: <Typography size="medium">Some footer content here</Typography>,
            bgColor: "purple",
        });
    });
});

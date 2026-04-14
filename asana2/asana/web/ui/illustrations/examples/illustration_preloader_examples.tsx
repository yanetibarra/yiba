import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { CompactModalImages } from "asana/web/ui/illustrations/compact_modal_images";
import { IllustrationPreloader } from "asana/web/ui/illustrations/illustration_preloader";
import { CompactAnnouncementModal } from "asana/web/ui/modal/compact_modal/compact_announcement_modal";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "IllustrationPreloader",
    category: "Sol illustrations - system",
}, s => s.install(uiServiceSet), t => {
    example("Enabled button with pre-loader", () => {
        const [isOpen, setIsOpen] = React.useState(false);
        const [isPreloaded, setIsPreloaded] = React.useState(false);
        return (<>
                    <PrimaryButton onClick={() => setIsOpen(prevIsOpen => !prevIsOpen)} services={t.services} isDisabled={!isPreloaded}>
                        Open pre-loaded illustration
                    </PrimaryButton>
                    <IllustrationPreloader>
                        <CompactModalImages.CustomBrandingDarkMode onLoad={() => setIsPreloaded(true)}/>
                    </IllustrationPreloader>
                    {isOpen && (<CompactAnnouncementModal headingText="Check out this illustration!" onDismiss={() => setIsOpen(false)} illustration={<CompactModalImages.CustomBrandingDarkMode />} services={t.services}/>)}
                </>);
    });
});

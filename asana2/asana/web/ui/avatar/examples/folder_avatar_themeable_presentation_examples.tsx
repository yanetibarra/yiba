import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { FolderAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/folder_avatar_themeable_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const photoUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "FolderAvatarThemeablePresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Themeable aspects", () => {
        example("custom background", () => (<FolderAvatarThemeablePresentation className="FolderAvatarThemeablePresentationExamples--customTheme" size="sizing-36"/>));
        example("with interactive focus", () => (<FolderAvatarThemeablePresentation tabIndex={0} className="FolderAvatarThemeablePresentationExamples--interactiveTheme" size="sizing-36"/>));
        example("warning border", () => (<FolderAvatarThemeablePresentation className="FolderAvatarThemeablePresentationExamples--borderTheme" size="sizing-36"/>));
        example("photo fill", () => (<FolderAvatarThemeablePresentation className="FolderAvatarThemeablePresentationExamples--standardTheme" size="sizing-36" imgUrl={photoUrl}/>));
    });
    suite("Size scale", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<FolderAvatarThemeablePresentation className="FolderAvatarThemeablePresentationExamples--standardTheme" size={size}/>));
        });
    });
});

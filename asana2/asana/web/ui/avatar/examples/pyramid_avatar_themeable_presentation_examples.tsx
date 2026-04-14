import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { PyramidAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/pyramid_avatar_themeable_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const photoUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "PyramidAvatarThemeablePresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Themeable aspects", () => {
        example("custom background", () => (<PyramidAvatarThemeablePresentation className="PyramidAvatarThemeablePresentationExamples--customTheme" size="sizing-36"/>));
        example("with interactive focus", () => (<PyramidAvatarThemeablePresentation tabIndex={0} className="PyramidAvatarThemeablePresentationExamples--interactiveTheme" size="sizing-36"/>));
        example("warning border", () => (<PyramidAvatarThemeablePresentation className="PyramidAvatarThemeablePresentationExamples--borderTheme" size="sizing-36"/>));
        example("photo fill", () => (<PyramidAvatarThemeablePresentation className="PyramidAvatarThemeablePresentationExamples--standardTheme" size="sizing-36" imgUrl={photoUrl}/>));
    });
    suite("Size scale", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<PyramidAvatarThemeablePresentation className="PyramidAvatarThemeablePresentationExamples--standardTheme" size={size}/>));
        });
    });
});

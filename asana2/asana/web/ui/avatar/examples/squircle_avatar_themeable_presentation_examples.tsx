import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/squircle_avatar_themeable_presentation";
import { UserIcon } from "asana/web/ui/icons/user_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const photoUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "SquircleAvatarThemeablePresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Themeable aspects", () => {
        example("custom background + text", () => (<SquircleAvatarThemeablePresentation className="SquircleAvatarThemeablePresentationExamples--customTheme" size="sizing-36">
                    MM
                </SquircleAvatarThemeablePresentation>));
        example("icon with interactive focus", () => (<SquircleAvatarThemeablePresentation tabIndex={0} className="SquircleAvatarThemeablePresentationExamples--interactiveTheme" size="sizing-36">
                    <UserIcon />
                </SquircleAvatarThemeablePresentation>));
        example("photo fill", () => (<SquircleAvatarThemeablePresentation className="SquircleAvatarThemeablePresentationExamples--standardTheme" size="sizing-36" imgUrl={photoUrl}/>));
    });
    suite("Size scale", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<SquircleAvatarThemeablePresentation className="SquircleAvatarThemeablePresentationExamples--standardTheme" size={size}>
                        {["sizing-16", "sizing-20"].includes(size) ? "M" : "MM"}
                    </SquircleAvatarThemeablePresentation>));
        });
    });
});

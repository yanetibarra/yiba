import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/circle_avatar_themeable_presentation";
import { UserIcon } from "asana/web/ui/icons/user_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const photoUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "CircleAvatarThemeablePresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Themeable aspects", () => {
        example("custom background + text", () => (<CircleAvatarThemeablePresentation className="CircleAvatarThemeablePresentationExamples--customTheme" size="sizing-36">
                    MM
                </CircleAvatarThemeablePresentation>));
        example("icon with interactive focus", () => (<CircleAvatarThemeablePresentation tabIndex={0} className="CircleAvatarThemeablePresentationExamples--interactiveTheme" size="sizing-36">
                    <UserIcon />
                </CircleAvatarThemeablePresentation>));
        example("warning border", () => (<CircleAvatarThemeablePresentation className="CircleAvatarThemeablePresentationExamples--borderTheme" size="sizing-36">
                    MM
                </CircleAvatarThemeablePresentation>));
        example("photo fill", () => (<CircleAvatarThemeablePresentation className="CircleAvatarThemeablePresentationExamples--standardTheme" size="sizing-36" imgUrl={photoUrl}/>));
    });
    suite("Size scale", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<CircleAvatarThemeablePresentation className="CircleAvatarThemeablePresentationExamples--standardTheme" size={size}>
                        {["sizing-16", "sizing-20"].includes(size) ? "M" : "MM"}
                    </CircleAvatarThemeablePresentation>));
        });
    });
});

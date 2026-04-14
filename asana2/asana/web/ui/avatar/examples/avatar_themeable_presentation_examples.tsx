import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { circleShapeDefs, roundedDiamondShapeDefs, squircleShapeDefs, allAvatarSizes, } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { AvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/avatar_themeable_presentation";
import { UserIcon } from "asana/web/ui/icons/user_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const photoUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "AvatarThemeablePresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Themeable aspects", () => {
        example("custom background + text color", () => (<AvatarThemeablePresentation className="AvatarThemeablePresentationExamples--customTheme" shapeDefs={circleShapeDefs} size="sizing-36">
                    MM
                </AvatarThemeablePresentation>));
        example("icon with interactive focus states", () => (<AvatarThemeablePresentation tabIndex={0} className="AvatarThemeablePresentationExamples--interactiveTheme" shapeDefs={circleShapeDefs} size="sizing-36">
                    <UserIcon />
                </AvatarThemeablePresentation>));
        example("interactive & muted", () => (<AvatarThemeablePresentation tabIndex={0} className="AvatarThemeablePresentationExamples--interactiveTheme" shapeDefs={circleShapeDefs} size="sizing-36" isMuted>
                    <UserIcon />
                </AvatarThemeablePresentation>));
        example("warning border accent", () => (<AvatarThemeablePresentation className="AvatarThemeablePresentationExamples--sentimentBorderTheme" shapeDefs={circleShapeDefs} size="sizing-36">
                    MM
                </AvatarThemeablePresentation>));
        example("photo fill", () => (<AvatarThemeablePresentation className="AvatarThemeablePresentationExamples--standardTheme" shapeDefs={circleShapeDefs} size="sizing-36" imgUrl={photoUrl}/>));
    });
    suite("Size scale", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<AvatarThemeablePresentation className="AvatarThemeablePresentationExamples--standardTheme" shapeDefs={circleShapeDefs} size={size}>
                        {["sizing-16", "sizing-20"].includes(size) ? "M" : "MM"}
                    </AvatarThemeablePresentation>));
        });
    });
    suite("Custom shapes", () => {
        example("squircle", () => (<AvatarThemeablePresentation className="AvatarThemeablePresentationExamples--standardTheme" shapeDefs={squircleShapeDefs} size="sizing-36">
                    <UserIcon />
                </AvatarThemeablePresentation>));
        example("diamonircle", () => (<AvatarThemeablePresentation className="AvatarThemeablePresentationExamples--standardTheme" shapeDefs={roundedDiamondShapeDefs} size="sizing-36">
                    <UserIcon />
                </AvatarThemeablePresentation>));
    });
    suite("Polymorphism", () => {
        example("as a link, photo fill", () => (<AvatarThemeablePresentation as="a" href="https://www.asana.com" className="AvatarThemeablePresentationExamples--interactiveTheme" shapeDefs={circleShapeDefs} size="sizing-36" imgUrl={photoUrl}/>));
    });
});

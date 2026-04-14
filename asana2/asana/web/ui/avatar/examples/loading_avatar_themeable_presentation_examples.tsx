import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes, circleShapeDefs, roundedDiamondShapeDefs, squircleShapeDefs, } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { LoadingAvatarThemeablePresentation } from "asana/web/ui/avatar/presentation/loading_avatar_themeable_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LoadingAvatarThemeablePresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes with a circular shape", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<LoadingAvatarThemeablePresentation size={size} shapeDefs={circleShapeDefs}/>));
        });
    });
    suite("Variety of shapes", () => {
        example("circle", () => (<LoadingAvatarThemeablePresentation size="sizing-48" shapeDefs={circleShapeDefs}/>));
        example("squircle", () => (<LoadingAvatarThemeablePresentation size="sizing-48" shapeDefs={squircleShapeDefs}/>));
        example("rounded diamond", () => (<LoadingAvatarThemeablePresentation size="sizing-48" shapeDefs={roundedDiamondShapeDefs}/>));
    });
});

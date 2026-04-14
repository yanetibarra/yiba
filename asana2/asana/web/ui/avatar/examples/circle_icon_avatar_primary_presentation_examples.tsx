import { AiTeammateAvatarBody } from "asana/data_model/db_object_def/enums/ai_teammate_avatar_def";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { type PrimaryIconDefs, allIconAvatarSizes, createPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { allAvatarSizes, type AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleIconAvatarPrimaryPresentation, type CircleIconAvatarPrimaryPresentationOptions, } from "asana/web/ui/avatar/presentation/circle_icon_avatar_primary_presentation";
import { AutomationFillIcon } from "asana/web/ui/icons/automation_fill_icon";
import { AutomationFillMiniIcon } from "asana/web/ui/icons/automation_fill_mini_icon";
import { avatarBodyAsset } from "luna-ui/src/components/avatar/ai_teammate_avatar_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CircleIconAvatarPrimaryPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    const iconDefs: PrimaryIconDefs = createPrimaryIconDefs(<AutomationFillMiniIcon />, <AutomationFillIcon />);
    const ExampleComponent: React.FC<Partial<CircleIconAvatarPrimaryPresentationOptions>> = ({ color = "pink", size = "sizing-36", ...props }) => {
        return (<CircleIconAvatarPrimaryPresentation color={color} iconDefs={{
                ...iconDefs,
                "sizing-16": null,
                "sizing-120": null,
            }} size={size} {...props}/>);
    };
    suite("sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size}/>);
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach((color: AvatarCustomizationColor) => {
            example(color, () => <ExampleComponent color={color}/>);
        });
    });
    suite("options", () => {
        example("interactive", () => <ExampleComponent isInteractive/>);
        example("disabled", () => <ExampleComponent isDisabled/>);
    });
    suite("with more granular sizes", () => {
        const img = (size: AvatarSize) => {
            const src = avatarBodyAsset(AiTeammateAvatarBody.Blob, size);
            return <img src={src} alt="avatar body"/>;
        };
        const granularIconDefs = {
            "sizing-16": img("sizing-16"),
            "sizing-20": img("sizing-20"),
            "sizing-24": img("sizing-24"),
            "sizing-28": img("sizing-28"),
            "sizing-36": img("sizing-36"),
            "sizing-48": img("sizing-48"),
            "sizing-120": img("sizing-120"),
        };
        allAvatarSizes.forEach(size => example(size, () => {
            return (<CircleIconAvatarPrimaryPresentation color="blue-green" iconDefs={granularIconDefs} size={size}/>);
        }));
    });
});

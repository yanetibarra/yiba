import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allIconAvatarSizes, createNonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { TertiarySquircleIconAvatar } from "asana/web/ui/avatar/tertiary_squircle_icon_avatar";
import { TemplateIcon } from "asana/web/ui/icons/template_icon";
import { TemplateMiniIcon } from "asana/web/ui/icons/template_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TertiarySquircleIconAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const iconDefs = createNonPrimaryIconDefs(<TemplateMiniIcon />, <TemplateIcon />);
    suite("default", () => {
        allIconAvatarSizes.forEach(size => example(size, () => <TertiarySquircleIconAvatar iconDefs={iconDefs} size={size}/>));
    });
    suite("navigation style", () => {
        allIconAvatarSizes.forEach(size => example(`navigation style ${size}`, () => (<TertiarySquircleIconAvatar iconDefs={iconDefs} size={size} isNavigation/>)));
    });
});

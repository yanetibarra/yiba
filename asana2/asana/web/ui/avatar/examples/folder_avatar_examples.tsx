import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { FolderAvatar } from "asana/web/ui/avatar/folder_avatar";
import { allAvatarColors } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FolderAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => <FolderAvatar size={size} color="hot-pink"/>);
        });
    });
    suite("Colors", () => {
        allAvatarColors.forEach(color => {
            example(color, () => <FolderAvatar size="sizing-36" color={color}/>);
        });
    });
});

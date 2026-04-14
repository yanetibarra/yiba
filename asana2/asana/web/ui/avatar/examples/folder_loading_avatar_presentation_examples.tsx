import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { FolderLoadingAvatarPresentation } from "asana/web/ui/avatar/presentation/folder_loading_avatar_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FolderLoadingAvatarPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => <FolderLoadingAvatarPresentation size={size}/>);
        });
    });
});

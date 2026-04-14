import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { FolderAvatarPresentation } from "asana/web/ui/avatar/presentation/folder_avatar_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "FolderAvatarPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    example("default", () => {
        return <FolderAvatarPresentation size="sizing-36" color="hot-pink"/>;
    });
    example("interactive", () => {
        return (<FolderAvatarPresentation size="sizing-36" isInteractive tabIndex={0} color="hot-pink"/>);
    });
    example("disabled", () => {
        return <FolderAvatarPresentation color="hot-pink" size="sizing-36" isDisabled/>;
    });
    example("interactive & disabled", () => {
        return (<FolderAvatarPresentation size="sizing-36" isInteractive isDisabled color="hot-pink"/>);
    });
    suite("sizes", () => {
        allAvatarSizes.map(size => {
            example(size, () => {
                return <FolderAvatarPresentation size={size} color="hot-pink"/>;
            });
        });
    });
});

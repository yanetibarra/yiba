import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AsanaPillAvatarPhoto, type AsanaPillAvatarPhotoSize, } from "asana/web/ui/pills/pill_avatar_photo/asana_pill_avatar_photo";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "AsanaPillAvatarPhoto",
    category: "Sol pills",
}, s => s.install(uiServiceSet), t => {
    const render = (size: AsanaPillAvatarPhotoSize) => {
        return <AsanaPillAvatarPhoto size={size} services={t.services}/>;
    };
    example("small", () => {
        return render("small");
    });
    example("medium", () => {
        return render("medium");
    });
});

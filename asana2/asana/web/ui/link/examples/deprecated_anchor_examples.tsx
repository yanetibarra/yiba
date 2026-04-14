import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PlusIcon } from "asana/web/ui/icons/plus_icon";
import { type DeprecatedAnchorProps, DeprecatedAnchor } from "asana/web/ui/link/deprecated_anchor";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedAnchor",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<DeprecatedAnchorProps> = {}) {
        return (<DeprecatedAnchor href="/" target="_blank" {...props}>
                    This is a deprecated anchor. It renders OLD primary link styles.
                </DeprecatedAnchor>);
    }
    example("default", () => {
        return render();
    });
    example("with an icon", () => {
        return render({
            children: (<>
                        <PlusIcon /> this is a link with an icon. By default, the old primary style
                        link doesn't apply the fill 👻. But this should probably be rendering a
                        SubtleButton instead anyway!
                    </>),
        });
    });
});

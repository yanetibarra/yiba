import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as NavIcons from "asana/web/ui/icons/nav_icons";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "NavIcons",
    category: "Sol icons",
}, s => s.install(uiServiceSet), t => {
    const sortedIconNames = Object.keys(NavIcons).sort();
    sortedIconNames.forEach((iconName: string) => {
        example(iconName, () => {
            const Icon = (NavIcons as any)[iconName];
            return <Icon ariaLabel={`aria label for ${iconName}`}/>;
        });
    });
});

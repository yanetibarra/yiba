import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as MiniIcons from "asana/web/ui/icons/mini_icons";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MiniIcons",
    category: "Sol icons",
    ownership: "Sol",
    status: "Stable",
    a11yStatus: "Accessible",
}, s => s.install(uiServiceSet), t => {
    function render(iconName: string, props: {}) {
        const Icon = (MiniIcons as any)[iconName];
        return <Icon {...props}/>;
    }
    const sortedIconNames = Object.keys(MiniIcons).sort();
    sortedIconNames.forEach((iconName: string) => {
        example(`${iconName}, small`, () => {
            return render(iconName, {
                size: "small",
                ariaLabel: `aria label for ${iconName}`,
            });
        });
        example(`${iconName}, large`, () => {
            return render(iconName, {
                size: "large",
                ariaLabel: `aria label for ${iconName}`,
            });
        });
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as EnhancedIcons from "asana/web/ui/icons/enhanced_icons/enhanced_icons";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "EnhancedIcons",
    category: "Sol icons",
    ownership: "Sol",
    status: "Stable",
    a11yStatus: "Accessible",
}, s => s.install(uiServiceSet), t => {
    function render(iconName: string, props: {}) {
        const Icon = (EnhancedIcons as any)[iconName];
        return (<Icon services={t.services} ariaLabel={`aria label for ${iconName}`} color="blue" {...props}/>);
    }
    const sortedIconNames = Object.keys(EnhancedIcons).sort();
    sortedIconNames.forEach((iconName: string) => {
        suite(iconName, () => {
            example(`${iconName}, small`, () => {
                return render(iconName, {
                    size: "small",
                });
            });
            example(`${iconName}, medium`, () => {
                return render(iconName, {
                    size: "medium",
                });
            });
            example(`${iconName}, large`, () => {
                return render(iconName, {
                    size: "large",
                });
            });
        });
    });
});

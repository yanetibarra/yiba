import { ListCustomizationIcon } from "asana/web/project/project_customization/customization_icons/list_customization_icon";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StaticChipIcon, type StaticChipIconSize, } from "asana/web/ui/page_headers/static_chip_icon/static_chip_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "StaticChipIcon",
    category: "Sol page headers",
}, s => s.install(uiServiceSet), t => {
    (["20", "28", "36"] as StaticChipIconSize[]).forEach(size => {
        suite(`size: ${size}px`, () => {
            example("static chip with icon", () => {
                return (<StaticChipIcon color="red" size={size} services={t.services}>
                            <ListCustomizationIcon dimension={size === "20" ? "12" : "16"} color="red" services={t.services}/>
                        </StaticChipIcon>);
            });
        });
    });
});

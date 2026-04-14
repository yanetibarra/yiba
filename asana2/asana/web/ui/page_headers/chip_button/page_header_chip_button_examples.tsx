import { DomainDashboardChipWithIcon } from "asana/web/dashboard/common/views/domain_dashboard_chip_with_icon";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PageHeaderChipButton } from "asana/web/ui/page_headers/chip_button/page_header_chip_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "PageHeaderChipButton", category: "Sol page headers" }, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<PageHeaderChipButton a11yHint="test a11yhint" isExpanded={false} onClick={() => { }} chip={<DomainDashboardChipWithIcon services={t.services} icon="health" color="red" colorMode="none"/>} services={t.services}/>);
    });
    example("props.isExpanded = true", () => {
        return (<PageHeaderChipButton a11yHint="test a11yhint" isExpanded onClick={() => { }} chip={<DomainDashboardChipWithIcon services={t.services} icon="health" color="red" colorMode="none"/>} services={t.services}/>);
    });
});

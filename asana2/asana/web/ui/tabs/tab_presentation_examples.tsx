import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PortfolioNavIcon } from "asana/web/ui/icons/portfolio_nav_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { TabPresentation } from "asana/web/ui/tabs/tab_presentation";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TabPresentation",
    category: "Sol tabs",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return <TabPresentation label="Notifications" isSelected={false}/>;
    });
    example("selected", () => {
        return <TabPresentation label="Notifications" isSelected/>;
    });
    example("children, text", () => {
        return (<TabPresentation isSelected>
                    <Typography fontWeight="medium" size="medium">
                        custom children
                    </Typography>
                </TabPresentation>);
    });
    example("children, text and icon", () => {
        return (<TabPresentation isSelected>
                    <HStack gap="spacing-4">
                        <PortfolioNavIcon />
                        <Typography fontWeight="medium" size="medium">
                            custom children
                        </Typography>
                        <PortfolioNavIcon />
                    </HStack>
                </TabPresentation>);
    });
});

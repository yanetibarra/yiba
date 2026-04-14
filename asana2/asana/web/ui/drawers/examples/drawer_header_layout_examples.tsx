import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { DrawerHeaderLayout } from "asana/web/ui/drawers/presentation/drawer_header_layout";
import { ArrowLeftIcon } from "asana/web/ui/icons/arrow_left_icon";
import { CloseIcon } from "asana/web/ui/icons/close_icon";
import { ExpandIcon } from "asana/web/ui/icons/expand_icon";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DrawerHeaderLayout",
    category: "Sol drawers",
}, s => s.install(uiServiceSet), t => {
    const ExampleHeading: React.FC<{
        children: React.ReactNode;
    }> = ({ children }) => (<Heading as="h2" level="h5">
                {children}
            </Heading>);
    const ExampleTemplateSlot: React.FC<{
        children: React.ReactNode;
    }> = ({ children }) => (<HStack align="center" className="DrawerHeaderLayoutExamples-templateSlot">
                {children}
            </HStack>);
    example("template", () => {
        return (<div className="DrawerHeaderLayoutExamples">
                    <DrawerHeaderLayout backButton={<ExampleTemplateSlot>back</ExampleTemplateSlot>} closeButton={<ExampleTemplateSlot>close</ExampleTemplateSlot>}>
                        <ExampleTemplateSlot>children</ExampleTemplateSlot>
                    </DrawerHeaderLayout>
                </div>);
    });
    example("with back button", () => {
        return (<div className="DrawerHeaderLayoutExamples">
                    <DrawerHeaderLayout backButton={<SubtleIconButton icon={<ArrowLeftIcon />} aria-label="Back" services={t.services}/>}>
                        <ExampleHeading>Posted 2 days ago</ExampleHeading>
                    </DrawerHeaderLayout>
                </div>);
    });
    example("with extra action buttons", () => {
        return (<div className="DrawerHeaderLayoutExamples">
                    <DrawerHeaderLayout closeButton={<>
                                <SubtleIconButton icon={<ExpandIcon />} aria-label="Expand" services={t.services}/>
                                <SubtleIconButton icon={<MoreIcon />} aria-label="More" services={t.services}/>
                                <SubtleIconButton icon={<CloseIcon />} aria-label="Close" services={t.services}/>
                            </>}>
                        <ExampleHeading>Posted 2 days ago</ExampleHeading>
                    </DrawerHeaderLayout>
                </div>);
    });
    example("default layout", () => {
        return (<div className="DrawerHeaderLayoutExamples">
                    <DrawerHeaderLayout closeButton={<SubtleIconButton icon={<CloseIcon />} aria-label="Close" services={t.services}/>}>
                        <ExampleHeading>Posted 2 days ago</ExampleHeading>
                    </DrawerHeaderLayout>
                </div>);
    });
});

import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { EmptyState } from "asana/web/ui/empty_state/empty_state";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { AccessBrickwallStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/access_brickwall_storytelling_illustration/access_brickwall_storytelling_illustration";
import { type TabListWithPanelProps, TabListWithPanel, } from "asana/web/ui/tabs/deprecated/tab_list_with_panel";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const tabAndPanelsSampleContent = (services: UiServiceSet) => [
    {
        label: "List",
        content: (<div className="TabListWithPanelExamples-customStyling">
                <Heading level="h4">{loremIpsum({ sentenceCount: 1 })}</Heading>
                <Typography size="medium">{loremIpsum({ sentenceCount: 1 })}</Typography>
                <div className="TabListWithPanelExamples-customStylingFormInput">
                    <Typography size="medium">Form input:</Typography>
                    <TextInput services={services}/>
                </div>
            </div>),
    },
    {
        label: "Board",
        content: (<div className="TabListWithPanelExamples-customStyling">
                <EmptyState heading={loremIpsum({ sentenceCount: 1 })} subHeading={loremIpsum({ sentenceCount: 1 })} StorytellingIllustrationComponent={AccessBrickwallStorytellingIllustration} services={services}/>
            </div>),
    },
    {
        label: "Calendar",
        content: (<Typography className="TabListWithPanelExamples-customStyling" size="medium">
                {loremIpsum({ sentenceCount: 1 })}
            </Typography>),
    },
    {
        label: "Files",
        content: (<div className="TabListWithPanelExamples-customStyling">
                <Typography size="medium">{loremIpsum({ sentenceCount: 1 })}</Typography>
                <div className="TabListWithPanelExamples-customStylingFormInput">
                    <Typography size="medium">Form input:</Typography>
                    <TextInput services={services}/>
                </div>
                <Typography size="medium">{loremIpsum({ sentenceCount: 1 })}</Typography>
            </div>),
    },
];
examplesSuite({
    name: "TabListWithPanel",
    category: "Sol tabs",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<TabListWithPanelProps>) {
        return (<TabListWithPanel ariaLabel="Example tabs" tabsAndPanels={[]} services={t.services} {...props}/>);
    }
    example("default", () => {
        return render({
            tabsAndPanels: tabAndPanelsSampleContent(t.services).map(sampleContent => ({
                tabLabel: sampleContent.label,
                renderPanelContent: () => sampleContent.content,
            })),
        });
    });
    example("small tab list", () => {
        return render({
            tabsAndPanels: tabAndPanelsSampleContent(t.services)
                .slice(2, 4)
                .map(sampleContent => ({
                tabLabel: sampleContent.label,
                renderPanelContent: () => sampleContent.content,
            })),
        });
    });
    example("initially selected tab index", () => {
        return render({
            initiallySelectedTabIndex: 3,
            tabsAndPanels: tabAndPanelsSampleContent(t.services).map(sampleContent => ({
                tabLabel: sampleContent.label,
                renderPanelContent: () => sampleContent.content,
            })),
        });
    });
    example("tab removed after mount", () => {
        const [tabsAndPanels, setTabsAndPanels] = React.useState(() => tabAndPanelsSampleContent(t.services));
        React.useEffect(() => {
            setTabsAndPanels(_ => _.splice(1, 2));
        }, []);
        return render({
            initiallySelectedTabIndex: 1,
            tabsAndPanels: tabsAndPanels.map(sampleContent => ({
                tabLabel: sampleContent.label,
                renderPanelContent: () => sampleContent.content,
            })),
        });
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MultiSectionProgressBar } from "asana/web/ui/progress_bar/multi_section_progress_bar";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "MultiSectionProgressBar",
}, s => s.install(uiServiceSet), t => {
    example("three sections", () => {
        const barSections = [
            {
                color: "#6583D8",
                value: 10,
                ariaLabel: "Section one details",
            },
            {
                color: "#B7BFEC",
                value: 10,
                ariaLabel: "Section two details",
            },
            {
                color: "#EFEFEF",
                value: 20,
                ariaLabel: "Section three details",
            },
        ];
        return (<MultiSectionProgressBar barSections={barSections} markerLocationInPercentage={50} services={t.services}/>);
    });
    example("three sections with tooltips", () => {
        const barSections = [
            {
                color: "#6583D8",
                value: 65,
                hoverContents: <Tooltip services={t.services}>Section one details</Tooltip>,
                ariaLabel: "Section one details",
            },
            {
                color: "#B7BFEC",
                value: 15,
                hoverContents: <Tooltip services={t.services}>Section two details</Tooltip>,
                ariaLabel: "Section two details",
            },
            {
                color: "#EFEFEF",
                value: 20,
                hoverContents: <Tooltip services={t.services}>Section three details</Tooltip>,
                ariaLabel: "Section three details",
            },
        ];
        return (<MultiSectionProgressBar barSections={barSections} markerLocationInPercentage={80} services={t.services}/>);
    });
    example("empty state", () => {
        const barSections = [
            {
                color: "#EFEFEF",
                value: 0,
                ariaLabel: "Empty section",
            },
        ];
        return (<MultiSectionProgressBar barSections={barSections} markerLocationInPercentage={0} services={t.services}/>);
    });
});

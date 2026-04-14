import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CheckboxCard } from "asana/web/ui/card/checkbox_card";
import { Legend } from "asana/web/ui/forms/checkable_inputs/legend";
import { VisualOnlyCheckbox } from "asana/web/ui/forms/checkable_inputs/visual_only_checkbox";
import { BoardsViewEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/boards_view_enhanced_icon";
import { ListViewEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/list_view_enhanced_icon";
import { TimelineViewEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/timeline_view_enhanced_icon";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { claim } from "asana/web/ui/util/unique_id";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "CheckboxCard",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    suite("States", () => {
        example("not selected", () => {
            return (<CheckboxCard className="CheckboxCardExamples-example" isSelected={false} value="example-1" onChange={Functions.noop} services={t.services}>
                        Require approval
                    </CheckboxCard>);
        });
        example("selected", () => {
            return (<CheckboxCard className="CheckboxCardExamples-example" isSelected value="example-2" onChange={Functions.noop} services={t.services}>
                        Require approval
                    </CheckboxCard>);
        });
        example("not selected, disabled", () => {
            return (<CheckboxCard className="CheckboxCardExamples-example" isSelected={false} isDisabled value="example-3" onChange={Functions.noop} services={t.services}>
                        Require approval
                    </CheckboxCard>);
        });
        example("selected, disabled", () => {
            return (<CheckboxCard className="CheckboxCardExamples-example" isSelected isDisabled value="example-4" onChange={Functions.noop} services={t.services}>
                        Require approval
                    </CheckboxCard>);
        });
    });
    suite("In groups, with multiple child elements", () => {
        example("without checkbox button", () => {
            const [listsSelected, setListsSelected] = React.useState(false);
            const [timelineSelected, setTimelineSelected] = React.useState(false);
            const [boardsSelected, setBoardsSelected] = React.useState(false);
            const descriptionIds = [0, 1, 2].map(_ => claim());
            return (<div>
                        
                        <fieldset>
                            <Legend className="CheckboxCardExamples-complexExampleHeading">
                                Choose your project tasks views
                            </Legend>{" "}
                            
                            <CheckboxCard className="CheckboxCardExamples-complexExample" ariaLabel="Lists" ariaDescribedby={descriptionIds[0]} value="lists" isSelected={listsSelected} onChange={e => {
                    e.preventDefault();
                    setListsSelected(!listsSelected);
                }} services={t.services}>
                                <ListViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="orange" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Lists
                                    </Heading>
                                    <Typography id={descriptionIds[0]} size="small" color="weak">
                                        Organize your tasks in list view
                                    </Typography>
                                </div>
                            </CheckboxCard>
                            
                            <CheckboxCard className="CheckboxCardExamples-complexExample" ariaLabel="Timeline" ariaDescribedby={descriptionIds[1]} value="timeline" isSelected={timelineSelected} onChange={e => {
                    e.preventDefault();
                    setTimelineSelected(!timelineSelected);
                }} services={t.services}>
                                <TimelineViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="green" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Timeline
                                    </Heading>
                                    <Typography id={descriptionIds[1]} size="small" color="weak">
                                        Organize your tasks in timeline view
                                    </Typography>
                                </div>
                            </CheckboxCard>
                            
                            <CheckboxCard className="CheckboxCardExamples-complexExample" ariaLabel="Boards" ariaDescribedby={descriptionIds[2]} value="boards" isSelected={boardsSelected} onChange={e => {
                    e.preventDefault();
                    setBoardsSelected(!boardsSelected);
                }} services={t.services}>
                                <BoardsViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="blue" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Boards
                                    </Heading>
                                    <Typography id={descriptionIds[2]} size="small" color="weak">
                                        Organize your tasks in board view
                                    </Typography>
                                </div>
                            </CheckboxCard>
                        </fieldset>
                    </div>);
        });
        example("with checkbox button", () => {
            const [listsSelected, setListsSelected] = React.useState(false);
            const [timelineSelected, setTimelineSelected] = React.useState(false);
            const [boardsSelected, setBoardsSelected] = React.useState(false);
            const descriptionIds = [0, 1, 2].map(_ => claim());
            return (<div>
                        
                        <fieldset>
                            <Legend className="CheckboxCardExamples-complexExampleHeading">
                                Choose your project tasks views
                            </Legend>{" "}
                            
                            <CheckboxCard className="CheckboxCardExamples-complexExample" ariaLabel="Lists" ariaDescribedby={descriptionIds[0]} value="lists" isSelected={listsSelected} onChange={() => setListsSelected(!listsSelected)} services={t.services}>
                                <VisualOnlyCheckbox checked={listsSelected} services={t.services}/>
                                <ListViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="orange" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Lists
                                    </Heading>
                                    <Typography id={descriptionIds[0]} size="small" color="weak">
                                        Organize your tasks in list view
                                    </Typography>
                                </div>
                            </CheckboxCard>
                            
                            <CheckboxCard className="CheckboxCardExamples-complexExample" ariaLabel="Timeline" ariaDescribedby={descriptionIds[1]} value="timeline" isSelected={timelineSelected} onChange={() => setTimelineSelected(!timelineSelected)} services={t.services}>
                                <VisualOnlyCheckbox checked={timelineSelected} services={t.services}/>
                                <TimelineViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="green" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Timeline
                                    </Heading>
                                    <Typography id={descriptionIds[1]} size="small" color="weak">
                                        Organize your tasks in timeline view
                                    </Typography>
                                </div>
                            </CheckboxCard>
                            
                            <CheckboxCard className="CheckboxCardExamples-complexExample" ariaLabel="Boards" ariaDescribedby={descriptionIds[2]} value="boards" isSelected={boardsSelected} onChange={() => setBoardsSelected(!boardsSelected)} services={t.services}>
                                <VisualOnlyCheckbox checked={boardsSelected} services={t.services}/>
                                <BoardsViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="blue" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Boards
                                    </Heading>
                                    <Typography id={descriptionIds[2]} size="small" color="weak">
                                        Organize your tasks in board view
                                    </Typography>
                                </div>
                            </CheckboxCard>
                        </fieldset>
                    </div>);
        });
    });
});

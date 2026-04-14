import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { RadioCard } from "asana/web/ui/card/radio_card";
import { Legend } from "asana/web/ui/forms/checkable_inputs/legend";
import { Radio } from "asana/web/ui/forms/checkable_inputs/radio";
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
    name: "RadioCard",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    suite("States", () => {
        example("not selected", () => {
            return (<RadioCard className="RadioCardExamples-example" isSelected={false} name="example-1" onBlur={Functions.noop} onCheck={Functions.noop} onFocus={Functions.noop} services={t.services}>
                        Public
                    </RadioCard>);
        });
        example("selected", () => {
            return (<RadioCard className="RadioCardExamples-example" isSelected name="example-2" onBlur={Functions.noop} onCheck={Functions.noop} onFocus={Functions.noop} services={t.services}>
                        Private
                    </RadioCard>);
        });
        example("not selected, disabled", () => {
            return (<RadioCard className="RadioCardExamples-example" isSelected={false} isDisabled name="example-3" onBlur={Functions.noop} onCheck={Functions.noop} onFocus={Functions.noop} services={t.services}>
                        Public
                    </RadioCard>);
        });
        example("selected, disabled", () => {
            return (<RadioCard className="RadioCardExamples-example" isSelected isDisabled name="example-4" onBlur={Functions.noop} onCheck={Functions.noop} onFocus={Functions.noop} services={t.services}>
                        Private
                    </RadioCard>);
        });
    });
    suite("In groups, with multiple child elements", () => {
        example("without radio button", () => {
            const [radioSelected, setRadioSelected] = React.useState(0);
            const descriptionIds = [0, 1, 2].map(_ => claim());
            return (<div>
                        
                        <fieldset>
                            <Legend className="RadioCardExamples-complexExampleHeading">
                                Choose your project tasks view
                            </Legend>
                            
                            <RadioCard className="RadioCardExamples-complexExample" isSelected={radioSelected === 0} name="radio_card" onCheck={() => setRadioSelected(0)} ariaLabel="Lists" ariaDescribedby={descriptionIds[0]} services={t.services}>
                                <ListViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="orange" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Lists
                                    </Heading>
                                    <Typography id={descriptionIds[0]} size="small" color="weak">
                                        Organize your tasks in list view
                                    </Typography>
                                </div>
                            </RadioCard>

                            
                            <RadioCard className="RadioCardExamples-complexExample" isSelected={radioSelected === 1} name="radio_card" onCheck={() => setRadioSelected(1)} ariaLabel="Timeline" ariaDescribedby={descriptionIds[1]} services={t.services}>
                                <TimelineViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="green" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Timeline
                                    </Heading>
                                    <Typography id={descriptionIds[1]} size="small" color="weak">
                                        Organize your tasks in timeline view
                                    </Typography>
                                </div>
                            </RadioCard>

                            
                            <RadioCard className="RadioCardExamples-complexExample" isSelected={radioSelected === 2} name="radio_card" onCheck={() => setRadioSelected(2)} ariaLabel="Boards" ariaDescribedby={descriptionIds[2]} services={t.services}>
                                <BoardsViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="blue" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Boards
                                    </Heading>
                                    <Typography id={descriptionIds[2]} size="small" color="weak">
                                        Organize your tasks in board view
                                    </Typography>
                                </div>
                            </RadioCard>
                        </fieldset>
                    </div>);
        });
        example("with radio button", () => {
            const [radioSelected, setRadioSelected] = React.useState(0);
            const descriptionIds = [0, 1, 2].map(_ => claim());
            return (<div>
                        
                        <fieldset>
                            <Legend className="RadioCardExamples-complexExampleHeading">
                                Choose your project tasks view
                            </Legend>
                            
                            <RadioCard className="RadioCardExamples-complexExample" isSelected={radioSelected === 0} name="outside_card" onCheck={() => setRadioSelected(0)} ariaLabel="Lists" ariaDescribedby={descriptionIds[0]} services={t.services}>
                                <AriaHidden>
                                    <Radio name="inside_radio" checked={radioSelected === 0} onChange={() => setRadioSelected(0)} tabIndex={-1} services={t.services}/>
                                </AriaHidden>
                                <ListViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="orange" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Lists
                                    </Heading>
                                    <Typography id={descriptionIds[0]} size="small" color="weak">
                                        Organize your tasks in list view
                                    </Typography>
                                </div>
                            </RadioCard>

                            
                            <RadioCard className="RadioCardExamples-complexExample" isSelected={radioSelected === 1} name="outside_card" onCheck={() => setRadioSelected(1)} ariaLabel="Timeline" ariaDescribedby={descriptionIds[1]} services={t.services}>
                                <AriaHidden>
                                    <Radio name="inside_radio" checked={radioSelected === 1} onChange={() => setRadioSelected(1)} tabIndex={-1} services={t.services}/>
                                </AriaHidden>
                                <TimelineViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="green" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Timeline
                                    </Heading>
                                    <Typography id={descriptionIds[1]} size="small" color="weak">
                                        Organize your tasks in timeline view
                                    </Typography>
                                </div>
                            </RadioCard>

                            
                            <RadioCard className="RadioCardExamples-complexExample" isSelected={radioSelected === 2} name="outside_card" onCheck={() => setRadioSelected(2)} ariaLabel="Boards" ariaDescribedby={descriptionIds[2]} services={t.services}>
                                <AriaHidden>
                                    <Radio name="inside_radio" checked={radioSelected === 2} onChange={() => setRadioSelected(2)} tabIndex={-1} services={t.services}/>
                                </AriaHidden>
                                <BoardsViewEnhancedIcon className="RadioCardExamples-complexExampleIllustration" color="blue" size="small" services={t.services}/>
                                <div>
                                    <Heading level="h6" color="default" fontWeight="normal">
                                        Boards
                                    </Heading>
                                    <Typography id={descriptionIds[2]} size="small" color="weak">
                                        Organize your tasks in board view
                                    </Typography>
                                </div>
                            </RadioCard>
                        </fieldset>
                    </div>);
        });
    });
});

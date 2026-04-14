import { ThemeableInteractiveCardPresentation } from "asana/web/ui/card/internal/themeable_interactive_card_presentation";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Typography } from "asana/web/ui/typography/typography";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ThemeableInteractiveCardPresentation",
    category: "Sol cards",
}, s => s, t => {
    const renderNotSelectedExampleElement = () => {
        return (<div className="ThemeableInteractiveCardPresentationExamples-customThemeNotSelected">
                    <div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                        <Heading level="h6" color="default">
                            Upgrade to Asana Business
                        </Heading>
                        <Typography color="weak" size="medium">
                            You are currently on a free plan
                        </Typography>
                    </div>
                </div>);
    };
    const renderSelectedExampleElement = () => {
        return (<div className="ThemeableInteractiveCardPresentationExamples-customThemeSelected">
                    <div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                        <Heading level="h6" color="default">
                            Asana Enterprise
                        </Heading>
                        <Typography color="default" size="medium">
                            Supports custom fields, rules, and more
                        </Typography>
                    </div>
                </div>);
    };
    suite("Default theme", () => {
        example("not selected", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("selected", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled={false} element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("not selected - disabled", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("selected - disabled", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("not selected - invalid", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} isInvalid element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("selected - invalid", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled={false} isInvalid element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("not selected - invalid and disabled", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled isInvalid element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
        example("selected - invalid and disabled", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled isInvalid element={<div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                Add chart
                            </div>}/>);
        });
    });
    suite("Custom theme - not-selected states", () => {
        example("custom theme default - hover to see hover state", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={renderNotSelectedExampleElement()}/>);
        });
        example("active - not overridden by hover", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} isActive element={renderNotSelectedExampleElement()}/>);
        });
        example("focused", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} isFocused element={renderNotSelectedExampleElement()}/>);
        });
        example("disabled", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled element={renderNotSelectedExampleElement()}/>);
        });
    });
    suite("Custom theme - selected states", () => {
        example("custom theme default - hover to see hover state", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled={false} element={renderSelectedExampleElement()}/>);
        });
        example("active - not overridden by hover", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled={false} isActive element={renderSelectedExampleElement()}/>);
        });
        example("focused", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled={false} isFocused element={renderSelectedExampleElement()}/>);
        });
        example("disabled", () => {
            return (<ThemeableInteractiveCardPresentation isSelected isDisabled element={renderSelectedExampleElement()}/>);
        });
    });
    suite("Custom styling", () => {
        example("custom border style on hover", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<div className="ThemeableInteractiveCardPresentationExamples-customStylingBorderStyle">
                                <div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                    <Heading level="h6" color="default">
                                        Bulbasaur
                                    </Heading>
                                    <Typography color="weak" size="medium">
                                        A grass type Pokémon
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom box shadow on hover", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<div className="ThemeableInteractiveCardPresentationExamples-customStylingBoxShadow">
                                <div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                    <Heading level="h6" color="default">
                                        Charmander
                                    </Heading>
                                    <Typography color="weak" size="medium">
                                        A fire type Pokémon
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom border width", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<div className="ThemeableInteractiveCardPresentationExamples-customStylingBorderWidth">
                                <div className="ThemeableInteractiveCardPresentationExamples-exampleContent">
                                    <Heading level="h6" color="default">
                                        Squirtle
                                    </Heading>
                                    <Typography color="weak" size="medium">
                                        A water type Pokémon
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("with custom hover and active states for child elements", () => {
            return (<ThemeableInteractiveCardPresentation isSelected={false} isDisabled={false} element={<HStack className="ThemeableInteractiveCardPresentationExamples-customHoverAndActiveStatesExamples" gap="spacing-8" align="center">
                                <CheckCircleIcon className="ThemeableInteractiveCardPresentationExamples-customHoverIcon"/>
                                <InlineText className="ThemeableInteractiveCardPresentationExamples-customHoverText">
                                    Doing great
                                </InlineText>
                            </HStack>}/>);
        });
    });
});

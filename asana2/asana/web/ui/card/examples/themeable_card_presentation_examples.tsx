import { ThemeableCardPresentation } from "asana/web/ui/card/internal/themeable_card_presentation";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ThemeableCardPresentation",
    category: "Sol cards",
}, s => s, t => {
    suite("Default theme", () => {
        example("default", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-exampleContent">
                                Welcome to Asana
                            </div>}/>);
        });
        example("invalid - invalid border takes precedence", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-exampleContent">
                                Welcome to Asana
                            </div>} isInvalid/>);
        });
    });
    suite("Custom styling", () => {
        example("custom background and border color", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-withCustomTheme">
                                <div className="ThemeableCardPresentationExamples-customExampleContent">
                                    <Heading level="h5">Welcome to Asana</Heading>
                                    <Typography color="weak" size="medium">
                                        You're going to love it here
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom border style", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-withCustomThemeBorderStyle">
                                <div className="ThemeableCardPresentationExamples-customExampleContent">
                                    <Heading level="h5">Welcome to Asana</Heading>
                                    <Typography color="weak" size="medium">
                                        You're going to love it here
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom box shadow", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-withCustomThemeBorderShadow">
                                <div className="ThemeableCardPresentationExamples-customExampleContent">
                                    <Heading level="h5">Welcome to Asana</Heading>
                                    <Typography color="weak" size="medium">
                                        You're going to love it here
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom border width", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-withCustomThemeBorderWidth">
                                <div className="ThemeableCardPresentationExamples-customExampleContent">
                                    <Heading level="h5">Welcome to Asana</Heading>
                                    <Typography color="weak" size="medium">
                                        You're going to love it here
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom border radius", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-withCustomThemeBorderRadius">
                                <div className="ThemeableCardPresentationExamples-customExampleContent">
                                    <Heading level="h5">Welcome to Asana</Heading>
                                    <Typography color="weak" size="medium">
                                        You're going to love it here
                                    </Typography>
                                </div>
                            </div>}/>);
        });
        example("custom background image", () => {
            return (<ThemeableCardPresentation element={<div className="ThemeableCardPresentationExamples-withCustomBackgroundImage">
                                <div className="ThemeableCardPresentationExamples-customExampleContent">
                                    <Heading level="h5">Welcome to Asana</Heading>
                                    <Typography color="weak" size="medium">
                                        You're going to love it here
                                    </Typography>
                                </div>
                            </div>}/>);
        });
    });
});

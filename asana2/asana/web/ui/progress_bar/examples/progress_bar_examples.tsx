import { ProgressBar } from "asana/web/ui/progress_bar/progress_bar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ProgressBar",
    category: "Sol loading indicators",
}, s => s, t => {
    const renderWithinContainer = (child: React.ReactElement<{}>) => {
        return (<div style={{
                width: 100,
            }}>
                    {child}
                </div>);
    };
    suite("Default styles", () => {
        example("0%", () => {
            return renderWithinContainer(<ProgressBar percentage={0}/>);
        });
        example("50%", () => {
            return renderWithinContainer(<ProgressBar percentage={0.5}/>);
        });
        example("100%", () => {
            return renderWithinContainer(<ProgressBar percentage={1}/>);
        });
        example("33%", () => {
            return renderWithinContainer(<ProgressBar percentage={0.33}/>);
        });
        example("73%", () => {
            return renderWithinContainer(<ProgressBar percentage={0.73}/>);
        });
    });
    suite("Style mixins", () => {
        example("grayIndicator", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-grayIndicator" percentage={0.65}/>);
        });
        example("halfOpacityIndicator", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-halfOpacityIndicator" percentage={0.65}/>);
        });
        example("onDarkBackground", () => {
            return (<div className="ProgressBarExamples-darkBackgroundContainer">
                        <div style={{ width: 100 }}>
                            <ProgressBar className="ProgressBarExamples-onDarkBackground" percentage={0.65}/>
                        </div>
                    </div>);
        });
        example("custom height (16px)", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-customHeight" percentage={0.65}/>);
        });
        example("custom color (selected-background-strong)", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-customColor" percentage={0.65}/>);
        });
        example("custom backgroundColor (selected-background)", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-customBackgroundColor" percentage={0.65}/>);
        });
        example("custom borderRadius (small)", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-customBorderRadius" percentage={0.65}/>);
        });
        example("combined styles", () => {
            return renderWithinContainer(<ProgressBar className="ProgressBarExamples-combined" percentage={0.65}/>);
        });
    });
});

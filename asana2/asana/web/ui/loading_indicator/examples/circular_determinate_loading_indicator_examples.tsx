import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LiveRegion } from "asana/web/ui/a11y/live_region";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { CircularDeterminateLoadingIndicator } from "asana/web/ui/loading_indicator/circular_determinate_loading_indicator";
import { HStack } from "asana/web/ui/stack/h_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CircularDeterminateLoadingIndicator",
    category: "Sol loading indicators",
}, s => s.install(uiServiceSet), t => {
    const LiveExample: React.FC<{
        shouldShowComplete?: boolean;
    }> = ({ shouldShowComplete = true, }) => {
        const [progress, setProgress] = React.useState<number>(0);
        const [isComplete, setIsComplete] = React.useState<boolean>(false);
        React.useEffect(() => {
            const interval = t.services.chronometer.interval(() => {
                setProgress(prevProgress => {
                    let nextProgress = prevProgress;
                    if (prevProgress >= 70) {
                        nextProgress += 30;
                    }
                    else if (prevProgress >= 30 && prevProgress < 40) {
                        nextProgress += 40;
                    }
                    else {
                        nextProgress = prevProgress + 10;
                    }
                    return nextProgress > 100 ? 0 : nextProgress;
                });
            }, 1000);
            return () => {
                interval.release();
            };
        }, []);
        return (<div>
                    <CircularDeterminateLoadingIndicator percentage={progress} onComplete={() => {
                setIsComplete(true);
                t.services.chronometer.timeout(() => {
                    setIsComplete(false);
                }, 350);
            }}/>
                    {shouldShowComplete && (<LiveRegion as="div" role="region" aria-live="polite">
                            <HStack className="CircularDeterminateLoadingIndicatorExamples-successText" justify="center">
                                <Typography color="success" size="medium">
                                    {isComplete ? "Complete!" : null}
                                </Typography>
                            </HStack>
                        </LiveRegion>)}
                </div>);
    };
    example("0%", () => {
        return <CircularDeterminateLoadingIndicator percentage={0}/>;
    });
    example("50%", () => {
        return <CircularDeterminateLoadingIndicator percentage={50}/>;
    });
    example("100%", () => {
        return <CircularDeterminateLoadingIndicator percentage={100}/>;
    });
    example("Live progress", () => {
        return <LiveExample />;
    });
    suite("Custom themes", () => {
        example("without a background track", () => {
            return (<CircularDeterminateLoadingIndicator className="CircularDeterminateLoadingIndicatorExamples-hiddenTrack" percentage={50}/>);
        });
        example("custom theme, inside a primary button", () => {
            return (<PrimaryButton icon={<CircularDeterminateLoadingIndicator className="CircularDeterminateLoadingIndicatorExamples-customTheme" size="small" percentage={50}/>} services={t.services}>
                        Processing
                    </PrimaryButton>);
        });
        example("custom theme, inverse", () => {
            return (<div className="CircularDeterminateLoadingIndicatorExamples-inverseThemeContainer">
                        <CircularDeterminateLoadingIndicator className="CircularDeterminateLoadingIndicatorExamples-inverseTheme" percentage={50}/>
                    </div>);
        });
    });
});

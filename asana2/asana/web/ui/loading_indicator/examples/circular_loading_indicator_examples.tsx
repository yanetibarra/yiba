import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LiveRegion } from "asana/web/ui/a11y/live_region";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { CircularLoadingIndicator } from "asana/web/ui/loading_indicator/circular_loading_indicator";
import { HStack } from "asana/web/ui/stack/h_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CircularLoadingIndicator",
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
                    <CircularLoadingIndicator services={t.services} percentage={progress} onComplete={() => {
                setIsComplete(true);
                t.services.chronometer.timeout(() => {
                    setIsComplete(false);
                }, 350);
            }}/>
                    {shouldShowComplete && (<LiveRegion as="div" role="region" aria-live="polite">
                            <HStack className="CircularLoadingIndicatorExamples-successText" justify="center">
                                <Typography color="success" size="medium">
                                    {isComplete ? "Complete!" : null}
                                </Typography>
                            </HStack>
                        </LiveRegion>)}
                </div>);
    };
    example("Showcasing both possible states", () => {
        return (<HStack gap="spacing-32">
                    <CircularLoadingIndicator services={t.services}/>
                    <LiveExample shouldShowComplete={false}/>
                </HStack>);
    });
    suite("Indeterminate", () => {
        example("default (medium size)", () => {
            return <CircularLoadingIndicator services={t.services}/>;
        });
        example("small size", () => {
            return <CircularLoadingIndicator services={t.services} size="small"/>;
        });
        example("default with hiddenCircularLoadingIndicatorText", () => {
            return (<CircularLoadingIndicator services={t.services} hiddenScreenReaderText="Loading tasks"/>);
        });
    });
    suite("Determinate", () => {
        example("0%", () => {
            return <CircularLoadingIndicator services={t.services} percentage={0}/>;
        });
        example("50%", () => {
            return <CircularLoadingIndicator services={t.services} percentage={50}/>;
        });
        example("100%", () => {
            return <CircularLoadingIndicator services={t.services} percentage={100}/>;
        });
        example("Live progress", () => {
            return <LiveExample />;
        });
    });
    suite("Custom themes", () => {
        example("without a background track", () => {
            return (<CircularLoadingIndicator className="CircularLoadingIndicatorExamples-hiddenTrack" services={t.services}/>);
        });
        example("custom theme, inside a primary button", () => {
            return (<PrimaryButton icon={<CircularLoadingIndicator className="CircularLoadingIndicatorExamples-customTheme" size="small" services={t.services}/>} services={t.services}>
                        Processing
                    </PrimaryButton>);
        });
        example("custom theme, inverse", () => {
            return (<div className="CircularLoadingIndicatorExamples-inverseThemeContainer">
                        <CircularLoadingIndicator className="CircularLoadingIndicatorExamples-inverseTheme" services={t.services}/>
                    </div>);
        });
    });
});

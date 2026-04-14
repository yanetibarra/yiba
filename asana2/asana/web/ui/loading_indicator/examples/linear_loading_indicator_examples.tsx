import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LiveRegion } from "asana/web/ui/a11y/live_region";
import { type LinearLoadingIndicatorProps, LinearLoadingIndicator, } from "asana/web/ui/loading_indicator/linear_loading_indicator";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Typography } from "asana/web/ui/typography/typography";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "LinearLoadingIndicator",
    category: "Sol loading indicators",
}, s => s.install(uiServiceSet), t => {
    const render = (props?: Partial<LinearLoadingIndicatorProps>) => {
        return (<div className="LinearLoadingIndicatorExamples">
                    <LinearLoadingIndicator services={t.services} {...props}/>
                </div>);
    };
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
                    {render({
                percentage: progress,
                onComplete: () => {
                    setIsComplete(true);
                    t.services.chronometer.timeout(() => {
                        setIsComplete(false);
                    }, 350);
                },
            })}
                    {shouldShowComplete && (<LiveRegion as="div" role="region" aria-live="polite">
                            <HStack className="LinearLoadingIndicatorExamples-successText" justify="center">
                                <Typography color="success" size="medium">
                                    {isComplete ? "Complete!" : null}
                                </Typography>
                            </HStack>
                        </LiveRegion>)}
                </div>);
    };
    example("Showcasing both possible states", () => {
        return (<VStack gap="spacing-8">
                    {render()}
                    <LiveExample shouldShowComplete={false}/>
                </VStack>);
    });
    suite("Indeterminate", () => {
        example("default", () => {
            return render();
        });
        example("default with hiddenScreenReaderText", () => {
            return render({ hiddenScreenReaderText: "Loading" });
        });
    });
    suite("Determinate", () => {
        example("0%", () => {
            return render({ percentage: 0 });
        });
        example("50%", () => {
            return render({ percentage: 50 });
        });
        example("100%", () => {
            return render({ percentage: 100 });
        });
        example("Live progress", () => {
            return <LiveExample />;
        });
    });
    suite("Morphing", () => {
        example("switching back and forth between indeterminate to determinate", () => {
            const [progress, setProgress] = React.useState<number | undefined>(undefined);
            React.useEffect(() => {
                const interval = t.services.chronometer.interval(() => {
                    setProgress(prevProgress => {
                        if (prevProgress === undefined) {
                            return 50;
                        }
                        else {
                            return undefined;
                        }
                    });
                }, 5000);
                return () => {
                    interval.release();
                };
            }, []);
            return render({ percentage: progress });
        });
    });
    suite("Custom theme", () => {
        example("with beta colors", () => {
            return render({ className: "LinearLoadingIndicatorExamples-betaColors" });
        });
        example("custom theme, inverse", () => {
            return (<div className="LinearLoadingIndicatorExamples-inverseThemeContainer">
                        {render({ className: "LinearLoadingIndicatorExamples-inverseTheme" })}
                    </div>);
        });
    });
});

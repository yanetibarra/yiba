import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { cx } from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
type DurationType = "small" | "large";
interface ContainerProps {
    children: React.ReactNode;
    onClick: () => void;
    services: UiServiceSet;
}
const Container = ({ children, onClick, services }: ContainerProps) => {
    return (<VStack align="center" gap="spacing-12">
            <HStack align="start">
                <HStack justify="center" className="DurationTokensExamples-container">
                    {children}
                </HStack>
            </HStack>
            <PrimaryButton services={services} onClick={onClick}>
                Animate
            </PrimaryButton>
        </VStack>);
};
interface BoxProps {
    isIn: boolean;
    durationType: DurationType;
}
const SlideInBox = ({ isIn, durationType }: BoxProps) => {
    return (<div className={cx({
            "DurationTokensExamples-slideInBox--isIn": isIn,
            "DurationTokensExamples-slideInBox--isOut": !isIn,
            "DurationTokensExamples-slideInBox--small": durationType === "small",
            "DurationTokensExamples-slideInBox--large": durationType === "large",
        }, "DurationTokensExamples-slideInBox", "DurationTokensExamples-basicBox")}/>);
};
const SlideOutBox = ({ isIn, durationType }: BoxProps) => {
    return (<div className={cx({
            "DurationTokensExamples-slideOutBox--isIn": isIn,
            "DurationTokensExamples-slideOutBox--isOut": !isIn,
            "DurationTokensExamples-slideOutBox--small": durationType === "small",
            "DurationTokensExamples-slideOutBox--large": durationType === "large",
        }, "DurationTokensExamples-slideOutBox", "DurationTokensExamples-basicBox")}/>);
};
const OpacityInBox = ({ isIn, durationType }: BoxProps) => {
    return (<div className={cx({
            "DurationTokensExamples-opacityInBox--isIn": isIn,
            "DurationTokensExamples-opacityInBox--isOut": !isIn,
            "DurationTokensExamples-opacityInBox--small": durationType === "small",
            "DurationTokensExamples-opacityInBox--large": durationType === "large",
        }, "DurationTokensExamples-opacityInBox", "DurationTokensExamples-basicBox")}/>);
};
const OpacityOutBox = ({ isIn, durationType }: BoxProps) => {
    return (<div className={cx({
            "DurationTokensExamples-opacityOutBox--isIn": isIn,
            "DurationTokensExamples-opacityOutBox--isOut": !isIn,
            "DurationTokensExamples-opacityOutBox--small": durationType === "small",
            "DurationTokensExamples-opacityOutBox--large": durationType === "large",
        }, "DurationTokensExamples-opacityOutBox", "DurationTokensExamples-basicBox")}/>);
};
const ScaleAndOpacityBox = ({ isIn, durationType }: BoxProps) => {
    return (<div className={cx({
            "DurationTokensExamples-scaleAndOpacityBox--isIn": isIn,
            "DurationTokensExamples-scaleAndOpacityBox--isOut": !isIn,
            "DurationTokensExamples-scaleAndOpacityBox--small": durationType === "small",
            "DurationTokensExamples-scaleAndOpacityBox--large": durationType === "large",
        }, "DurationTokensExamples-scaleAndOpacityBox", "DurationTokensExamples-basicBox")}/>);
};
examplesSuite({
    name: "DurationTokens",
    category: "Sol design tokens",
}, s => s.install(uiServiceSet), t => {
    const RESET_DELAY = 3000;
    const useEnter = () => {
        const timeoutRef = React.useRef(new ReleasableRef());
        const [isIn, setIsIn] = React.useState(false);
        const startAnimation = () => {
            setIsIn(true);
            timeoutRef.current.ensureReleased();
            timeoutRef.current.update(t.services.chronometer.timeout(() => setIsIn(false), RESET_DELAY));
        };
        const resetAnimation = () => {
            setIsIn(false);
            t.services.chronometer.timeout(() => startAnimation(), 100);
        };
        return {
            isIn,
            startAnimation: () => {
                if (!isIn) {
                    startAnimation();
                }
                else {
                    resetAnimation();
                }
            },
        };
    };
    const useExit = () => {
        const timeoutRef = React.useRef(new ReleasableRef());
        const [isIn, setIsIn] = React.useState(true);
        const startAnimation = () => {
            setIsIn(false);
            timeoutRef.current.ensureReleased();
            timeoutRef.current.update(t.services.chronometer.timeout(() => setIsIn(true), RESET_DELAY));
        };
        const resetAnimation = () => {
            setIsIn(true);
            t.services.chronometer.timeout(() => startAnimation(), 100);
        };
        return {
            isIn,
            startAnimation: () => {
                if (isIn) {
                    startAnimation();
                }
                else {
                    resetAnimation();
                }
            },
        };
    };
    const useToggle = () => {
        const [isIn, setIsIn] = React.useState(false);
        return {
            isIn,
            startAnimation: () => setIsIn(!isIn),
        };
    };
    suite("Default duration tokens", () => {
        example("Enter small", () => {
            const { isIn, startAnimation } = useEnter();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SlideInBox isIn={isIn} durationType="small"/>
                    </Container>);
        });
        example("Exit small", () => {
            const { isIn, startAnimation } = useExit();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SlideOutBox isIn={isIn} durationType="small"/>
                    </Container>);
        });
        example("Enter large", () => {
            const { isIn, startAnimation } = useEnter();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SlideInBox isIn={isIn} durationType="large"/>
                    </Container>);
        });
        example("Exit large", () => {
            const { isIn, startAnimation } = useExit();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SlideOutBox isIn={isIn} durationType="large"/>
                    </Container>);
        });
    });
    suite("Opacity duration tokens", () => {
        example("Opacity enter small", () => {
            const { isIn, startAnimation } = useEnter();
            return (<Container onClick={startAnimation} services={t.services}>
                        <OpacityInBox isIn={isIn} durationType="small"/>
                    </Container>);
        });
        example("Opacity exit small", () => {
            const { isIn, startAnimation } = useExit();
            return (<Container onClick={startAnimation} services={t.services}>
                        <OpacityOutBox isIn={isIn} durationType="small"/>
                    </Container>);
        });
        example("Opacity enter large", () => {
            const { isIn, startAnimation } = useEnter();
            return (<Container onClick={startAnimation} services={t.services}>
                        <OpacityInBox isIn={isIn} durationType="large"/>
                    </Container>);
        });
        example("Opacity exit large", () => {
            const { isIn, startAnimation } = useExit();
            return (<Container onClick={startAnimation} services={t.services}>
                        <OpacityOutBox isIn={isIn} durationType="large"/>
                    </Container>);
        });
    });
    suite("Multiple tokens at the same time", () => {
        example("Scale and opacity small", () => {
            const { isIn, startAnimation } = useToggle();
            return (<Container onClick={startAnimation} services={t.services}>
                        <ScaleAndOpacityBox isIn={isIn} durationType="small"/>
                    </Container>);
        });
        example("Scale and opacity large", () => {
            const { isIn, startAnimation } = useToggle();
            return (<Container onClick={startAnimation} services={t.services}>
                        <ScaleAndOpacityBox isIn={isIn} durationType="large"/>
                    </Container>);
        });
    });
});

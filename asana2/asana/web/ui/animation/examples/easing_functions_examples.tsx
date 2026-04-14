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
const SlideInBox = ({ isIn }: {
    isIn: boolean;
}) => {
    return (<div className={cx({
            "EasingFunctionsExamples-slideInBox--isIn": isIn,
            "EasingFunctionsExamples-slideInBox--isOut": !isIn,
        }, "EasingFunctionsExamples-slideInBox", "EasingFunctionsExamples-basicBox")}/>);
};
const SlideOutBox = ({ isIn }: {
    isIn: boolean;
}) => {
    return (<div className={cx({
            "EasingFunctionsExamples-slideOutBox--isIn": isIn,
            "EasingFunctionsExamples-slideOutBox--isOut": !isIn,
        }, "EasingFunctionsExamples-slideOutBox", "EasingFunctionsExamples-basicBox")}/>);
};
const PositionShiftBox = ({ isTop }: {
    isTop: boolean;
}) => {
    return (<div className={cx({
            "EasingFunctionsExamples-positionShiftBox--isTop": isTop,
            "EasingFunctionsExamples-positionShiftBox--isBottom": !isTop,
        }, "EasingFunctionsExamples-positionShiftBox", "EasingFunctionsExamples-basicBox")}/>);
};
const SizeChangeBox = ({ isShort }: {
    isShort: boolean;
}) => {
    return (<div className={cx({
            "EasingFunctionsExamples-sizeChangeBox--isShort": isShort,
            "EasingFunctionsExamples-sizeChangeBox--isTall": !isShort,
        }, "EasingFunctionsExamples-sizeChangeBox", "EasingFunctionsExamples-basicBox")}/>);
};
const OpacityOnlyBox = ({ isIn }: {
    isIn: boolean;
}) => {
    return (<div className={cx({
            "EasingFunctionsExamples-opacityOnlyBox--isIn": isIn,
            "EasingFunctionsExamples-opacityOnlyBox--isOut": !isIn,
        }, "EasingFunctionsExamples-opacityOnlyBox", "EasingFunctionsExamples-basicBox")}/>);
};
const ScaleAndOpacityBox = ({ isIn }: {
    isIn: boolean;
}) => {
    return (<div className={cx({
            "EasingFunctionsExamples-scaleAndOpacityBox--isIn": isIn,
            "EasingFunctionsExamples-scaleAndOpacityBox--isOut": !isIn,
        }, "EasingFunctionsExamples-scaleAndOpacityBox", "EasingFunctionsExamples-basicBox")}/>);
};
examplesSuite({
    name: "EasingFunctions",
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
    suite("Enter screen", () => {
        example("Enter screen", () => {
            const { isIn, startAnimation } = useEnter();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SlideInBox isIn={isIn}/>
                    </Container>);
        });
    });
    suite("Exit screen", () => {
        example("Exit screen", () => {
            const { isIn, startAnimation } = useExit();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SlideOutBox isIn={isIn}/>
                    </Container>);
        });
    });
    suite("On-screen change", () => {
        example("On-screen position change", () => {
            const { isIn: isTop, startAnimation } = useToggle();
            return (<Container onClick={startAnimation} services={t.services}>
                        <PositionShiftBox isTop={isTop}/>
                    </Container>);
        });
        example("Resize", () => {
            const { isIn: isStart, startAnimation } = useToggle();
            return (<Container onClick={startAnimation} services={t.services}>
                        <SizeChangeBox isShort={isStart}/>
                    </Container>);
        });
    });
    suite("Opacity enter/exit", () => {
        example("Opacity", () => {
            const { isIn, startAnimation } = useToggle();
            return (<Container onClick={startAnimation} services={t.services}>
                        <OpacityOnlyBox isIn={isIn}/>
                    </Container>);
        });
    });
    suite("Multiple tokens at the same time", () => {
        example("Scale and opacity at the same time", () => {
            const { isIn, startAnimation } = useToggle();
            return (<Container onClick={startAnimation} services={t.services}>
                        <ScaleAndOpacityBox isIn={isIn}/>
                    </Container>);
        });
    });
});

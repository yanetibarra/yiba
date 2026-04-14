import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DissolveTransition, type DissolveTransitionScale, } from "asana/web/ui/animation/dissolve_transition/dissolve_transition";
import { AvatarPhoto, AvatarPhotoSize } from "asana/web/ui/avatar/avatar_photo";
import { AvatarPlaceholder } from "asana/web/ui/avatar/avatar_placeholder";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { ChevronLeftMiniIcon } from "asana/web/ui/icons/chevron_left_mini_icon";
import { ChevronRightMiniIcon } from "asana/web/ui/icons/chevron_right_mini_icon";
import { BookEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/book_enhanced_icon";
import { LockEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/lock_enhanced_icon";
import { StarEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/star_enhanced_icon";
import { PauseCircleMiniIcon } from "asana/web/ui/icons/pause_circle_mini_icon";
import { PlayCircleMiniIcon } from "asana/web/ui/icons/play_circle_mini_icon";
import { Pill } from "asana/web/ui/pills/pill";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
type ExampleComponentProps = {
    children: React.ReactElement[];
    intervalMs?: number;
    scale: DissolveTransitionScale;
    services: UiServiceSet;
};
const ExampleComponent: React.FC<ExampleComponentProps> = ({ children, intervalMs = 3000, scale, services, }) => {
    const [slide, setSlide] = React.useState(0);
    const [autoplay, setAutoplay] = React.useState(true);
    const numSlides = children.length;
    React.useEffect(() => {
        if (autoplay) {
            const timer = services.chronometer.timeout(() => {
                setSlide((slide + 1) % numSlides);
            }, intervalMs);
            return () => {
                timer.release();
            };
        }
        else {
            return undefined;
        }
    }, [autoplay, slide, setSlide, numSlides, intervalMs, services]);
    return (<VStack align="center" gap="spacing-12">
            <HStack justify="center">
                <DissolveTransition scale={scale}>{children[slide]}</DissolveTransition>
            </HStack>
            <HStack align="center" gap="spacing-12" justify="space-between">
                <InlineText color="weak" style={{ width: 32 }}>
                    {slide + 1} / {numSlides}
                </InlineText>
                <HStack gap="spacing-4">
                    <SubtleIconButton aria-label="Show previous" icon={<ChevronLeftMiniIcon />} onClick={() => {
            setSlide(slide > 0 ? slide - 1 : numSlides - 1);
        }} services={services}/>
                    <SubtleIconButton aria-label={autoplay ? "Pause autoplay" : "Play autoplay"} icon={autoplay ? <PauseCircleMiniIcon /> : <PlayCircleMiniIcon />} onClick={() => setAutoplay(!autoplay)} services={services}/>
                    <SubtleIconButton aria-label="Show next" icon={<ChevronRightMiniIcon />} onClick={() => {
            setSlide((slide + 1) % numSlides);
        }} services={services}/>
                </HStack>
            </HStack>
        </VStack>);
};
examplesSuite({
    category: "Sol motion",
    name: "DissolveTransition",
    shouldSkipScreenshotTest: true,
}, s => s.install(uiServiceSet), t => {
    const scales: DissolveTransitionScale[] = ["default", "none"];
    scales.forEach((scale: DissolveTransitionScale) => {
        suite(`scale: ${scale}`, () => {
            example("image", () => {
                return (<ExampleComponent scale={scale} services={t.services}>
                            {[
                        <LockEnhancedIcon size="large" color="blue" services={t.services} key="0"/>,
                        <StarEnhancedIcon size="large" color="orange" services={t.services} key="1"/>,
                        <BookEnhancedIcon size="large" color="purple" services={t.services} key="2"/>,
                    ]}
                        </ExampleComponent>);
            });
            example("text", () => {
                return (<ExampleComponent scale={scale} services={t.services}>
                            {[
                        <Heading align="center" style={{ width: 120 }} as="div" level="h5" key="0">
                                    Working
                                </Heading>,
                        <Heading align="center" style={{ width: 120 }} as="div" level="h5" key="1">
                                    Completed
                                </Heading>,
                    ]}
                        </ExampleComponent>);
            });
            example("avatars", () => {
                return (<ExampleComponent scale={scale} services={t.services}>
                            {[
                        <div key="placeholder">
                                    <AvatarPlaceholder services={t.services} size={AvatarPhotoSize.Large}/>
                                </div>,
                        <div key="initials">
                                    <AvatarPhoto services={t.services} size={AvatarPhotoSize.Large} color="hot-pink" initials="XC"/>
                                </div>,
                        <div key="photo">
                                    <AvatarPhoto services={t.services} size={AvatarPhotoSize.Large} photoUrl="https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg"/>
                                </div>,
                    ]}
                        </ExampleComponent>);
            });
            example("pills", () => {
                return (<ExampleComponent scale={scale} services={t.services}>
                            {[
                        <div key="not-started">
                                    <Pill color="red" services={t.services}>
                                        Not started
                                    </Pill>
                                </div>,
                        <div key="working">
                                    <Pill color="yellow" services={t.services}>
                                        Working
                                    </Pill>
                                </div>,
                        <div key="done">
                                    <Pill color="green" services={t.services}>
                                        Completed
                                    </Pill>
                                </div>,
                    ]}
                        </ExampleComponent>);
            });
            example("⚠️ avoid large size discrepancies", () => {
                return (<ExampleComponent scale={scale} services={t.services}>
                            {[
                        <div key="not-started">
                                    <Pill color="red" services={t.services}>
                                        Work not yet started
                                    </Pill>
                                </div>,
                        <div key="done">
                                    <Pill color="green" services={t.services}>
                                        Done
                                    </Pill>
                                </div>,
                    ]}
                        </ExampleComponent>);
            });
        });
    });
});

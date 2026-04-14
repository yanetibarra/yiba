import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { type InverseSecondaryButtonProps, type InverseSecondaryButtonSize, InverseSecondaryButton, } from "asana/web/ui/buttons/inverse_secondary_button";
import { AutomationMiniIcon } from "asana/web/ui/icons/automation_mini_icon";
import { CheckIcon } from "asana/web/ui/icons/check_icon";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { LinkMiniIcon } from "asana/web/ui/icons/link_mini_icon";
import { LockIcon } from "asana/web/ui/icons/lock_icon";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { UnlockIcon } from "asana/web/ui/icons/unlock_icon";
import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import { InlineText } from "asana/web/ui/typography/inline_text";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "InverseSecondaryButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<InverseSecondaryButtonProps> & {
        ref?: React.Ref<HTMLDivElement>;
        key?: number;
    }) => {
        return (<div className="InverseSecondaryButtonExamples--theme">
                    <InverseSecondaryButton key={props.key} services={t.services} {...props}>
                        Button
                    </InverseSecondaryButton>
                </div>);
    };
    function defineExamples(size: InverseSecondaryButtonSize) {
        suite(`${size}`, () => {
            example(`${size}, with a label`, () => {
                return render({
                    children: "Button",
                    size,
                });
            });
            example(`${size}, with a left icon`, () => {
                return render({
                    icon: size === "medium" ? <AutomationMiniIcon /> : <RocketIcon />,
                    children: "Button",
                    size,
                });
            });
            example(`${size}, with a right icon`, () => {
                return render({
                    children: "Select one",
                    rightIcon: <ChevronDownMiniIcon />,
                    size,
                });
            });
            example(`${size}, disabled`, () => {
                return render({
                    children: "Don't click me",
                    isDisabled: true,
                    size,
                });
            });
            example(`${size}, disabled with an icon`, () => {
                return render({
                    children: "Don't click me",
                    isDisabled: true,
                    size,
                    icon: size === "medium" ? <AutomationMiniIcon /> : <RocketIcon />,
                });
            });
            example(`${size}, with a loading indicator`, () => {
                return render({
                    icon: <LoadingIndicator size={size === "xlarge" ? "medium" : "small"}/>,
                    children: "Wait for it",
                    isDisabled: true,
                    size,
                });
            });
            example(`${size}, with a temporary state shown on click`, () => {
                const [isCoolingDown, setIsCoolingDown] = React.useState(false);
                const linkIcon = size === "small" || size === "medium" ? <LinkMiniIcon /> : <LinkIcon />;
                const checkIcon = size === "small" || size === "medium" ? <CheckMiniIcon /> : <CheckIcon />;
                return render({
                    onClick: () => {
                        if (!isCoolingDown) {
                            setIsCoolingDown(!isCoolingDown);
                            if (!isCoolingDown) {
                                t.services.chronometer.timeout(() => {
                                    setIsCoolingDown(isCoolingDown);
                                }, 3000);
                            }
                        }
                    },
                    children: isCoolingDown ? "Link copied" : "Copy link",
                    icon: isCoolingDown ? checkIcon : linkIcon,
                    size,
                    services: t.services,
                });
            });
            example(`${size}, with a loading indicator shown on click`, () => {
                const [isLoading, setIsLoading] = React.useState(false);
                return render({
                    "aria-pressed": isLoading ?? false,
                    onClick: () => {
                        setIsLoading(!isLoading);
                        t.services.chronometer.timeout(() => {
                            setIsLoading(isLoading);
                        }, 3000);
                    },
                    tabIndex: isLoading ? 0 : undefined,
                    isDisabled: isLoading ? true : false,
                    children: isLoading ? "Creating project" : "Create project",
                    icon: isLoading ? (<LoadingIndicator size={size === "xlarge" ? "medium" : "small"}/>) : undefined,
                    size,
                    services: t.services,
                });
            });
            example(`${size}, swapping DOM nodes with a state change on click`, () => {
                const [hasBeenClicked, setHasBeenClicked] = React.useState(false);
                const [isPublic, setIsPublic] = React.useState(false);
                const ref = React.useRef<ButtonElement>(null);
                React.useEffect(() => {
                    if (hasBeenClicked) {
                        ref.current?.focus();
                    }
                }, [hasBeenClicked, isPublic]);
                const sharedProps: Partial<InverseSecondaryButtonProps> & {
                    ref: React.RefObject<ButtonElement>;
                } = {
                    size,
                    services: t.services,
                    onClick: () => {
                        setHasBeenClicked(true);
                        setIsPublic(!isPublic);
                    },
                    ref,
                };
                const button = isPublic
                    ? render({
                        key: 0,
                        children: "Make public",
                        icon: <UnlockIcon />,
                        ...sharedProps,
                    })
                    : render({
                        key: 1,
                        children: "Make private",
                        icon: <LockIcon />,
                        ...sharedProps,
                    });
                return button;
            });
            example(`${size}, with handled truncation`, () => {
                return (<div className={cx("InverseSecondaryButtonExamples--theme", "InverseSecondaryButtonExamples-fixedWidthParent")}>
                            <InverseSecondaryButton services={t.services} size={size} className="InverseSecondaryButtonExamples-fixedWidthChild">
                                {<InlineText overflow="truncate">
                                        This is a super long label that shouldn't exist but in case
                                        it does, we should handle overflow
                                    </InlineText>}
                            </InverseSecondaryButton>
                        </div>);
            });
        });
    }
    (["small", "medium", "large", "xlarge"] as const).map(size => defineExamples(size));
});

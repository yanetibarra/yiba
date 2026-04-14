import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type ThemeableButtonProps, ThemeableButton, } from "asana/web/ui/buttons/presentation/themeable_button";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { ArrowRightIcon } from "asana/web/ui/icons/icons";
import { CheckMiniIcon } from "asana/web/ui/icons/mini_icons";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ThemeableButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<ThemeableButtonProps>) {
        return (<ThemeableButton services={t.services} {...props}>
                    Button
                </ThemeableButton>);
    }
    (["small", "medium", "large", "xlarge"] as const).forEach(size => {
        suite(size, () => {
            example(`${size}, label only`, () => {
                return render({ children: "Label text", size });
            });
            example(`${size}, label and left icon`, () => {
                return render({
                    icon: <RocketIcon />,
                    children: "Label text",
                    size,
                });
            });
            example(`${size}, label and right icon`, () => {
                return render({
                    children: "Label text",
                    rightIcon: <ChevronDownMiniIcon />,
                    size,
                });
            });
            example(`${size}, label and both icons`, () => {
                return render({
                    icon: <RocketIcon />,
                    children: "Label text",
                    rightIcon: <ChevronDownMiniIcon />,
                    size,
                });
            });
        });
    });
    suite("with themes", () => {
        example(`same background and border color`, () => {
            return render({
                className: "ThemeableButtonExamples-primaryTheme",
                icon: <RocketIcon />,
                children: "Click me",
            });
        });
        example(`transparent background`, () => {
            return render({
                className: "ThemeableButtonExamples-subtleTheme",
                icon: <RocketIcon />,
                children: "Subtle",
            });
        });
        example(`different background and border colors`, () => {
            return render({
                className: "ThemeableButtonExamples-secondaryTheme",
                icon: <RocketIcon />,
                children: "Just a button",
            });
        });
        example(`with a rightIconFill that's different from normal fill`, () => {
            return render({
                className: "ThemeableButtonExamples-secondaryThemeRightIconFill",
                icon: <RocketIcon />,
                children: "Just a button",
                rightIcon: <RocketIcon />,
            });
        });
        example(`disabled, with disabled styling`, () => {
            return render({
                className: "ThemeableButtonExamples-primaryTheme",
                isDisabled: true,
                icon: <RocketIcon />,
                children: "Don't click me",
            });
        });
        example(`disabled, without styling`, () => {
            return render({
                className: "ThemeableButtonExamples-secondaryTheme",
                isDisabled: true,
                icon: <RocketIcon />,
                children: "Maybe click me?",
            });
        });
    });
    suite("with custom styling", () => {
        example(`with border radius`, () => {
            return render({
                className: "ThemeableButtonExamples-customStylingBorderRadius",
                icon: <RocketIcon />,
                children: "Label text",
            });
        });
        example(`without a border`, () => {
            return render({
                className: "ThemeableButtonExamples-customStylingBorderless",
                icon: <RocketIcon />,
                children: "Label text",
            });
        });
    });
    suite("stretched to fill container", () => {
        function renderInContainer(children: React.ReactNode) {
            return <div className="ThemeableButtonExamples-stretchContainer">{children}</div>;
        }
        example(`label only`, () => {
            return renderInContainer(render({
                children: "Label text",
            }));
        });
        example(`label and left icon`, () => {
            return renderInContainer(render({
                icon: <RocketIcon />,
                children: "Label text",
            }));
        });
        example(`label and right icon`, () => {
            return renderInContainer(render({
                children: "Label text",
                rightIcon: <ChevronDownMiniIcon />,
            }));
        });
        example(`label and both icons`, () => {
            return renderInContainer(render({
                icon: <RocketIcon />,
                children: "Label text",
                rightIcon: <ChevronDownMiniIcon />,
            }));
        });
    });
    suite("complex examples", () => {
        example(`with border radius, icon, and custom theme`, () => {
            return render({
                className: "ThemeableButtonExamples-complexExampleRoundedThemed",
                rightIcon: <ArrowRightIcon />,
                children: "Create",
            });
        });
        example(`with icon and success theme`, () => {
            return render({
                className: "ThemeableButtonExamples-complexExampleCompleted",
                icon: <CheckMiniIcon />,
                children: "Completed",
                size: "medium",
            });
        });
    });
});

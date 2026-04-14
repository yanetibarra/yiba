import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonBase } from "asana/web/ui/buttons/base/button_base";
import { type ButtonThemeablePresentationProps, ButtonThemeablePresentation, } from "asana/web/ui/buttons/presentation/button_themeable_presentation";
import { ArrowRightIcon } from "asana/web/ui/icons/arrow_right_icon";
import { CheckMiniIcon } from "asana/web/ui/icons/check_mini_icon";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonThemeablePresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<ButtonThemeablePresentationProps>) {
        return <ButtonThemeablePresentation services={t.services} {...props}/>;
    }
    function renderLink(props?: Partial<ButtonThemeablePresentationProps<"a">>) {
        return <ButtonThemeablePresentation as="a" services={t.services} {...props}/>;
    }
    suite("with ButtonBase element", () => {
        example(`label only`, () => {
            return render({ children: "Label text" });
        });
        example(`label and left icon`, () => {
            return render({
                icon: <RocketIcon />,
                children: "Label text",
            });
        });
        example(`label and right icon`, () => {
            return render({
                children: "Label text",
                rightIcon: <ChevronDownMiniIcon />,
            });
        });
        example(`label and both icons`, () => {
            return render({
                icon: <RocketIcon />,
                children: "Label text",
                rightIcon: <ChevronDownMiniIcon />,
            });
        });
        example(`just an icon`, () => {
            return render({
                icon: <RocketIcon />,
            });
        });
    });
    suite("with LinkBase element", () => {
        example(`label only`, () => {
            return renderLink({
                href: "https://asana.com",
                children: "Label text",
            });
        });
        example(`label and left icon`, () => {
            return renderLink({
                href: "https://asana.com",
                icon: <RocketIcon />,
                children: "Label text",
            });
        });
        example(`label and right icon`, () => {
            return renderLink({
                href: "https://asana.com",
                children: "Label text",
                rightIcon: <ChevronDownMiniIcon />,
            });
        });
        example(`label and both icons`, () => {
            return renderLink({
                href: "https://asana.com",
                icon: <RocketIcon />,
                children: "Label text",
                rightIcon: <ChevronDownMiniIcon />,
            });
        });
        example(`just an icon`, () => {
            return renderLink({
                href: "https://asana.com",
                icon: <RocketIcon />,
            });
        });
    });
    suite("ButtonBase with themes", () => {
        example(`same background and border color`, () => {
            return render({
                className: "ButtonThemeablePresentationExamples-primaryTheme",
                icon: <RocketIcon />,
                children: "Click me",
            });
        });
        example(`transparent background`, () => {
            return render({
                className: "ButtonThemeablePresentationExamples-subtleTheme",
                icon: <RocketIcon />,
                children: "Subtle",
            });
        });
        example(`different background and border colors`, () => {
            return render({
                className: "ButtonThemeablePresentationExamples-secondaryTheme",
                icon: <RocketIcon />,
                children: "Just a button",
            });
        });
        example(`with a rightIconFill that's different from normal fill`, () => {
            return render({
                className: "ButtonThemeablePresentationExamples-secondaryThemeRightIconFill",
                icon: <RocketIcon />,
                children: "Just a button",
                rightIcon: <RocketIcon />,
            });
        });
        example(`disabled, with disabled styling`, () => {
            return render({
                className: "ButtonThemeablePresentationExamples-primaryTheme",
                isDisabled: true,
                icon: <RocketIcon />,
                children: "Don't click me",
            });
        });
        example(`disabled, without styling`, () => {
            return render({
                className: "ButtonThemeablePresentationExamples-secondaryTheme",
                isDisabled: true,
                icon: <RocketIcon />,
                children: "Maybe click me?",
            });
        });
    });
    suite("LinkBase with themes", () => {
        example(`same background and border color`, () => {
            return renderLink({
                href: "https://asana.com",
                className: "ButtonThemeablePresentationExamples-primaryTheme",
                icon: <RocketIcon />,
                children: "Click me",
            });
        });
        example(`transparent background`, () => {
            return renderLink({
                href: "https://asana.com",
                className: "ButtonThemeablePresentationExamples-subtleTheme",
                icon: <RocketIcon />,
                children: "Subtle",
            });
        });
        example(`different background and border colors`, () => {
            return renderLink({
                href: "https://asana.com",
                className: "ButtonThemeablePresentationExamples-secondaryTheme",
                icon: <RocketIcon />,
                children: "Just a button",
            });
        });
        example(`with a rightIconFill that's different from normal fill`, () => {
            return renderLink({
                href: "https://asana.com",
                className: "ButtonThemeablePresentationExamples-secondaryThemeRightIconFill",
                icon: <RocketIcon />,
                children: "Just a button",
                rightIcon: <RocketIcon />,
            });
        });
        example(`disabled, with disabled styling`, () => {
            return renderLink({
                href: "https://asana.com",
                className: "ButtonThemeablePresentationExamples-primaryTheme",
                isDisabled: true,
                icon: <RocketIcon />,
                children: "Don't click me",
            });
        });
        example(`disabled, without styling`, () => {
            return renderLink({
                href: "https://asana.com",
                className: "ButtonThemeablePresentationExamples-secondaryTheme",
                isDisabled: true,
                icon: <RocketIcon />,
                children: "Maybe click me?",
            });
        });
    });
    suite("complex examples", () => {
        example(`with border radius, icon, and custom theme`, () => {
            return (<ButtonThemeablePresentation as={ButtonBase} services={t.services} className="ButtonThemeablePresentationExamples-complexExampleRoundedThemed" rightIcon={<ArrowRightIcon />} onClick={() => { }}>
                        Create
                    </ButtonThemeablePresentation>);
        });
        example(`with icon and success theme`, () => {
            return (<ButtonThemeablePresentation as={ButtonBase} services={t.services} className="ButtonThemeablePresentationExamples-complexExampleCompleted" icon={<CheckMiniIcon />} size="medium" onClick={() => { }}>
                        Create
                    </ButtonThemeablePresentation>);
        });
    });
});

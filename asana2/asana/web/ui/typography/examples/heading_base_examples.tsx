import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { HeadingBase } from "asana/web/ui/typography/base/heading_base";
import { useTypographyPresentation, type TypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "HeadingBase",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return <HeadingBase>I am the title</HeadingBase>;
    });
    const HeadingBaseAsH2Example = () => {
        const { children, ...props } = useTypographyPresentation({
            as: "h2",
            size: "h2",
            color: "default",
            fontWeight: "normal",
            children: "I am the title",
        });
        return <HeadingBase {...props}>{children}</HeadingBase>;
    };
    example("with h2 Typography style", () => {
        return <HeadingBaseAsH2Example />;
    });
    example("as=h3", () => {
        return <HeadingBase as="h4">I am the title</HeadingBase>;
    });
    example("as=span", () => {
        return <HeadingBase as="span">I am the title</HeadingBase>;
    });
    const HeadingBaseFocusableExample = React.forwardRef<HTMLHeadingElement>(({}, ref) => {
        const styleOptions: TypographyPresentationProps<"h3"> = {
            as: "h3",
            size: "h3",
            color: "default",
            fontWeight: "medium",
            children: "I am the title",
        };
        const htmlAttr = {
            tabIndex: -1,
            ref,
        };
        const initialProps = { ...styleOptions, ...htmlAttr };
        const { children, ...propsWithPresentationAttr } = useTypographyPresentation(initialProps);
        return <HeadingBase {...propsWithPresentationAttr}>{children}</HeadingBase>;
    });
    example("with h3 Typography style, focusable", () => {
        const ref = React.createRef<HTMLHeadingElement>();
        return (<div>
                    <SecondaryButton services={t.services} onClick={() => ref.current?.focus()}>
                        Focus heading
                    </SecondaryButton>
                    <HeadingBaseFocusableExample ref={ref}/>
                </div>);
    });
    example("as ScreenReaderOnly, level=3", () => {
        return (<HeadingBase as={ScreenReaderOnly} level={3}>
                    I am the title
                </HeadingBase>);
    });
});

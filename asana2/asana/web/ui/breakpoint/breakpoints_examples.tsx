import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { useBreakpointValue } from "asana/web/ui/breakpoint/use_breakpoint_value";
import { ColorTokenInjector } from "asana/web/ui/scss/tokens/color/default/color_token_injector";
import { type StackDirection, type StackGap, Stack } from "asana/web/ui/stack/stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({ name: "Breakpoints", shouldSkipScreenshotTest: true }, s => s.install(uiServiceSet), t => {
    example("current breakpoint using useBreakpointValue", () => {
        const Example = () => {
            const [pageWidth, setPageWidth] = React.useState(t.services.window.innerWidth);
            React.useEffect(() => {
                const listener = t.services.window.addEventListener("resize", () => {
                    setPageWidth(window.innerWidth);
                });
                return () => listener.release();
            }, []);
            const breakpointValue = useBreakpointValue({
                mobile: "mobile",
                tablet: "tablet",
                desktop: "desktop",
            });
            return (<div>
                        <div>Page width: {pageWidth}px</div>
                        <div>Breakpoint: {breakpointValue}</div>
                    </div>);
        };
        return <Example />;
    });
    example("responsive stack using useBreakpointValue", () => {
        const Example = () => {
            const Box = () => (<ColorTokenInjector render={computedTokens => (<div style={{
                        height: "100px",
                        width: "100px",
                        backgroundColor: computedTokens.get("primary-background-strong"),
                    }}/>)} services={t.services}/>);
            const direction = useBreakpointValue<StackDirection>({
                mobile: "column",
                tablet: "row",
                desktop: "row",
            });
            const gap = useBreakpointValue<StackGap>({
                mobile: "spacing-16",
                tablet: "spacing-16",
                desktop: "spacing-64",
            });
            return (<Stack direction={direction} align="stretch" justify="start" gap={gap}>
                        <Box />
                        <Box />
                        <Box />
                    </Stack>);
        };
        return <Example />;
    });
    example("breakpoint mixins", () => {
        return <div className="BreakpointExamples-sizeChangingBox"/>;
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { OverflowTooltipAnchor } from "asana/web/ui/tooltip/overflow/overflow_tooltip_anchor";
import { Heading } from "asana/web/ui/typography/heading";
import { TypographyPresentation } from "asana/web/ui/typography/presentation/typography_presentation";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
export const baseStyle: React.CSSProperties = {
    borderWidth: 2,
    borderColor: "black",
    borderStyle: "solid",
    margin: 4,
    padding: 4,
};
export const overflowStyle: React.CSSProperties = {
    ...baseStyle,
    maxWidth: 200,
};
examplesSuite({
    name: "OverflowTooltipAnchor",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    example("when text has sufficient space, there is no tooltip", () => {
        return (<div style={baseStyle}>
                    <OverflowTooltipAnchor tooltipContents="I would be in a tooltip, if I could!" services={t.services}>
                        <TypographyPresentation as="div" size="medium" overflow="truncate">
                            Hover on me, but not enough to overflow.
                        </TypographyPresentation>
                    </OverflowTooltipAnchor>
                </div>);
    });
    example("when text has insufficient space, tooltip shows on hover", () => {
        return (<div style={overflowStyle}>
                    <OverflowTooltipAnchor tooltipContents="Woah woah woah - this is way too much text - hold your horses - it
                        reminds me of German!" services={t.services}>
                        <TypographyPresentation as="div" size="medium" overflow="truncate">
                            Woah woah woah - this is way too much text - hold your horses - it
                            reminds me of German!
                        </TypographyPresentation>
                    </OverflowTooltipAnchor>
                </div>);
    });
    example("when multiline text has insufficient space, tooltip shows on hover", () => {
        return (<div style={overflowStyle}>
                    <OverflowTooltipAnchor tooltipContents="Woah woah woah - this is way too much text - hold your horses - it
                        reminds me of German!" services={t.services}>
                        <Typography maxLines={2} size="medium">
                            Woah woah woah - this is way too much text - hold your horses - it
                            reminds me of German!
                        </Typography>
                    </OverflowTooltipAnchor>
                </div>);
    });
    example("when heading has insufficient space, tooltip shows on hover", () => {
        return (<div style={overflowStyle}>
                    <OverflowTooltipAnchor tooltipContents="A project name that is too long to fit in the space provided" services={t.services}>
                        <Heading level="h2" overflow="truncate">
                            A project name that is too long to fit in the space provided
                        </Heading>
                    </OverflowTooltipAnchor>
                </div>);
    });
});

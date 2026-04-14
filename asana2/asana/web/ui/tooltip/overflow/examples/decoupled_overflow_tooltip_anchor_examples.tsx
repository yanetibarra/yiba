import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CheckboxWithLabel } from "asana/web/ui/forms/checkable_inputs/checkbox_with_label";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { VStack } from "asana/web/ui/stack/v_stack";
import { DecoupledOverflowTooltipAnchor } from "asana/web/ui/tooltip/overflow/decoupled_overflow_tooltip_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { example, suite } from "luna/web/testing/examples/examples";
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
    overflow: "hidden",
    textOverflow: "ellipsis",
    width: 100,
    whiteSpace: "nowrap",
};
examplesSuite({
    name: "DecoupledOverflowTooltipAnchor",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    example("without overflow in source ref, does not show on hover", () => {
        return (<DecoupledOverflowTooltipAnchor layer={<Tooltip services={t.services}>
                            I would be in a tooltip, if I could!
                        </Tooltip>} renderChildren={ref => {
                return (<div style={{ ...baseStyle, display: "flex" }}>
                                <div>
                                    When the child element on the far right does not overflow, even
                                    if other elements do, no tooltip shows.
                                </div>
                                <div style={{ ...overflowStyle, margin: "0 50px" }}>
                                    I overflow here with all of my text
                                </div>
                                <div ref={ref} style={baseStyle}>
                                    No overflow.
                                </div>
                            </div>);
            }} services={t.services}/>);
    });
    example("when overflowing in source ref, appears on anchor", () => {
        return (<DecoupledOverflowTooltipAnchor layer={<Tooltip services={t.services}>
                            You're going to come looking at this for something witty, but you'll be
                            disappointed.
                        </Tooltip>} renderChildren={ref => {
                return (<div style={{ ...baseStyle, display: "flex" }}>
                                <div style={{ margin: "0 50px" }}>
                                    When the child element on the far right does overflow, the
                                    tooltip appears on the entire component
                                </div>
                                <div ref={ref} style={overflowStyle}>
                                    You're going to come looking at this for something witty, but
                                    you'll be disappointed.
                                </div>
                            </div>);
            }} services={t.services}/>);
    });
    example("when overflowing in source ref, appears on anchor, small", () => {
        return (<DecoupledOverflowTooltipAnchor layer={<Tooltip services={t.services}>
                            You're going to come looking at this for something witty, but you'll be
                            disappointed.
                        </Tooltip>} renderChildren={ref => {
                return (<div style={{ border: baseStyle.border }}>
                                <div style={{ margin: "0 50px" }}>Anchor</div>
                                <div ref={ref} style={overflowStyle}>
                                    You're going to come looking at this for something witty, but
                                    you'll be disappointed.
                                </div>
                            </div>);
            }} services={t.services}/>);
    });
    suite("interactive examples", () => {
        example("when size changes, tooltip visibility is updated (ResizeObserver)", () => {
            const [isNarrow, setIsNarrow] = React.useState(false);
            return (<VStack gap="spacing-8" style={{ width: 400 }}>
                        <CheckboxWithLabel isChecked={isNarrow} onChange={() => setIsNarrow(!isNarrow)} services={t.services}>
                            Shrink width
                        </CheckboxWithLabel>
                        <DecoupledOverflowTooltipAnchor layer={<Tooltip services={t.services}>
                                    Shrink width to see the tooltip
                                </Tooltip>} renderChildren={ref => (<div ref={ref} style={{
                        ...overflowStyle,
                        width: isNarrow ? 100 : "100%",
                    }}>
                                    Shrink width to see the tooltip
                                </div>)} services={t.services}/>
                    </VStack>);
        });
        example("dynamic content with overflow detection (MutationObserver)", () => {
            const [content, setContent] = React.useState("Edit the content");
            return (<VStack gap="spacing-8" style={{ width: 400 }}>
                        <TextInput value={content} onChange={e => setContent(e.target.value)} services={t.services}/>
                        <DecoupledOverflowTooltipAnchor layer={<Tooltip services={t.services}>{content}</Tooltip>} renderChildren={ref => (<div ref={ref} style={overflowStyle}>
                                    {content}
                                </div>)} services={t.services}/>
                    </VStack>);
        });
    });
});

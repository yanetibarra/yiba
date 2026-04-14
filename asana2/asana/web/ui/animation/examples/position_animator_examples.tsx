import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PositionAnimator } from "asana/web/ui/animation/position_animator";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Lists from "luna/web/tsutil/lists";
import React from "react";
examplesSuite({
    name: "PositionAnimator",
    category: "Sol motion",
    shouldSkipScreenshotTest: true,
}, s => s.install(uiServiceSet), t => {
    const initialItems = ["🙃", "🗿", "🦄", "🍣"];
    const itemPool = [
        "🙃",
        "🗿",
        "🦄",
        "🍣",
        "🤔",
        "🚃",
        "🍊",
        "😺",
        "🐳",
        "🍵",
        "⛰",
        "🧘‍♀️",
        "🎠",
        "🛸",
        "🗽",
    ];
    example("Freeform canvas", () => {
        const [containerW, containerH] = [300, 300];
        const randomPositions = () => initialItems.map(() => ({
            x: Math.random() * (containerW - 20),
            y: Math.random() * (containerH - 20),
        }));
        const Container = () => {
            const [positions, setPositions] = React.useState(randomPositions());
            return (<div>
                        <SecondaryButton onClick={() => setPositions(randomPositions())} services={t.services}>
                            Randomize positions
                        </SecondaryButton>
                        <div style={{
                    width: containerW,
                    height: containerH,
                    border: "1px solid gainsboro",
                    marginTop: 12,
                }}>
                            {initialItems.map((x, index) => (<div key={x} style={{
                        position: "absolute",
                        transform: `translate(${positions[index].x}px, ${positions[index].y}px)`,
                        fontSize: "2em",
                    }}>
                                    <PositionAnimator animateOnChange={positions[index]} services={t.services}>
                                        {x}
                                    </PositionAnimator>
                                </div>))}
                        </div>
                    </div>);
        };
        return <Container />;
    });
    suite("List", () => {
        const Item = ({ onClick, style, children, }: {
            onClick: () => void;
            style?: React.CSSProperties;
            children?: React.ReactNode;
        }) => (<div style={{
                width: 52,
                height: 52,
                border: "1px solid coral",
                boxSizing: "border-box",
                borderRadius: 4,
                margin: 4,
                fontSize: "2em",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                ...style,
            }} onClick={onClick}>
                    {children}
                </div>);
        const List = ({ listStyle, itemStyle, }: {
            listStyle?: React.CSSProperties;
            itemStyle?: React.CSSProperties;
        }) => {
            const [items, setItems] = React.useState(initialItems);
            const pickRandom = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
            const pickUniqueRandom = <T,>(pool: T[], existing: T[]): T => {
                if (existing.length === pool.length) {
                    throw new Error("`existing` must be smaller than `pool`");
                }
                while (true) {
                    const candidate = pickRandom(pool);
                    if (existing.indexOf(candidate) === -1) {
                        return candidate;
                    }
                }
            };
            const shuffle = <T,>(arr: T[]): T[] => Lists.range(arr.length).reduce(res => [...res, pickUniqueRandom(arr, res)], []);
            return (<div style={{ minHeight: 300 }}>
                        <SecondaryButton onClick={() => setItems([pickUniqueRandom(itemPool, items), ...items])} services={t.services}>
                            Add item
                        </SecondaryButton>
                        <span style={{ marginLeft: 12 }}>
                            <SecondaryButton onClick={() => setItems(shuffle(items))} services={t.services}>
                                Shuffle
                            </SecondaryButton>
                        </span>
                        <div style={{ margin: "12px 0" }}>
                            <InlineText color="weak" size="medium">
                                Click on an item to remove it
                            </InlineText>
                        </div>
                        <div style={{
                    minHeight: 300,
                    ...listStyle,
                }}>
                            {...items.map((x, i) => (<PositionAnimator key={x} animateOnChange={{
                        index: i,
                    }} services={t.services}>
                                    <Item onClick={() => setItems(Lists.remove(items, x))} style={itemStyle}>
                                        {x}
                                    </Item>
                                </PositionAnimator>))}
                        </div>
                    </div>);
        };
        example("List", () => <List itemStyle={{ width: "100%" }}/>);
        example("Grid", () => (<List listStyle={{
                width: 180,
                display: "flex",
                flexWrap: "wrap",
                alignContent: "flex-start",
            }}/>));
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { BrandHeading, type BrandHeadingProps, brandHeadingLevelToStyle, } from "asana/web/ui/typography/brand_heading";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "BrandHeading",
    category: "Sol typography",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function renderTextSample({ children, level = "h4", descriptions = [], renderTypeScale = false, }: {
        level?: BrandHeadingProps["level"];
        children?: React.ReactNode;
        descriptions?: string[];
        renderTypeScale?: boolean;
    }) {
        return (<div className="ExamplesTextStyles-sample">
                    {children}
                    <ul className="ExamplesTextStyles-descriptionList">
                        {renderTypeScale ? (<li className="ExamplesTextStyles-descriptionItem">
                                <div className={`ExamplesTextStyles-typeScale--${level}`}/>
                            </li>) : null}
                        {descriptions.map((description, i) => {
                return (<li className="ExamplesTextStyles-descriptionItem" key={i}>
                                    {description}
                                </li>);
            })}
                    </ul>
                </div>);
    }
    example("level: a required prop that renders the associated heading tag and its styles", () => {
        const levels = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
        const levelProps = levels.map(level => {
            return brandHeadingLevelToStyle[level];
        });
        return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                        {levelProps.map((levelProp, index) => {
                const level = levels[index]!;
                return renderTextSample({
                    children: <BrandHeading level={level}>{level}</BrandHeading>,
                    level: levels[index],
                    renderTypeScale: true,
                    descriptions: [levelProp.fontWeight, levelProp.color],
                });
            })}
                    </div>);
    });
    example("align: an optional prop that controls text alignment", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "200px" }}>
                    {renderTextSample({
                children: (<BrandHeading align="left" level="h4">
                                left
                            </BrandHeading>),
                descriptions: ["align: left"],
            })}
                    {renderTextSample({
                children: (<BrandHeading align="center" level="h4">
                                center
                            </BrandHeading>),
                descriptions: ["align: center"],
            })}
                    {renderTextSample({
                children: (<BrandHeading align="right" level="h4">
                                right
                            </BrandHeading>),
                descriptions: ["align: right"],
            })}
                </div>);
    });
    example("as: an optional prop that overrides the semantic tag set by level", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "600px" }}>
                    {renderTextSample({
                descriptions: ["as: h2", "level: h5"],
                level: "h5",
                children: (<BrandHeading as="h2" level="h5">
                                This renders an H2 and the styles associated with an H5
                            </BrandHeading>),
            })}
                </div>);
    });
    example("color: an optional prop that controls the color rendered", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "200px" }}>
                    {renderTextSample({
                children: (<BrandHeading color="default" level="h4">
                                default text
                            </BrandHeading>),
                descriptions: ["color: default"],
            })}
                    {renderTextSample({
                children: (<BrandHeading color="weak" level="h4">
                                weak text
                            </BrandHeading>),
                descriptions: ["color: weak"],
            })}
                    {renderTextSample({
                children: (<BrandHeading color="primary" level="h4">
                                primary text
                            </BrandHeading>),
                descriptions: ["color: primary"],
            })}
                </div>);
    });
    suite("overflow: an optional prop to either truncate or wrap overflow text", () => {
        example('overflow: "truncate"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                        {renderTextSample({
                    level: "h5",
                    children: (<BrandHeading level="h5" overflow="truncate">
                                    Consequuntur earum harum odit praesentium libero omnis. Expedita
                                    iusto odit et atque aut sint numquam.
                                </BrandHeading>),
                })}
                    </div>);
        });
        example('overflow: "wrap"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: "600px" }}>
                        {renderTextSample({
                    level: "h5",
                    children: (<BrandHeading level="h5" overflow="wrap">
                                    Consequuntur earum harum odit praesentium libero omnis. Expedita
                                    iusto odit et atque aut sint numquam.
                                </BrandHeading>),
                })}
                    </div>);
        });
    });
});

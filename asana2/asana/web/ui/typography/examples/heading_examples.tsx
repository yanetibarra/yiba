import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { type HeadingProps, levelToStyle, Heading } from "asana/web/ui/typography/heading";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Heading",
    category: "Sol typography",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function renderTextSample({ children, level = "h4", descriptions = [], renderTypeScale = false, }: {
        level?: HeadingProps["level"];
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
            return levelToStyle[level];
        });
        return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                        {levelProps.map((levelProp, index) => {
                const level = levels[index]!;
                return renderTextSample({
                    children: <Heading level={level}>{level}</Heading>,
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
                children: (<Heading align="left" level="h4">
                                left
                            </Heading>),
                descriptions: ["align: left"],
            })}
                    {renderTextSample({
                children: (<Heading align="center" level="h4">
                                center
                            </Heading>),
                descriptions: ["align: center"],
            })}
                    {renderTextSample({
                children: (<Heading align="right" level="h4">
                                right
                            </Heading>),
                descriptions: ["align: right"],
            })}
                </div>);
    });
    example("as: an optional prop that overrides the semantic tag set by level", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "600px" }}>
                    {renderTextSample({
                descriptions: ["as: h2", "level: h5"],
                level: "h5",
                children: (<Heading as="h2" level="h5">
                                This renders an H2 and the styles associated with an H5
                            </Heading>),
            })}
                </div>);
    });
    example("color: an optional prop that controls the color rendered", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "200px" }}>
                    {renderTextSample({
                children: (<Heading color="default" level="h4">
                                default text
                            </Heading>),
                descriptions: ["color: default"],
            })}
                    {renderTextSample({
                children: (<Heading color="darkGray2" level="h4">
                                darkGray2 text
                            </Heading>),
                descriptions: ["color: darkGray2"],
            })}
                    {renderTextSample({
                children: (<Heading color="darkGray1" level="h4">
                                darkGray1 text
                            </Heading>),
                descriptions: ["color: darkGray1"],
            })}
                    {renderTextSample({
                children: (<Heading color="lightGray3" level="h4">
                                lightGray3 text
                            </Heading>),
                descriptions: ["color: lightGray3"],
            })}
                    {renderTextSample({
                children: (<Heading color="lightGray2" level="h4">
                                lightGray2 text
                            </Heading>),
                descriptions: ["color: lightGray2"],
            })}
                    {renderTextSample({
                children: (<Heading color="lightGray1" level="h4">
                                lightGray1 text
                            </Heading>),
                descriptions: ["color: lightGray1"],
            })}
                    {renderTextSample({
                children: (<Heading color="white" level="h4">
                                white text
                            </Heading>),
                descriptions: ["color: white"],
            })}
                </div>);
    });
    example("numericVariant: an optional prop that controls how numbers are rendered", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "200px" }}>
                    {renderTextSample({
                children: (<Heading level="h4" numericVariant="normal">
                                1234567890
                            </Heading>),
                descriptions: ["numeric variant: normal - default numbers"],
            })}
                    {renderTextSample({
                children: (<Heading level="h4" numericVariant="tabular">
                                1234567890
                            </Heading>),
                descriptions: ["numeric variant: tabular - numbers are uniformly spaced"],
            })}
                </div>);
    });
    suite("overflow: an optional prop to either truncate or wrap overflow text", () => {
        example('overflow: "truncate"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                        {renderTextSample({
                    level: "h5",
                    children: (<Heading level="h5" overflow="truncate">
                                    Consequuntur earum harum odit praesentium libero omnis. Expedita
                                    iusto odit et atque aut sint numquam.
                                </Heading>),
                })}
                    </div>);
        });
        example('overflow: "wrap"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: "600px" }}>
                        {renderTextSample({
                    level: "h5",
                    children: (<Heading level="h5" overflow="wrap">
                                    Consequuntur earum harum odit praesentium libero omnis. Expedita
                                    iusto odit et atque aut sint numquam.
                                </Heading>),
                })}
                    </div>);
        });
    });
    example("wrapStyle: an optional prop that controls how text is wrapped", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "600px" }}>
                    {renderTextSample({
                descriptions: ["Without wrapStyle"],
                children: (<Heading level="h5" wrapStyle={undefined}>
                                Consequuntur earum harum odit praesentium libero omnis. Expedita
                                iust aut sint numquam.
                            </Heading>),
                level: "h5",
            })}
                    {renderTextSample({
                descriptions: ['wrapStyle: "pretty"'],
                children: (<Heading level="h5" wrapStyle="pretty">
                                Consequuntur earum harum odit praesentium libero omnis. Expedita
                                iust aut sint numquam.
                            </Heading>),
            })}
                </div>);
    });
    example("focusable heading via tabIndex", () => {
        const ref = React.useRef<HTMLHeadingElement>(null);
        return (<div>
                    <SecondaryButton className="HeadingExamples-button" onClick={() => {
                if (ref.current) {
                    ref.current.focus();
                }
            }} services={t.services}>
                        Focus heading
                    </SecondaryButton>
                    {renderTextSample({
                children: (<Heading level="h3" tabIndex={-1} ref={ref}>
                                Focusable heading text
                            </Heading>),
                level: "h3",
            })}
                </div>);
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { VStack } from "asana/web/ui/stack/v_stack";
import { TypographyPresentation, type WhiteSpace, } from "asana/web/ui/typography/presentation/typography_presentation";
import type { TypographyPresentationProps } from "asana/web/ui/typography/presentation/typography_presentation";
import { loremIpsum } from "luna/web/test_data_generator";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
export const truncationContainerStyle: React.CSSProperties = {
    borderWidth: 1,
    borderColor: "black",
    borderStyle: "solid",
    margin: 4,
    padding: 4,
    maxWidth: 200,
};
function renderTextSample({ children, typeScale, descriptions = [], key, }: {
    children?: React.ReactNode;
    typeScale?: React.ReactNode;
    descriptions?: string[];
    key?: string;
}) {
    return (<div className="ExamplesTextStyles-sample" key={key}>
            {children}
            <ul className="ExamplesTextStyles-descriptionList">
                {typeScale}
                {descriptions.map((description: string) => {
            return (<li key={description} className="ExamplesTextStyles-descriptionItem">
                            {description}
                        </li>);
        })}
            </ul>
        </div>);
}
examplesSuite({
    name: "TypographyPresentation",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("numericVariant: an optional prop that controls how numbers are rendered", () => {
        return (<div className="ExamplesTextStyles" style={{ width: 200 }}>
                    {renderTextSample({
                children: (<TypographyPresentation numericVariant="normal">
                                1234567890
                            </TypographyPresentation>),
                descriptions: ["numericVariant: normal"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation numericVariant="tabular">
                                1234567890
                            </TypographyPresentation>),
                descriptions: ["numericVariant: tabular"],
            })}
                </div>);
    });
    example("size: an optional prop, which renders font-size and line-height pairings at different sizes", () => {
        const renderTypeScale = (size?: TypographyPresentationProps["size"]) => {
            return (<li className="ExamplesTextStyles-descriptionItem">
                            <div className={`ExamplesTextStyles-typeScale--${size}`}/>
                        </li>);
        };
        return (<div className="ExamplesTextStyles" style={{ width: 160 }}>
                        {renderTextSample({
                children: (<TypographyPresentation size="small">Small</TypographyPresentation>),
                typeScale: renderTypeScale("small"),
            })}
                        {renderTextSample({
                children: (<TypographyPresentation size="medium">
                                    Medium
                                </TypographyPresentation>),
                typeScale: renderTypeScale("medium"),
            })}
                        {renderTextSample({
                children: (<TypographyPresentation size="large">Large</TypographyPresentation>),
                typeScale: renderTypeScale("large"),
            })}
                        {renderTextSample({
                children: (<TypographyPresentation size="xlarge">
                                    XLarge
                                </TypographyPresentation>),
                typeScale: renderTypeScale("xlarge"),
            })}
                    </div>);
    });
    example("font weight: an optional prop, which renders font-weight in different weights", () => {
        const fontWeightExamplesVariants: TypographyPresentationProps["fontWeight"][] = [
            "light",
            "normal",
            "medium",
            "bold",
        ];
        return (<div className="ExamplesTextStyles" style={{ width: 200 }}>
                        {fontWeightExamplesVariants.map(fontWeight => renderTextSample({
                children: (<TypographyPresentation size="medium" fontWeight={fontWeight}>
                                        Font weight: {fontWeight}
                                    </TypographyPresentation>),
            }))}
                    </div>);
    });
    example("align: an optional prop that controls text alignment", () => {
        return (<div className="ExamplesTextStyles" style={{ width: 200 }}>
                    {renderTextSample({
                children: (<TypographyPresentation as="div" align="left">
                                align: left
                            </TypographyPresentation>),
            })}
                    {renderTextSample({
                children: (<TypographyPresentation as="div" align="center">
                                align: center
                            </TypographyPresentation>),
            })}
                    {renderTextSample({
                children: (<TypographyPresentation as="div" align="right">
                                align: right
                            </TypographyPresentation>),
            })}
                </div>);
    });
    suite("overflow: an optional prop to either truncate or wrap overflow text", () => {
        example('overflow: "truncate"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: 320 }}>
                        {renderTextSample({
                    children: (<SecondaryButton className="TypographyExamples-button--overflowTruncate" services={t.services}>
                                    <TypographyPresentation overflow="truncate">
                                        Lorem ipsum consequuntur earum harum odit praesentium libero
                                        omnis. Expedita iusto odit et atque aut sint numquam.
                                    </TypographyPresentation>
                                </SecondaryButton>),
                    descriptions: ["Truncate a button label"],
                })}
                    </div>);
        });
        example('overflow: "wrap"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: 320 }}>
                        {renderTextSample({
                    children: (<TypographyPresentation overflow="wrap">
                                    Lorem ipsum consequuntur earum harum odit praesentium libero
                                    omnis. Expedita iusto odit et atque aut sint numquam.
                                </TypographyPresentation>),
                })}
                    </div>);
        });
    });
    example("maxLines: an optional prop that controls the maximum number of lines of text to display before truncating", () => {
        const maxLinesExamplesVariants: TypographyPresentationProps["maxLines"][] = [
            1, 2, 3, 4, 5, 6,
        ];
        return (<div className="ExamplesTextStyles" style={{ width: 280 }}>
                        {maxLinesExamplesVariants.map(maxLines => renderTextSample({
                children: (<TypographyPresentation as="div" maxLines={maxLines}>
                                        {loremIpsum({ sentenceCount: 6 })}
                                    </TypographyPresentation>),
                descriptions: [`maxLines: ${maxLines}`],
            }))}
                    </div>);
    });
    example("wrapStyle: an optional prop that controls how text is wrapped", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "600" }}>
                    {renderTextSample({
                children: (<TypographyPresentation wrapStyle={undefined}>
                                Magna exercitation Lorem esse anim eu et Lorem quis mollit ea
                                ullamco. Et anim incididunt exercitation laboris do commodo nulla
                                elit irure consectetur non. Eu dolor incididunt adipisicing velit
                            </TypographyPresentation>),
                descriptions: ["wrapStyle: undefined"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation wrapStyle="pretty">
                                Magna exercitation Lorem esse anim eu et Lorem quis mollit ea
                                ullamco. Et anim incididunt exercitation laboris do commodo nulla
                                elit irure consectetur non. Eu dolor incididunt adipisicing velit
                            </TypographyPresentation>),
                descriptions: ['wrapStyle: "pretty"'],
            })}
                </div>);
    });
    suite("whiteSpace: an optional prop that controls how white space inside an element is handled", () => {
        const whiteSpaceValues: Array<WhiteSpace> = [
            "nowrap",
            "pre",
            "preLine",
            "preWrap",
            "breakSpaces",
        ];
        whiteSpaceValues.forEach(whiteSpace => {
            example(`whiteSpace: "${whiteSpace}"`, () => {
                const text1 = "Multiple    spaces    between    words\nAnd a new line\nWith    more    spaces";
                const text2 = "This is a very long line with    multiple    spaces that should wrap at some point when the container is narrow enough    and    has    trailing    spaces   ";
                const text3 = "Line with trailing spaces   \nAnother line with trailing spaces   \nFinal line   ";
                const text4 = "Normal text    with spaces\nNew line with    multiple    spaces    \nAnother line that is very long and should wrap when the container becomes narrow    with    spaces    at    the    end    ";
                return (<VStack gap="spacing-48" style={{ width: "100vw" }}>
                                {[text1, text2, text3, text4].map((textValue, index) => (<div key={index} className="ExamplesTextStyles">
                                        <div style={{ width: "200px" }}>
                                            {renderTextSample({
                            children: (<TypographyPresentation whiteSpace={whiteSpace}>
                                                        {textValue}
                                                    </TypographyPresentation>),
                            descriptions: [],
                        })}
                                        </div>
                                    </div>))}
                            </VStack>);
            });
        });
    });
    example("color: an optional prop that controls the color rendered", () => {
        return (<div className="ExamplesTextStyles" style={{ width: 280 }}>
                    {renderTextSample({
                children: (<TypographyPresentation color="default">
                                default text
                            </TypographyPresentation>),
                descriptions: ["color token: text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="weak">weak text</TypographyPresentation>),
                descriptions: ["color token: text-weak"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="disabled">
                                disabled text
                            </TypographyPresentation>),
                descriptions: ["color token: text-disabled"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="success">
                                success text
                            </TypographyPresentation>),
                descriptions: ["color token: success-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="danger">
                                danger text
                            </TypographyPresentation>),
                descriptions: ["color token: danger-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="warning">
                                warning text
                            </TypographyPresentation>),
                descriptions: ["color token: warning-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="upsell">
                                upsell text
                            </TypographyPresentation>),
                descriptions: ["color token: upsell-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="selected">
                                selected text
                            </TypographyPresentation>),
                descriptions: ["color token: selected-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="beta">beta text</TypographyPresentation>),
                descriptions: ["color token: beta-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="primary">
                                primary text
                            </TypographyPresentation>),
                descriptions: ["color token: primary-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="onHold">
                                on-hold text
                            </TypographyPresentation>),
                descriptions: ["color token: on-hold-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="successStrong">
                                success text strong
                            </TypographyPresentation>),
                descriptions: ["color token: success-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="dangerStrong">
                                danger text strong
                            </TypographyPresentation>),
                descriptions: ["color token: danger-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="warningStrong">
                                warning text strong
                            </TypographyPresentation>),
                descriptions: ["color token: warning-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="upsellStrong">
                                upsell text strong
                            </TypographyPresentation>),
                descriptions: ["color token: upsell-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="selectedStrong">
                                selected text strong
                            </TypographyPresentation>),
                descriptions: ["color token: selected-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="betaStrong">
                                beta text strong
                            </TypographyPresentation>),
                descriptions: ["color token: beta-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="primaryStrong">
                                primary text strong
                            </TypographyPresentation>),
                descriptions: ["color token: primary-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="onHoldStrong">
                                on-hold text strong
                            </TypographyPresentation>),
                descriptions: ["color token: on-hold-text-strong"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="inverse">
                                inverse text
                            </TypographyPresentation>),
                descriptions: ["color token: inverse-text"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="inverseWeak">
                                inverse text weak
                            </TypographyPresentation>),
                descriptions: ["color token: inverse-text-weak"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="inverseDisabled">
                                inverse text disabled
                            </TypographyPresentation>),
                descriptions: ["color token: inverse-text-disabled"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="foreground">
                                foreground text
                            </TypographyPresentation>),
                descriptions: ["color token: text-foreground"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="darkGray2">
                                darkGray2 text
                            </TypographyPresentation>),
                descriptions: ["color: $darkGray-2"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="darkGray1">
                                darkGray1 text
                            </TypographyPresentation>),
                descriptions: ["color: $darkGray-1"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="lightGray3">
                                lightGray3 text
                            </TypographyPresentation>),
                descriptions: ["color: $lightGray-3"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="lightGray2">
                                lightGray2 text
                            </TypographyPresentation>),
                descriptions: ["color: $lightGray-2"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="lightGray1">
                                lightGray1 text
                            </TypographyPresentation>),
                descriptions: ["color: $lightGray-1"],
            })}
                    {renderTextSample({
                children: (<TypographyPresentation color="white">
                                white text
                            </TypographyPresentation>),
                descriptions: ["color: white"],
            })}
                </div>);
    });
});

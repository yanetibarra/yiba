import { BrandHeadingPresentation, type BrandHeadingPresentationProps, type BrandHeadingPresentationSize, } from "asana/web/ui/typography/presentation/brand_heading_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "BrandHeadingPresentation",
    category: "Sol typography",
}, s => s, t => {
    function renderTextSample({ children, descriptions = [], }: {
        children?: React.ReactNode;
        descriptions?: string[];
    }) {
        return (<div className="ExamplesTextStyles-sample">
                    {children}
                    <ul className="ExamplesTextStyles-descriptionList">
                        {descriptions.map((description, i) => {
                return (<li className="ExamplesTextStyles-descriptionItem" key={i}>
                                    {description}
                                </li>);
            })}
                    </ul>
                </div>);
    }
    function render({ children = "Brand heading text", ...props }: Partial<BrandHeadingPresentationProps> = {}) {
        return (<BrandHeadingPresentation as="div" size="h4" {...props}>
                    {children}
                </BrandHeadingPresentation>);
    }
    example("size: Ghost-specific type scale for h1–h6", () => {
        const sizes: BrandHeadingPresentationSize[] = ["h1", "h2", "h3", "h4", "h5", "h6"];
        return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                    {sizes.map(size => renderTextSample({
                children: (<BrandHeadingPresentation as="div" size={size}>
                                    {size}
                                </BrandHeadingPresentation>),
                descriptions: [size],
            }))}
                </div>);
    });
    example("align: an optional prop that controls text alignment", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "200px" }}>
                    {renderTextSample({
                children: render({ align: "left" }),
                descriptions: ["align: left"],
            })}
                    {renderTextSample({
                children: render({ align: "center" }),
                descriptions: ["align: center"],
            })}
                    {renderTextSample({
                children: render({ align: "right" }),
                descriptions: ["align: right"],
            })}
                </div>);
    });
    example("color: an optional prop that controls the color rendered", () => {
        return (<div className="ExamplesTextStyles" style={{ width: "200px" }}>
                    {renderTextSample({
                children: render({ color: "default" }),
                descriptions: ["color: default"],
            })}
                    {renderTextSample({
                children: render({ color: "weak" }),
                descriptions: ["color: weak"],
            })}
                    {renderTextSample({
                children: render({ color: "primary" }),
                descriptions: ["color: primary"],
            })}
                </div>);
    });
    suite("overflow: an optional prop to either truncate or wrap overflow text", () => {
        example('overflow: "truncate"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                        {renderTextSample({
                    children: render({
                        overflow: "truncate",
                        children: "Consequuntur earum harum odit praesentium libero omnis. Expedita iusto odit et atque aut sint numquam.",
                    }),
                })}
                    </div>);
        });
        example('overflow: "wrap"', () => {
            return (<div className="ExamplesTextStyles" style={{ width: "300px" }}>
                        {renderTextSample({
                    children: render({
                        overflow: "wrap",
                        children: "Consequuntur earum harum odit praesentium libero omnis. Expedita iusto odit et atque aut sint numquam.",
                    }),
                })}
                    </div>);
        });
    });
});

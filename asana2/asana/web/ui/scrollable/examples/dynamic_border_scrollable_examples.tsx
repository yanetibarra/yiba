import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DynamicBorderScrollable } from "asana/web/ui/scrollable/dynamic_border_scrollable";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const aLineOfTheBeeMovie = "According to all known laws of aviation, there is no way a bee should be able to fly. It's wings are too small to get its fat little body off the ground. The bee, of course, flies anyway, because bees don't care what humans think is impossible.";
examplesSuite({
    name: "DynamicBorderScrollable",
    category: "Sol misc",
}, s => s.install(uiServiceSet), t => {
    const renderWithinContainer = ({ header, flexToFill, scrollableContent, footer, }: {
        header?: React.ReactNode;
        flexToFill?: boolean;
        scrollableContent: React.ReactNode;
        footer?: React.ReactNode;
    }, services: UiServiceSet) => {
        return (<div style={{
                display: "flex",
                flexDirection: "column",
                height: 300,
                width: 200,
            }}>
                    {header}
                    <DynamicBorderScrollable className={flexToFill ? "DynamicBorderScrollableExamples-flexContent" : undefined} services={services} renderScrollable={props => <Scrollable {...props}/>}>
                        {scrollableContent}
                    </DynamicBorderScrollable>
                    {footer}
                </div>);
    };
    const renderHeaderAndFooterVariationSuite = (scrollableContent: React.ReactNode) => {
        const header = "THIS IS A HEADER";
        const footer = "THIS IS A FOOTER";
        example("with header and footer", () => {
            return renderWithinContainer({
                header,
                flexToFill: true,
                scrollableContent,
                footer,
            }, t.services);
        });
        example("with header, no footer", () => {
            return renderWithinContainer({
                header,
                flexToFill: true,
                scrollableContent,
            }, t.services);
        });
        example("with footer, no header", () => {
            return renderWithinContainer({
                footer,
                flexToFill: true,
                scrollableContent,
            }, t.services);
        });
    };
    suite("short content", () => {
        example("with header and footer, don't flex to fill", () => {
            return renderWithinContainer({
                header: "THIS IS A HEADER",
                flexToFill: false,
                scrollableContent: aLineOfTheBeeMovie,
                footer: "THIS IS A FOOTER",
            }, t.services);
        });
        renderHeaderAndFooterVariationSuite(aLineOfTheBeeMovie);
    });
    suite("long content", () => {
        renderHeaderAndFooterVariationSuite(aLineOfTheBeeMovie.repeat(4));
    });
});

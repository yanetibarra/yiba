import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Sizing",
    ownership: "Sol",
    status: "Stable",
    category: "Sol design tokens",
    withoutMaxWidth: true,
}, s => s, t => {
    function render(title: string, subTitle: string, interval: string, ...children: React.ReactNode[]) {
        return (<div className="ExamplesSizingSamples-columnWithTitle">
                    <div className="ExamplesSizingSamples-titleContainer">
                        <div className="ExamplesSizingSamples-title">{title}</div>
                        <div className="ExamplesSizingSamples-subTitle">{subTitle}</div>
                        <div className="ExamplesSizingSamples-subTitle">{interval}</div>
                    </div>
                    {...children}
                </div>);
    }
    function renderSamples(sizes: string[]) {
        return (<div className="ExamplesSizingSamples-samples">
                    {sizes.map(size => {
                return (<div key={size} className={cx("ExamplesSizingSamples-sample", `ExamplesSizingSamples-sample--${size}`)}>
                                <div className="ExamplesSizingSamples-sampleBlock"/>
                                <div className="ExamplesSizingSamples-sampleNameContainer">
                                    <div className="ExamplesSizingSamples-sampleName">{size}</div>
                                    <div className="ExamplesSizingSamples-sampleSize"/>
                                </div>
                            </div>);
            })}
                </div>);
    }
    example("Variables", () => {
        return (<div className="ExamplesSizingSamples-samplesContainer">
                    {render("UI Elements", "Small", "4px intervals", renderSamples(["12", "16", "20", "24", "28", "32", "36", "40"]))}
                    {render("Toolbars, Rows", "Medium", "8px intervals", renderSamples(["48", "56", "64", "72", "80"]))}
                    {render("Layout, Cards", "Large", "", <div className="ExamplesSizingSamples-columns">
                            {renderSamples(["96", "120", "160", "200"])}
                            {renderSamples(["240", "280", "320"])}
                            {renderSamples(["360", "400", "480"])}
                            {renderSamples(["560", "640", "720"])}
                        </div>)}
                </div>);
    });
});

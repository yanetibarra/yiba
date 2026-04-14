import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Spacing",
    ownership: "Sol",
    status: "Stable",
    category: "Sol design tokens",
    withoutMaxWidth: true,
}, s => s, t => {
    function renderSpacingSample(spacing: string) {
        return (<div className={cx("ExamplesSpacingSamples-sample", `ExamplesSpacingSamples-sample--${spacing}`)}>
                    <div className="ExamplesSpacingSamples-sampleLine"/>
                    <div className="ExamplesSpacingSamples-sampleName">{spacing}</div>
                    <div className="ExamplesSpacingSamples-sampleValue"/>
                </div>);
    }
    example("Variables", () => {
        return (<div className="ExamplesSpacingSamples">
                    <div className="ExamplesSpacingSamples-legend">
                        <div className="ExamplesSpacingSamples-sampleName">$spacing-</div>
                        <div className="ExamplesSpacingSamples-sampleValue"/>
                    </div>
                    {...["4", "8", "12", "16", "24", "32", "48", "64", "80"].map(renderSpacingSample)}
                </div>);
    });
});

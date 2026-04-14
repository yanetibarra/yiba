import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "BorderRadiusTokens",
    ownership: "Sol",
    status: "Stable",
    category: "Sol design tokens",
}, s => s, t => {
    example("small", () => {
        return (<div className={cx("ExamplesBorderRadius-shape", "ExamplesBorderRadius-borderRadius--small")}/>);
    });
    example("medium", () => {
        return (<div className={cx("ExamplesBorderRadius-shape", "ExamplesBorderRadius-borderRadius--medium")}/>);
    });
    example("large", () => {
        return (<div className={cx("ExamplesBorderRadius-shape", "ExamplesBorderRadius-borderRadius--large")}/>);
    });
    example("xlarge", () => {
        return (<div className={cx("ExamplesBorderRadius-shape", "ExamplesBorderRadius-borderRadius--xlarge")}/>);
    });
});

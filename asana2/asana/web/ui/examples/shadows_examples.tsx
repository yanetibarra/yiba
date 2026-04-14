import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Shadows",
    ownership: "Sol",
    status: "Stable",
    category: "Sol design tokens",
}, s => s, t => {
    suite("BoxShadowColorTokens", () => {
        example("box-shadow-small", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-boxShadow--small")}/>
                    </div>);
        });
        example("box-shadow-medium", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-boxShadow--medium")}/>
                    </div>);
        });
        example("box-shadow-large", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-boxShadow--large")}/>
                    </div>);
        });
        example("box-shadow-large-dark", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-boxShadow--large", "ExamplesShadow--dark")}/>
                    </div>);
        });
        example("box-shadow-top-small", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-top--small")}/>
                    </div>);
        });
        example("box-shadow-top-small-inset", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-top--small", "ExamplesShadow--inset")}/>
                    </div>);
        });
        example("box-shadow-top-large", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-top--large")}/>
                    </div>);
        });
        example("box-shadow-bottom-small", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-bottom--small")}/>
                    </div>);
        });
        example("box-shadow-bottom-small-inset", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-bottom--small", "ExamplesShadow--inset")}/>
                    </div>);
        });
        example("box-shadow-marketing", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-marketing")}/>
                    </div>);
        });
    });
    suite("ElevationColorTokens", () => {
        example("elevation-small", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--small")}/>
                    </div>);
        });
        example("elevation-selected-small", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--small", "ExamplesShadow--selected")}/>
                    </div>);
        });
        example("elevation-danger-small", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--small", "ExamplesShadow--danger")}/>
                    </div>);
        });
        example("elevation-medium", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--medium")}/>
                    </div>);
        });
        example("elevation-medium-hover", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--medium", "ExamplesShadow--hover")}/>
                    </div>);
        });
        example("elevation-medium-active", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--medium", "ExamplesShadow--active")}/>
                    </div>);
        });
        example("elevation-selected-medium-hover", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--medium", "ExamplesShadow--hover", "ExamplesShadow--selected")}/>
                    </div>);
        });
        example("elevation-selected-medium-active", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--medium", "ExamplesShadow--active", "ExamplesShadow--selected")}/>
                    </div>);
        });
        example("elevation-large", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--large")}/>
                    </div>);
        });
        example("elevation-selected-large-active", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-elevation--large", "ExamplesShadow--selected", "ExamplesShadow--active")}/>
                    </div>);
        });
    });
    suite("AiColorTokens", () => {
        example("ai-card-shadow", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-ai--cardShadow")}/>
                    </div>);
        });
        example("ai-copilot-shadow", () => {
            return (<div className={cx("ExamplesShadow-outer")}>
                        <div className={cx("ExamplesShadow-inner", "ExamplesShadow-ai--copilotShadow")}/>
                    </div>);
        });
    });
});

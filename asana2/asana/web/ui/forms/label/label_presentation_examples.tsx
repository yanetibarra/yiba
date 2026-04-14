import { LabelPresentation } from "asana/web/ui/forms/label/label_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LabelPresentation",
    category: "Sol forms - inputs",
}, s => s, () => {
    example("Label that looks like a Label", () => {
        return <LabelPresentation as="label">I'm a label!</LabelPresentation>;
    });
    example("Span that looks like a Label", () => {
        return <LabelPresentation as="span">I'm a span!</LabelPresentation>;
    });
});

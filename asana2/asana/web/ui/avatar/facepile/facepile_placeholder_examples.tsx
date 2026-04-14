import { FacepilePlaceholderSize, type FacepilePlaceholderProps, FacepilePlaceholder, } from "asana/web/ui/avatar/facepile/facepile_placeholder";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FacepilePlaceholder",
    category: "Sol avatars",
}, s => s, t => {
    function render(overrideProps?: Partial<FacepilePlaceholderProps>) {
        return (<FacepilePlaceholder numUsers={6} size={FacepilePlaceholderSize.Large} {...overrideProps}/>);
    }
    example("renders", () => {
        return render({});
    });
});

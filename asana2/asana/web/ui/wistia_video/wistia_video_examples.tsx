import { WistiaVideo } from "asana/web/ui/wistia_video/wistia_video";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "WistiaVideo",
    category: "Sol misc",
}, s => s, t => {
    example("NUX video for signups, English", () => {
        return <WistiaVideo locale="en" wistiaCode="ppjf4cve19"/>;
    });
    example("Timeline video, German", () => {
        return <WistiaVideo locale="de" wistiaCode="k3ad3li0en"/>;
    });
});

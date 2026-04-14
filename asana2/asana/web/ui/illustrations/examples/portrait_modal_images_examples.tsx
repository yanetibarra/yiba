import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SamplePortraitModalImage, type PortraitModalImage, PortraitModalImages, } from "asana/web/ui/illustrations/portrait_modal_images";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "PortraitModalImages",
    withoutMaxWidth: true,
    category: "Sol illustrations - diy",
}, s => s.install(uiServiceSet), t => {
    function renderRenderingBox(illustration: React.ReactElement<{}>) {
        return <div className="PortraitModalImagesExamples-renderingBox">{illustration}</div>;
    }
    suite("With rendering box", () => {
        example("SamplePortraitModalImage at size small", () => {
            return renderRenderingBox(<SamplePortraitModalImage size="small"/>);
        });
        example("SamplePortraitModalImage at size medium", () => {
            return renderRenderingBox(<SamplePortraitModalImage size="medium"/>);
        });
        example("SamplePortraitModalImage at size large", () => {
            return renderRenderingBox(<SamplePortraitModalImage size="large"/>);
        });
    });
    Object.keys(PortraitModalImages).forEach(key => {
        const Component: PortraitModalImage = (PortraitModalImages as any)[key];
        example(key, () => {
            return <Component size="large"/>;
        });
    });
    suite("With accessibility", () => {
        example("SamplePortraitModalImage without aria-label", () => {
            return renderRenderingBox(<SamplePortraitModalImage size="medium"/>);
        });
        example("SamplePortraitModalImage with aria-label", () => {
            return renderRenderingBox(<SamplePortraitModalImage size="medium" ariaLabel="this is accessible text that should be readable by a screenreader"/>);
        });
    });
});

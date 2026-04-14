import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type AspectRatioBackfillProps, AspectRatioBackfill, } from "asana/web/ui/aspect_ratio/aspect_ratio_backfill";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Mocker from "luna/web/testing/mocker";
examplesSuite({
    name: "AspectRatioBackfill",
}, s => s.install(uiServiceSet), t => {
    const render = (noAspectRatio?: boolean, overrides: Partial<AspectRatioBackfillProps> = {}) => {
        if (noAspectRatio) {
            t.services.browserHost.isSafari = Mocker.stub().returns(true);
            t.services.browserHost.version = Mocker.stub().returns(14);
        }
        return (<div style={{
                display: "flex",
                flexDirection: "column",
                width: 500,
            }}>
                    <AspectRatioBackfill width={480} height={360} services={t.services} render={style => (<iframe title="How Bizarre by OMC" src="https://player.vimeo.com/video/167421968?app_id=122963" style={{ ...style, display: "flex", maxWidth: "100%" }}/>)} {...overrides}/>
                </div>);
    };
    example("4:3 video", () => {
        return render();
    });
    example("4:3 video [Safari <15]", () => {
        return render(true);
    });
    example("16:9 video", () => {
        return render(false, {
            width: 640,
            height: 363,
            render: style => (<iframe title="Just by Radiohead" src="https://player.vimeo.com/video/19394719?app_id=122963" style={{ ...style, display: "flex", maxWidth: "100%" }}/>),
        });
    });
    example("16:9 video [Safari <15]", () => {
        return render(true, {
            width: 640,
            height: 363,
            render: style => (<iframe title="Just by Radiohead" src="https://player.vimeo.com/video/19394719?app_id=122963" style={{ ...style, display: "flex", maxWidth: "100%" }}/>),
        });
    });
    example("vertical 16:9", () => {
        return render(false, {
            width: 640,
            height: 1138,
            render: style => (<iframe title="Ocean Therapy" src="https://player.vimeo.com/video/482519215?app_id=122963" style={{ ...style, display: "flex", maxWidth: "100%" }}/>),
        });
    });
    example("vertical 16:9 [Safari <15]", () => {
        return render(true, {
            width: 640,
            height: 1138,
            render: style => (<iframe title="Ocean Therapy" src="https://player.vimeo.com/video/482519215?app_id=122963" style={{ ...style, display: "flex", maxWidth: "100%" }}/>),
        });
    });
});

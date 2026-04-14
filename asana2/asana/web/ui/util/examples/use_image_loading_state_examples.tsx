import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { useImageLoadingState } from "asana/web/ui/util/image_loading/use_image_loading_state";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const WithLastSuccessfullyLoadedImage = ({ imageSrc }: {
    imageSrc: string;
}) => {
    const { resultStatus, lastSuccessResult } = useImageLoadingState(imageSrc);
    const loadingStateRespectingLastSuccessfulFallback = lastSuccessResult
        ? "success"
        : resultStatus;
    return (<div className={`UseImageLoadingStateExamples UseImageLoadingStateExamples--${loadingStateRespectingLastSuccessfulFallback}State`}>
            <div style={lastSuccessResult ? { backgroundImage: `url(${lastSuccessResult})` } : undefined} role="img" aria-label="Placeholder" className="UseImageLoadingStateExamples-image"/>
            <div className="UseImageLoadingStateExamples-error">Error!</div>
            <div className="UseImageLoadingStateExamples-loading">
                <div className="UseImageLoadingStateExamples-shimmer"/>
            </div>
        </div>);
};
examplesSuite({
    name: "UseImageLoadingState",
    shouldSkipScreenshotTest: true,
    category: "Sol utils",
}, s => s.install(uiServiceSet), t => {
    example("shows a loading state before the image loads", () => {
        return (<WithLastSuccessfullyLoadedImage imageSrc="https://placehold.co/3000x3000/jpg"/>);
    });
    example("shows an error state when the image fails to load", () => {
        return <WithLastSuccessfullyLoadedImage imageSrc="abc123"/>;
    });
    example("updates the image as it changes without reverting back to a loading state", () => {
        const RotatingImages = ({ services }: {
            services: UiServiceSet;
        }) => {
            const imageSrcs = [
                "https://placehold.co/1000x1000/jpg",
                "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg",
                "https://placehold.co/3000x3000/jpg",
            ];
            const [imageSrcIndex, setImageSrcIndex] = React.useState(0);
            React.useEffect(() => {
                const interval = services.chronometer.interval(() => {
                    setImageSrcIndex(prevIndex => (prevIndex + 1) % imageSrcs.length);
                }, 3000);
                return () => interval.release();
            }, [imageSrcs.length, services.chronometer]);
            return (<div>
                        <WithLastSuccessfullyLoadedImage imageSrc={imageSrcs[imageSrcIndex]}/>
                    </div>);
        };
        return <RotatingImages services={t.services}/>;
    });
});

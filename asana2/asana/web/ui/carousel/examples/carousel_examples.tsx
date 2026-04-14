import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Carousel } from "asana/web/ui/carousel/carousel";
import cx from "asana/web/ui/util/class_names";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "Carousel",
    category: "Sol carousels",
}, s => s.install(uiServiceSet), t => {
    example("with arrows", () => {
        const [visibleChildIndex, setVisibleChildIndex] = React.useState(0);
        const onNext = () => {
            const nextIndex = visibleChildIndex + 1;
            setVisibleChildIndex(nextIndex % 3);
        };
        const onPrevious = () => {
            const nextIndex = visibleChildIndex - 1;
            setVisibleChildIndex(nextIndex < 0 ? 2 : nextIndex);
        };
        return (<Carousel visibleChildIndex={visibleChildIndex} shouldRenderArrows onShowPrevious={onPrevious} onShowNext={onNext} services={t.services}>
                    {[
                <svg key={claim()} width="320" height="200" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="480" height="320" fill="#58A182"/>
                            <rect x="180" y="100" width="120" height="120" fill="#E6F8F1"/>
                        </svg>,
                <svg key={claim()} width="320" height="200" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="480" height="320" fill="#736BC4"/>
                            <rect x="180" y="100" width="120" height="120" rx="60" fill="#F6F4FD"/>
                        </svg>,
                <svg key={claim()} width="320" height="200" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="480" height="320" fill="#F1BD6C"/>
                            <rect x="155.147" y="160" width="120" height="120" transform="rotate(-45 155.147 160)" fill="#FFF6EE"/>
                        </svg>,
            ]}
                </Carousel>);
    });
    example("hide arrow buttons", () => {
        const [visibleChildIndex, setVisibleChildIndex] = React.useState(0);
        const onNext = () => {
            const nextIndex = visibleChildIndex + 1;
            setVisibleChildIndex(nextIndex % 3);
        };
        const onPrevious = () => {
            const nextIndex = visibleChildIndex - 1;
            setVisibleChildIndex(nextIndex < 0 ? 2 : nextIndex);
        };
        return (<Carousel visibleChildIndex={visibleChildIndex} shouldRenderArrows={false} onShowPrevious={onPrevious} onShowNext={onNext} services={t.services}>
                    {[
                <svg key={claim()} width="320" height="200" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="480" height="320" fill="#58A182"/>
                            <rect x="180" y="100" width="120" height="120" fill="#E6F8F1"/>
                        </svg>,
                <svg key={claim()} width="320" height="200" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="480" height="320" fill="#736BC4"/>
                            <rect x="180" y="100" width="120" height="120" rx="60" fill="#F6F4FD"/>
                        </svg>,
                <svg key={claim()} width="320" height="200" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="480" height="320" fill="#F1BD6C"/>
                            <rect x="155.147" y="160" width="120" height="120" transform="rotate(-45 155.147 160)" fill="#FFF6EE"/>
                        </svg>,
            ]}
                </Carousel>);
    });
    example("carousel fits to image size", () => {
        const [visibleChildIndex, setVisibleChildIndex] = React.useState(0);
        const onNext = () => {
            const nextIndex = visibleChildIndex + 1;
            setVisibleChildIndex(nextIndex % 3);
        };
        const onPrevious = () => {
            const nextIndex = visibleChildIndex - 1;
            setVisibleChildIndex(nextIndex < 0 ? 2 : nextIndex);
        };
        return (<Carousel className={cx("CarouselExamples-withBorder")} visibleChildIndex={visibleChildIndex} onShowPrevious={onPrevious} onShowNext={onNext} services={t.services}>
                    {[
                <img key={claim()} alt="cat" src="https://placecats.com/neo/300/200"/>,
                <img key={claim()} alt="cat" src="https://placecats.com/millie/240/120"/>,
                <img key={claim()} alt="cat" src="https://placecats.com/millie_neo/375/250"/>,
            ]}
                </Carousel>);
    });
    example("carousel fixed size, images scale to fit", () => {
        const [visibleChildIndex, setVisibleChildIndex] = React.useState(0);
        const onNext = () => {
            const nextIndex = visibleChildIndex + 1;
            setVisibleChildIndex(nextIndex % 3);
        };
        const onPrevious = () => {
            const nextIndex = visibleChildIndex - 1;
            setVisibleChildIndex(nextIndex < 0 ? 2 : nextIndex);
        };
        return (<Carousel className={cx("CarouselExamples-fixedSize", "CarouselExamples-withBorder")} visibleChildIndex={visibleChildIndex} onShowPrevious={onPrevious} onShowNext={onNext} services={t.services}>
                    {[
                <img key={claim()} alt="cat" className={cx("CarouselExamples-fixedSizeImage")} src="https://placecats.com/neo/600/400"/>,
                <img key={claim()} alt="cat" className={cx("CarouselExamples-fixedSizeImage")} src="https://placecats.com/millie/240/120"/>,
                <img key={claim()} alt="cat" className={cx("CarouselExamples-fixedSizeImage")} src="https://placecats.com/millie_neo/375/250"/>,
            ]}
                </Carousel>);
    });
});

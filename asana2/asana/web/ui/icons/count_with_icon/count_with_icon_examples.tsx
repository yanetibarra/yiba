import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as ColorHelpers from "asana/web/ui/colors/color_helpers";
import { CommentIcon } from "asana/web/ui/icons/comment_icon";
import { CountWithIconCountPosition, CountWithIconCountSpacing, type CountWithIconProps, CountWithIcon, } from "asana/web/ui/icons/count_with_icon/count_with_icon";
import { SubtaskIcon } from "asana/web/ui/icons/subtask_icon";
import { ThumbsUpIcon } from "asana/web/ui/icons/thumbs_up_icon";
import { CustomizationColorTokenInjector } from "asana/web/ui/scss/tokens/color/customization/customization_color_token_injector";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "CountWithIcon", category: "Sol icons" }, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<CountWithIconProps>) {
        return (<CountWithIcon colorScheme="grayscale" count={5} countPosition={CountWithIconCountPosition.Left} icon={<CommentIcon />} screenReaderText="5 new comments" {...overrideProps}/>);
    }
    example("count on the left", () => {
        return render({
            icon: <SubtaskIcon />,
            countPosition: CountWithIconCountPosition.Left,
        });
    });
    example("count on the left with XXS spacing", () => {
        return render({
            icon: <SubtaskIcon />,
            countPosition: CountWithIconCountPosition.Left,
            countSpacing: CountWithIconCountSpacing.XXS,
        });
    });
    example("count on the right", () => {
        return render({
            icon: <ThumbsUpIcon />,
            countPosition: CountWithIconCountPosition.Right,
        });
    });
    example("count on the right with XXS spacing", () => {
        return render({
            icon: <ThumbsUpIcon />,
            countPosition: CountWithIconCountPosition.Right,
            countSpacing: CountWithIconCountSpacing.XXS,
        });
    });
    const renderWhiteThemeWithBlackBackground = (overrideProps: Partial<CountWithIconProps>) => {
        return (<div style={{ backgroundColor: "black", padding: "16px" }}>
                    {render(overrideProps)}
                </div>);
    };
    suite("white color scheme", () => {
        example("count on the left", () => {
            return renderWhiteThemeWithBlackBackground({
                icon: <SubtaskIcon />,
                colorScheme: "white",
                countPosition: CountWithIconCountPosition.Left,
            });
        });
        example("count on the left with XXS spacing", () => {
            return renderWhiteThemeWithBlackBackground({
                icon: <SubtaskIcon />,
                colorScheme: "white",
                countPosition: CountWithIconCountPosition.Left,
                countSpacing: CountWithIconCountSpacing.XXS,
            });
        });
        example("count on the right", () => {
            return renderWhiteThemeWithBlackBackground({
                icon: <ThumbsUpIcon />,
                colorScheme: "white",
                countPosition: CountWithIconCountPosition.Right,
            });
        });
        example("count on the right with XXS spacing", () => {
            return renderWhiteThemeWithBlackBackground({
                icon: <ThumbsUpIcon />,
                colorScheme: "white",
                countPosition: CountWithIconCountPosition.Right,
                countSpacing: CountWithIconCountSpacing.XXS,
            });
        });
    });
    suite("colors", () => {
        Object.values(ColorHelpers.colorStyles).map(color => {
            example(`${color}`, () => {
                return (<CustomizationColorTokenInjector services={t.services} render={customizationColorTokens => (<div style={{
                            padding: "16px",
                            backgroundColor: color !== "none"
                                ? customizationColorTokens.get(`customization-${color}-background`)
                                : "",
                        }}>
                                    {render({ colorScheme: color })}
                                </div>)}/>);
            });
        });
    });
});

import { DeprecatedSampleSceneIllustration } from "asana/web/ui/illustrations/deprecated_scene_illustrations";
import { DeprecatedIllustrationSizes } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { DeprecatedIllustration } from "asana/web/ui/illustrations/internal/deprecated_illustration";
import { BlockText } from "asana/web/ui/typography/block_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedIllustration",
    category: "Sol illustrations - deprecated",
    withoutMaxWidth: true,
}, s => s, t => {
    suite("spot sizes", () => {
        DeprecatedIllustrationSizes.forEach(size => {
            example(`spot, ${size}`, () => {
                return (<div className={`DeprecatedIllustrationExamples--${size}`}>
                            <div className="DeprecatedIllustrationExamples-illustration">
                                <DeprecatedIllustration kind="spot" size={size} src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/2406e1c971e0d7b60e94e202a648f0e0d8722aeb/Success_lm.svg"/>
                            </div>
                            <BlockText className="DeprecatedIllustrationExamples-sizeLabel" size="medium"/>
                            <BlockText size="medium">{size}</BlockText>
                        </div>);
            });
        });
    });
    suite("scene sizes", () => {
        DeprecatedIllustrationSizes.forEach(size => {
            example(`scene, ${size}`, () => {
                return (<div className={`DeprecatedIllustrationExamples--${size}`}>
                            <div className="DeprecatedIllustrationExamples-illustration">
                                <DeprecatedIllustration kind="scene" size={size} src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/95d4d702a618ffaedfd1055970b4f5053be9e341/sign_in_welcome.png"/>
                            </div>
                            <BlockText className="DeprecatedIllustrationExamples-sizeLabel" size="medium"/>
                            <BlockText size="medium">{size}</BlockText>
                        </div>);
            });
        });
    });
    suite("Illustrations with accessible alt text", () => {
        example("Illustration without alt text", () => {
            return <DeprecatedSampleSceneIllustration size="large"/>;
        });
        example("Illustration with alt text", () => {
            return (<DeprecatedSampleSceneIllustration size="large" alt="This is alternate text for the illustration that can be read by a screen reader"/>);
        });
    });
});

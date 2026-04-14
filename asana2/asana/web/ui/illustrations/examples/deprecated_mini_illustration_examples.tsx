import { MiniIllustrationSizes } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { DeprecatedMiniIllustration } from "asana/web/ui/illustrations/internal/deprecated_mini_illustration";
import { BlockText } from "asana/web/ui/typography/block_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedMiniIllustration",
    category: "Sol illustrations - deprecated",
}, s => s, t => {
    suite("sizes", () => {
        MiniIllustrationSizes.forEach(size => {
            example(size, () => {
                return (<div className={`DeprecatedMiniIllustrationExamples--${size}`}>
                            <div className="DeprecatedMiniIllustrationExamples-illustration">
                                <DeprecatedMiniIllustration size={size} src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/0e3c8f4831275779decbbd1f366ca499fcb19287/Storytelling User Profile Blue Man Left.png"/>
                            </div>
                            <BlockText className="DeprecatedMiniIllustrationExamples-sizeLabel" size="medium"/>
                            <BlockText size="medium">{size}</BlockText>
                        </div>);
            });
        });
    });
});

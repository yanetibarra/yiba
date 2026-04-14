import { MiniIllustrationSizes } from "asana/web/ui/illustrations/interfaces/illustration_sizes";
import { Logo } from "asana/web/ui/illustrations/internal/logo";
import { BlockText } from "asana/web/ui/typography/block_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Logo",
    category: "Sol illustrations - diy",
}, s => s, t => {
    suite("sizes", () => {
        MiniIllustrationSizes.forEach(size => {
            example(size, () => {
                return (<div className={`LogoExamples--${size}`}>
                            <div className="LogoExamples-illustration">
                                <Logo className="LogoExamples-image" size={size} src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/6b1b9333339f1e23014a030b7469d31677be9b50/Chrome.png"/>
                            </div>
                            <BlockText className="LogoExamples-sizeLabel" size="medium"/>
                            <BlockText size="medium">{size}</BlockText>
                        </div>);
            });
        });
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type CountAvatarSize, type CountAvatarProps, CountAvatar, } from "asana/web/ui/avatar/count_avatar";
import cx from "asana/web/ui/util/class_names";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "CountAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    let exampleCount = 0;
    const render = (props?: Partial<CountAvatarProps>) => {
        return (<div className={cx({ "CountAvatarExamples--inverseTheme": !!props?.isInverse })} key={exampleCount++}>
                    <CountAvatar totalCount={9} services={t.services} {...props}/>
                </div>);
    };
    [false, true].forEach(isInverse => {
        const theme = isInverse ? "inverse, " : "";
        const defineExamples = (size: CountAvatarSize) => {
            example(`${size}, single digit total count${theme}`, () => {
                return render({ totalCount: 6, size, isInverse });
            });
            example(`${size}, double digit total count${theme}`, () => {
                return render({ totalCount: 64, size, isInverse });
            });
            example(`${size}, triple digit total count, 99 max${theme}`, () => {
                return render({
                    totalCount: 126,
                    maxCount: 99,
                    size,
                    isInverse,
                });
            });
            example(`${size}, triple digit total count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 126,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, four digit total count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 2326,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, five digit total count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 16635,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, six digit total count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 206635,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, seven digit total count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 4506635,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, single digit overflow count${theme}`, () => {
                return render({
                    totalCount: 6,
                    alreadyShownCount: 4,
                    size,
                    isInverse,
                });
            });
            example(`${size}, double digit overflow count${theme}`, () => {
                return render({
                    totalCount: 64,
                    alreadyShownCount: 4,
                    size,
                    isInverse,
                });
            });
            example(`${size}, triple digit overflow count, 99 max${theme}`, () => {
                return render({
                    totalCount: 126,
                    alreadyShownCount: 4,
                    maxCount: 99,
                    size,
                    isInverse,
                });
            });
            example(`${size}, triple digit overflow count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 126,
                    alreadyShownCount: 4,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, four digit overflow count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 2326,
                    alreadyShownCount: 4,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, five digit overflow count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 16635,
                    alreadyShownCount: 4,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, six digit overflow count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 931635,
                    alreadyShownCount: 4,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
            example(`${size}, seven digit overflow count, 999999 max${theme}`, () => {
                return render({
                    totalCount: 2931635,
                    alreadyShownCount: 4,
                    maxCount: 999999,
                    size,
                    isInverse,
                });
            });
        };
        suite(`${theme}xsmall`, () => {
            defineExamples("xsmall");
        });
        suite(`${theme}small`, () => {
            defineExamples("small");
        });
        suite(`${theme}medium`, () => {
            defineExamples("medium");
        });
        suite(`${theme}large`, () => {
            defineExamples("large");
        });
        suite(`${theme}xlarge`, () => {
            defineExamples("xlarge");
        });
        suite(`${theme}huge`, () => {
            defineExamples("huge");
        });
        suite(`${theme}mega`, () => {
            defineExamples("mega");
        });
        suite(`${theme}xmega`, () => {
            defineExamples("xmega");
        });
    });
});

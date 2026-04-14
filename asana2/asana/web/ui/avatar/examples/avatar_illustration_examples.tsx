import { type AvatarIllustrationPersonStyle, type AvatarIllustrationSize, type AvatarIllustrationColor, AvatarIllustration, } from "asana/web/ui/avatar/illustration/avatar_illustration";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "AvatarIllustration",
    category: "Sol illustrations - system",
}, s => s, t => {
    const sizes: Array<AvatarIllustrationSize> = [
        "xsmall",
        "small",
        "medium",
        "large",
        "xlarge",
        "huge",
        "mega",
        "xmega",
    ];
    suite("Sizes", () => {
        sizes.forEach(size => {
            example(`${size}`, () => {
                return <AvatarIllustration color="gray" size={size} personStyle={1}/>;
            });
        });
    });
    const colors: Array<AvatarIllustrationColor> = [
        "blue",
        "purple",
        "gray",
        "green",
        "orange",
    ];
    suite("Colors", () => {
        colors.forEach(color => {
            example(`${color}`, () => {
                return <AvatarIllustration color={color} size="huge" personStyle={3}/>;
            });
        });
    });
    const personStyles: Array<AvatarIllustrationPersonStyle> = [
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ];
    suite("People", () => {
        personStyles.forEach(personStyle => {
            example(`${personStyle}`, () => {
                return (<AvatarIllustration color="blue" size="huge" personStyle={personStyle}/>);
            });
        });
    });
});

import { MarkText } from "asana/web/ui/typography/mark_text";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MarkText",
    category: "Sol typography",
}, s => s, t => {
    example("Using <MarkText> inside <Paragraph>", () => {
        return (<Paragraph size="medium">
                    Use <MarkText color="default">{"<MarkText>"}</MarkText> to highlight characters
                    in a string (like in a search typeahead).
                </Paragraph>);
    });
    example("Using <MarkText> on just a few characters of a string", () => {
        return (<Paragraph size="medium">
                    <MarkText color="default">It can be used to highl</MarkText>
                    ight just certain characters in a string
                </Paragraph>);
    });
    example("By default, <MarkText> also sets the color", () => {
        return (<Paragraph size="large">
                    This is <MarkText color="default">premium text</MarkText>.
                </Paragraph>);
    });
    example("<MarkText> can also accept a color as a prop", () => {
        return (<Paragraph size="large">
                    This is <MarkText color="success">completed text</MarkText>
                </Paragraph>);
    });
});

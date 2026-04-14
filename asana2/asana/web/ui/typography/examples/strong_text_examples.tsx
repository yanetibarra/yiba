import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { HiddenLink } from "asana/web/ui/link/hidden_link";
import { Heading } from "asana/web/ui/typography/heading";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { StrongText } from "asana/web/ui/typography/strong_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "StrongText",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    example("Using strong text inside <Heading>", () => {
        return (<Heading level="h2">
                    Lorem ipsum <StrongText>important word</StrongText>
                </Heading>);
    });
    example("Using strong text inside <Paragraph>", () => {
        return (<Paragraph size="medium">
                    Use <StrongText>{"<StrongText>"}</StrongText> to emphasize important parts of a
                    sentence.
                </Paragraph>);
    });
    example("It only controls the fontWeight of the string", () => {
        return (<Paragraph size="large">
                    This is <StrongText>premium text</StrongText>.
                </Paragraph>);
    });
    example("Using a link inside of StrongText", () => {
        return (<Paragraph size="medium">
                    This is{" "}
                    <StrongText>
                        <HiddenLink services={t.services} href="#">
                            a clickable link
                        </HiddenLink>
                    </StrongText>
                    .
                </Paragraph>);
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type PrimaryLinkProps, PrimaryLink } from "asana/web/ui/link/primary_link";
import { StrongText } from "asana/web/ui/typography/strong_text";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "PrimaryLink",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PrimaryLinkProps> = {}) {
        return (<PrimaryLink href="/" openInNewWindow services={t.services} {...props}>
                    Link
                </PrimaryLink>);
    }
    example("default", () => {
        return render();
    });
    example("in a sentence", () => {
        const root = render({ children: "project" });
        return <Typography size="medium">Navigate to your {root}</Typography>;
    });
    example("always underlined", () => {
        return render({ alwaysUnderline: true });
    });
    example("always underlined in a sentence", () => {
        const root = render({ children: "project", alwaysUnderline: true });
        return <Typography size="medium">Navigate to your {root}</Typography>;
    });
    example("bolded and in a sentence", () => {
        const root = render({
            children: <StrongText>links</StrongText>,
        });
        return (<Typography size="medium">
                    You can also style your {root} in other ways to make them accessible, such as
                    making them bold
                </Typography>);
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkCard } from "asana/web/ui/card/link_card";
import { FileTypePdfIcon } from "asana/web/ui/icons/file_type_pdf_icon";
import { LinkIcon } from "asana/web/ui/icons/icons";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkCard",
    category: "Sol cards",
}, s => s.install(uiServiceSet), t => {
    example("renders", () => {
        return (<LinkCard href="https://www.google.com/" openInNewWindow services={t.services}>
                    <div className="LinkCardExamples-exampleContent">MDN Web Docs</div>
                </LinkCard>);
    });
    example("with image asset and multi-line text", () => {
        const labelId = claim();
        const descriptionId = claim();
        return (<LinkCard href="https://www.google.com/" className="LinkCardExamples-complex" aria-labelledby={labelId} aria-describedby={descriptionId} services={t.services}>
                    <FileTypePdfIcon size="large"/>
                    <div className="LinkCardExamples-complexContent">
                        <Heading id={labelId} level="h6" color="default">
                            Project Brief
                        </Heading>
                        <Typography id={descriptionId} size="medium" color="weak">
                            adobe.acrobat.com
                        </Typography>
                    </div>
                    <LinkIcon />
                </LinkCard>);
    });
});

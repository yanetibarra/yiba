import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { TeamPrivacyOptionLabel } from "asana/web/ui/forms/team_privacy_option_label";
import { EmailIcon } from "asana/web/ui/icons/icons";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "TeamPrivacyOptionLabel",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Basic Team Privacy Label", () => {
        return <TeamPrivacyOptionLabel icon={<EmailIcon />} labelContents="Example"/>;
    });
    example("Disabled Team Privacy Label", () => {
        return (<TeamPrivacyOptionLabel icon={<EmailIcon />} labelContents="Example" isDisabled/>);
    });
});

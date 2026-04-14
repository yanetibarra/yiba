import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleCardButton } from "asana/web/ui/card/subtle_card_button";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { claim } from "asana/web/ui/util/unique_id";
import { Avatar, AvatarSize } from "luna-ui/src/components/avatar/avatar";
import { FragmentTestingGetRequest } from "luna-ui/src/components/avatar/generated/projection_get_request";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubtleCardButton",
    category: "Sol cards",
}, s => s.install(uiServiceSet).install(serverAndDatastore), t => {
    suite("States", () => {
        example("enabled", () => {
            return (<SubtleCardButton services={t.services}>
                        <BlockText className="SubtleCardButtonExamples-exampleContent" size="medium">
                            Add chart
                        </BlockText>
                    </SubtleCardButton>);
        });
        example("disabled", () => {
            return (<SubtleCardButton isDisabled services={t.services}>
                        <BlockText className="SubtleCardButtonExamples-exampleContent" size="medium">
                            Add chart
                        </BlockText>
                    </SubtleCardButton>);
        });
        example("invalid", () => {
            return (<SubtleCardButton isInvalid services={t.services}>
                        <BlockText className="SubtleCardButtonExamples-exampleContent" size="medium">
                            Add chart
                        </BlockText>
                    </SubtleCardButton>);
        });
    });
    suite("With avatar and multi-line text", () => {
        example("using illustrations and text components", () => {
            const labelId = claim();
            const descriptionId = claim();
            const domainUserId = t.data
                .factory("DomainUser")
                .withScvs({ domainUserInitials: "JS" })
                .create().id;
            const domainUser = t.projectionFactory.projection(FragmentTestingGetRequest.create("Avatar.DomainUser", domainUserId, {}));
            return (<SubtleCardButton className="SubtleCardButtonExamples-complex" aria-labelledby={labelId} aria-describedby={descriptionId} services={t.services}>
                        <Avatar size={AvatarSize.Large} domainUser={domainUser} services={t.services} className="MouseHandlerCardExamples-footerAvatar"/>
                        <div className="SubtleCardButtonExamples-complexContent">
                            <Heading id={labelId} level="h6" color="default">
                                John Smith
                            </Heading>
                            <Typography id={descriptionId} size="medium" color="weak">
                                Product Manager
                            </Typography>
                        </div>
                        <ChevronDownIcon />
                    </SubtleCardButton>);
        });
    });
});

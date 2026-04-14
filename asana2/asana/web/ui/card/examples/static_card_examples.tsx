import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { FloatingCard } from "asana/web/ui/card/floating_card";
import { StaticCard } from "asana/web/ui/card/static_card";
import { MoreIcon, PencilIcon, TrashIcon } from "asana/web/ui/icons/icons";
import { Heading } from "asana/web/ui/typography/heading";
import { claim } from "asana/web/ui/util/unique_id";
import { Avatar, AvatarSize } from "luna-ui/src/components/avatar/avatar";
import { FragmentTestingGetRequest } from "luna-ui/src/components/avatar/generated/projection_get_request";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "StaticCard",
    category: "Sol cards",
}, s => s.install(uiServiceSet).install(serverAndDatastore), t => {
    const renderHeader = (labelId: string) => {
        return (<div className="StaticCardExamples-header">
                    <Heading id={labelId} level="h3">
                        People in your team
                    </Heading>
                    <SubtleIconButton aria-label="More options" icon={<MoreIcon />} services={t.services}/>
                </div>);
    };
    const getDomainUser = ({ initials }: {
        initials: string;
    }) => {
        const domainUserId = t.data
            .factory("DomainUser")
            .withScvs({ domainUserInitials: initials })
            .create().id;
        return t.projectionFactory.projection(FragmentTestingGetRequest.create("Avatar.DomainUser", domainUserId, {}));
    };
    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map(word => word[0])
            .join("");
    };
    const renderMemberCardContent = (name: string) => {
        const domainUser = getDomainUser({ initials: getInitials(name) });
        return (<div className="StaticCardExamples-memberCardContainer">
                    <Avatar size={AvatarSize.Large} domainUser={domainUser} services={t.services} className="FloatingCardExamples-avatar"/>
                    <div className="StaticCardExamples-memberCardContent">
                        <Heading level="h6" color="default">
                            {name}
                        </Heading>
                        <div className="StaticCardExamples-memberCardFooter">
                            <SubtleIconButton aria-label="Edit team member" icon={<PencilIcon />} services={t.services}/>
                            <SubtleIconButton aria-label="Remove team member" icon={<TrashIcon />} services={t.services}/>
                        </div>
                    </div>
                </div>);
    };
    const renderFooter = () => {
        return (<div className="StaticCardExamples-footer">
                    <SubtleButton size="medium" services={t.services}>
                        Show more
                    </SubtleButton>
                    <PrimaryButton size="medium" services={t.services}>
                        Add team member
                    </PrimaryButton>
                </div>);
    };
    suite("simple", () => {
        example("default", () => {
            return (<StaticCard className="StaticCardExamples-exampleContent">
                        Welcome to Asana
                    </StaticCard>);
        });
        example("invalid", () => {
            return (<StaticCard className="StaticCardExamples-exampleContent" isInvalid>
                        Welcome to Asana
                    </StaticCard>);
        });
    });
    suite("complex", () => {
        example("with interactive contents and FloatingCards", () => {
            const names = [
                "Albert Einstein",
                "Stephen Hawking",
                "Neil Tyson",
                "Carl Sagan",
                "Kip Thorne",
                "Isaac Newton",
            ];
            const labelId = claim();
            return (<StaticCard>
                        {renderHeader(labelId)}
                        <div className="StaticCardExamples-grid">
                            {names.map(name => (<FloatingCard key={name}>
                                    {renderMemberCardContent(name)}
                                </FloatingCard>))}
                        </div>
                        {renderFooter()}
                    </StaticCard>);
        });
    });
});

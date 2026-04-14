import type * as ObjectId from "asana/web/datastore/object_model/object_id";
import { type FacepileProps, Facepile, FacepileSize } from "asana/web/sol/avatar/facepile/facepile";
import { FragmentTestingGetRequest } from "asana/web/sol/avatar/facepile/generated/projection_get_request";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { FacepileButton } from "asana/web/ui/avatar/facepile/facepile_button/facepile_button";
import { AutomationAvatarSize, AutomationAvatar, } from "luna-ui/src/components/avatar/automation_avatar";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as Lists from "luna/web/tsutil/lists";
examplesSuite({
    name: "FacepileButton",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    const create = (attr: Partial<FacepileProps>) => {
        return (<FacepileButton aria-label="Do nothing" onClick={Functions.noop} services={t.services} child={<Facepile domainUsersOrAvatars={[]} {...Facepile.defaultProps} {...attr} services={t.services}/>}/>);
    };
    function createDomainUser(initials = "") {
        return t.data
            .factory("DomainUser")
            .withProperties({
            user: t.data.factory("User").create().id,
            profileInfo: t.data.factory("DomainUserProfileInfo").create().id,
        })
            .withScvs({ domainUserInitials: initials })
            .create().id;
    }
    function createDomainUserProjection(domainUserId: ObjectId.T<"DomainUser">) {
        return t.projectionFactory.projection(FragmentTestingGetRequest.create("Facepile.DomainUser", domainUserId, {}));
    }
    function createNDomainUsers(numUsers: number) {
        return Lists.range(numUsers).map(i => {
            return createDomainUserProjection(createDomainUser(i.toString()));
        });
    }
    function createAutomationAvatar(size: AutomationAvatarSize) {
        return <AutomationAvatar size={size} isLlmAutomation={false} services={t.services}/>;
    }
    example("empty", () => {
        return create({
            domainUsersOrAvatars: [],
        });
    });
    example("default", () => {
        return create({
            domainUsersOrAvatars: [createDomainUserProjection(createDomainUser("user"))],
        });
    });
    example("multiple users", () => {
        const numUsers = 7;
        return create({
            numUsers,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
        });
    });
    example("maxUsersForCount set to 9, 10 users", () => {
        const numUsers = 10;
        return create({
            numUsers,
            maxUsersForCount: 9,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
        });
    });
    example("medium amount of users", () => {
        const numUsers = 7;
        return create({
            numUsers,
            maxUsersForCount: 9,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
        });
    });
    example("fewer than 3 users", () => {
        const numUsers = 2;
        return create({
            numUsers,
            maxAvatars: numUsers,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
        });
    });
    example("small", () => {
        const numUsers = 7;
        return create({
            numUsers,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
            size: FacepileSize.Small,
        });
    });
    example("medium", () => {
        const numUsers = 7;
        return create({
            numUsers,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
            size: FacepileSize.Medium,
        });
    });
    example("large", () => {
        const numUsers = 7;
        return create({
            numUsers,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
            size: FacepileSize.Large,
        });
    });
    example("large with prerendered avatar", () => {
        const numUsers = 7;
        return create({
            numUsers,
            domainUsersOrAvatars: [
                createAutomationAvatar(AutomationAvatarSize.Large),
                ...createNDomainUsers(numUsers),
            ],
            size: FacepileSize.Large,
        });
    });
    example("large with prerendered avatar in middle", () => {
        const numUsers = 6;
        return create({
            numUsers,
            domainUsersOrAvatars: [
                ...createNDomainUsers(numUsers / 2),
                createAutomationAvatar(AutomationAvatarSize.Large),
                ...createNDomainUsers(numUsers / 2),
            ],
            size: FacepileSize.Large,
        });
    });
    example("xlarge", () => {
        const numUsers = 7;
        return create({
            numUsers,
            domainUsersOrAvatars: createNDomainUsers(numUsers),
            size: FacepileSize.XLarge,
        });
    });
});

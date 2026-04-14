import type AsanaServiceSet from "asana/web/app_root/service_sets/asana_service_set";
import { SubtleFavoriteStarButton } from "asana/web/capabilities/favoriteable/favoriteable_button/subtle_favorite_star_button";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
import { ListCustomizationIcon } from "asana/web/project/project_customization/customization_icons/list_customization_icon";
import { Facepile } from "asana/web/sol/avatar/facepile/facepile";
import { FragmentTestingGetRequest } from "asana/web/sol/avatar/facepile/generated/projection_get_request";
import { PageHeaderActionButtonsLayout } from "asana/web/sol/page_headers/layouts/page_header_action_buttons_layout";
import { PageHeaderTitleActionsLayout } from "asana/web/sol/page_headers/layouts/page_header_title_actions_layout";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { AppsMiniIcon } from "asana/web/ui/icons/apps_mini_icon";
import { LockFillMiniIcon } from "asana/web/ui/icons/lock_fill_mini_icon";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { PageHeaderChipButton } from "asana/web/ui/page_headers/chip_button/page_header_chip_button";
import { PageHeaderWithoutBorder } from "asana/web/ui/page_headers/container/page_header_without_border";
import { PageHeaderMenu } from "asana/web/ui/page_headers/menu/page_header_menu";
import { StaticChipIcon } from "asana/web/ui/page_headers/static_chip_icon/static_chip_icon";
import { PageHeaderEditableTitle } from "asana/web/ui/page_headers/title/page_header_editable_title";
import { cx } from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "PageHeaderWithoutBorder",
    category: "Sol page headers",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    function createDomainUser(initials = "", colorCodeForInitials = 0) {
        return t.data
            .factory("DomainUser")
            .withProperties({
            user: t.data.factory("User").create().id,
            profileInfo: t.data.factory("DomainUserProfileInfo").create().id,
            colorCodeForInitials,
        })
            .withScvs({ domainUserInitials: initials })
            .create().id;
    }
    function createDomainUserProjection(domainUserId: ObjectId.T<"DomainUser">) {
        return t.projectionFactory.projection(FragmentTestingGetRequest.create("Facepile.DomainUser", domainUserId, {}));
    }
    function createNDomainUsers() {
        return [
            createDomainUserProjection(createDomainUser("AL", 0)),
            createDomainUserProjection(createDomainUser("JJ", 1)),
            createDomainUserProjection(createDomainUser("CG", 2)),
        ];
    }
    const avatar = (services: AsanaServiceSet) => (<PageHeaderChipButton a11yHint="test a11yhint" isExpanded={false} onClick={() => { }} chip={<StaticChipIcon color="indigo" size="28" services={t.services}>
                        <ListCustomizationIcon dimension="12" color="indigo" services={t.services}/>
                    </StaticChipIcon>} services={services!}/>);
    const pageHeaderMenu = (services: AsanaServiceSet) => (<PageHeaderMenu services={services}>
                <MenuItem services={services}>First item</MenuItem>
                <MenuItem services={services}>Seconditem</MenuItem>
                <MenuItem services={services}>Third item</MenuItem>
            </PageHeaderMenu>);
    const favoriteButton = (services: AsanaServiceSet) => (<SubtleFavoriteStarButton aria-label="Favorite" services={services} isPressed={false}/>);
    const title = (text: string, services: AsanaServiceSet) => (<PageHeaderEditableTitle title={text} onTitleChange={() => { }} services={services}/>);
    const actionsButtons = (services: AsanaServiceSet) => (<PageHeaderActionButtonsLayout applySpacing>
                <Facepile domainUsersOrAvatars={createNDomainUsers()} services={services}/>
                <PrimaryButton size="medium" icon={<LockFillMiniIcon />} services={services}>
                    Share
                </PrimaryButton>
                <SecondaryButton size="medium" icon={<AppsMiniIcon />} services={services}>
                    Customize
                </SecondaryButton>
            </PageHeaderActionButtonsLayout>);
    example("available content slots", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeaderWithoutBorder breadcrumbs={<ExampleItemSlot height={18}>Breadcrumbs</ExampleItemSlot>} title={<ExampleItemSlot height={28}>Title</ExampleItemSlot>} avatar={<ExampleItemSlot height={28}>Avatar</ExampleItemSlot>} titleActions={<ExampleItemSlot height={28}>Title actions</ExampleItemSlot>} actionsButtons={<ExampleItemSlot height={28}>Action buttons</ExampleItemSlot>} navigation={<ExampleItemSlot height={26}>Navigation (tabs)</ExampleItemSlot>} services={services}/>
                </ExampleContainer>);
    });
    example("basic PageHeaderWithoutBorder", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeaderWithoutBorder title={title("This is the page title", services)} services={services}/>
                </ExampleContainer>);
    });
    example("mobile PageHeaderWithoutBorder", () => {
        const { services } = t;
        return (<BreakpointContext.Context.Provider value="mobile">
                    <ExampleContainer size="small">
                        <PageHeaderWithoutBorder title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} services={services}/>
                    </ExampleContainer>
                </BreakpointContext.Context.Provider>);
    });
    example("PageHeaderWithoutBorder with long content at medium page width", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeaderWithoutBorder title={title("This is a very long page title that keeps going on for quite a while so that maybe at some point it will truncate", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeaderWithoutBorder with long content at large page width", () => {
        const { services } = t;
        return (<ExampleContainer size="large">
                    <PageHeaderWithoutBorder title={title("This is a very long page title that keeps going on for quite a while so that maybe at some point it will truncate", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeaderWithoutBorder without navigation or breadcrumbs", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeaderWithoutBorder title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeaderWithoutBorder with just a title", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeaderWithoutBorder title={title("This is the page title", services)} services={services}/>
                </ExampleContainer>);
    });
});
const ExampleContainer = ({ children, size, }: {
    children: React.ReactNode;
    size: "small" | "medium" | "large" | "xlarge";
}) => {
    return (<div className={cx("PageHeaderWithoutBorderExamples-container", `PageHeaderWithoutBorderExamples-container--${size}`)}>
            {children}
        </div>);
};
export const ExampleItemSlot: React.FC<React.PropsWithChildren<{
    height: number;
}>> = ({ height, children, }) => {
    return (<div className="PageHeaderExamples-exampleItemSlot" style={{ minHeight: `${height}px` }}>
            {children}
        </div>);
};

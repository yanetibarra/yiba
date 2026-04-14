import type AsanaServiceSet from "asana/web/app_root/service_sets/asana_service_set";
import { SubtleFavoriteStarButton } from "asana/web/capabilities/favoriteable/favoriteable_button/subtle_favorite_star_button";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
import { ExternalIconSize, ExternalIcon } from "asana/web/platform_ui/views/app_icon/external_icon";
import { ListCustomizationIcon } from "asana/web/project/project_customization/customization_icons/list_customization_icon";
import { Facepile, FacepileSize } from "asana/web/sol/avatar/facepile/facepile";
import { FragmentTestingGetRequest } from "asana/web/sol/avatar/facepile/generated/projection_get_request";
import { PageHeaderActionButtonsLayout } from "asana/web/sol/page_headers/layouts/page_header_action_buttons_layout";
import { PageHeaderTitleActionsLayout } from "asana/web/sol/page_headers/layouts/page_header_title_actions_layout";
import { TabNavigationBarWithOverflow } from "asana/web/sol/tabs/tab_navigation/tab_navigation_bar_with_overflow";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { Breadcrumb } from "asana/web/ui/breadcrumb/breadcrumb";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { AppsMiniIcon } from "asana/web/ui/icons/apps_mini_icon";
import { LockFillMiniIcon } from "asana/web/ui/icons/lock_fill_mini_icon";
import { HiddenLink } from "asana/web/ui/link/hidden_link";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { PageHeaderChipButton } from "asana/web/ui/page_headers/chip_button/page_header_chip_button";
import { PageHeader } from "asana/web/ui/page_headers/container/page_header";
import { PageHeaderMenu } from "asana/web/ui/page_headers/menu/page_header_menu";
import { StaticChipIcon } from "asana/web/ui/page_headers/static_chip_icon/static_chip_icon";
import { PageHeaderEditableTitle } from "asana/web/ui/page_headers/title/page_header_editable_title";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { cx } from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as Lists from "luna/web/tsutil/lists";
import React from "react";
examplesSuite({
    name: "PageHeader",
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
    const breadcrumbs = ({ longerContent }: {
        longerContent: boolean;
    }) => {
        const breadcrumbsOptions = longerContent
            ? ["Organization", "Division", "Team"]
            : [
                "Lorem ipsum dolor sit amet",
                "Consectetur adipiscing elit",
                "Sed do eiusmod tempor incididunt",
            ];
        return (<Breadcrumb dividerSpacing="compact" services={t.services}>
                    {breadcrumbsOptions.map((breadcrumbString, index) => (<InlineText key={index} size="small" overflow="truncate">
                            <HiddenLink href="#" services={t.services}>
                                {breadcrumbString}
                            </HiddenLink>
                        </InlineText>))}
                </Breadcrumb>);
    };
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
                <Facepile domainUsersOrAvatars={createNDomainUsers()} services={services} size={FacepileSize.Small}/>
                <PrimaryButton size="medium" icon={<LockFillMiniIcon />} services={services}>
                    Share
                </PrimaryButton>
                <SecondaryButton size="medium" icon={<AppsMiniIcon />} services={services}>
                    Customize
                </SecondaryButton>
            </PageHeaderActionButtonsLayout>);
    const navigation = (numTabs: number) => {
        return (<TabNavigationBarWithOverflow ariaLabelledby="asdf" services={t.services} tabs={Lists.range(numTabs).map(num => {
                return {
                    isSelected: false,
                    key: "tab-" + num,
                    label: "Tab-" + num,
                    onClick: Functions.noop,
                };
            })}/>);
    };
    example("available content slots", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader breadcrumbs={<ExampleItemSlot height={18}>Breadcrumbs</ExampleItemSlot>} title={<ExampleItemSlot height={28}>Title</ExampleItemSlot>} avatar={<ExampleItemSlot height={28}>Avatar</ExampleItemSlot>} titleActions={<ExampleItemSlot height={28}>Title actions</ExampleItemSlot>} actionsButtons={<ExampleItemSlot height={28}>Action buttons</ExampleItemSlot>} navigation={<ExampleItemSlot height={26}>Navigation (tabs)</ExampleItemSlot>} services={services}/>
                </ExampleContainer>);
    });
    example("basic PageHeader", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader breadcrumbs={breadcrumbs({ longerContent: false })} title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("mobile PageHeader", () => {
        const { services } = t;
        return (<BreakpointContext.Context.Provider value="mobile">
                    <ExampleContainer size="small">
                        <PageHeader breadcrumbs={breadcrumbs({ longerContent: false })} title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                    </ExampleContainer>
                </BreakpointContext.Context.Provider>);
    });
    example("PageHeader with long content at medium page width", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader breadcrumbs={breadcrumbs({ longerContent: true })} title={title("This is a very long page title that keeps going on for quite a while so that maybe at some point it will truncate", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader with long content at large page width", () => {
        const { services } = t;
        return (<ExampleContainer size="large">
                    <PageHeader breadcrumbs={breadcrumbs({ longerContent: true })} title={title("This is a very long page title that keeps going on for quite a while so that maybe at some point it will truncate", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without navigation", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader breadcrumbs={breadcrumbs({ longerContent: false })} title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader with a second avatar icon", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader breadcrumbs={breadcrumbs({ longerContent: false })} title={<HStack align="center">
                                <div className="PageHeaderExamples-leftAvatar">
                                    <ExternalIcon iconUrl="https://d3ki9tyy5l5ruj.cloudfront.net/obj/c673f8a8fa75b60e7c18aabae5dddebb4c781723/jira_cloud_48.png" ariaLabel="Jira" size={ExternalIconSize.Medium}/>
                                </div>
                                {title("This is the page title", services)}
                            </HStack>} avatar={avatar(services)} titleActions={<>
                                {pageHeaderMenu(services)}
                                {favoriteButton(services)}
                            </>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without breadcrumbs", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without breadcrumbs and a long title", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader title={title("This is the page title lorem ipsum dolor sit amet consectetur adipiscing elit", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without actionButtons", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader breadcrumbs={breadcrumbs({ longerContent: false })} title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} navigation={navigation(10)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without navigation or breadcrumbs", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader title={title("This is the page title", services)} avatar={avatar(services)} titleActions={<PageHeaderTitleActionsLayout dropdownMenu={pageHeaderMenu(services)} favoriteButton={favoriteButton(services)}/>} actionsButtons={actionsButtons(services)} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader with just a title", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <PageHeader title={title("This is the page title", services)} services={services}/>
                </ExampleContainer>);
    });
});
const ExampleContainer = ({ children, size, }: {
    children: React.ReactNode;
    size: "small" | "medium" | "large" | "xlarge";
}) => {
    return (<div className={cx("PageHeaderExamples-container", `PageHeaderExamples-container--${size}`)}>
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

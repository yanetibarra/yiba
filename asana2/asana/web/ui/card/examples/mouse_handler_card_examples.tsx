import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { MouseHandlerCard } from "asana/web/ui/card/mouse_handler_card";
import { CaretDownMiniIcon } from "asana/web/ui/icons/caret_down_mini_icon";
import { CaretRightMiniIcon } from "asana/web/ui/icons/caret_right_mini_icon";
import { ThumbsUpIcon } from "asana/web/ui/icons/icons";
import { PrimaryLink } from "asana/web/ui/link/primary_link";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { Typography } from "asana/web/ui/typography/typography";
import { cx } from "asana/web/ui/util/class_names";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { Avatar, AvatarSize } from "luna-ui/src/components/avatar/avatar";
import { FragmentTestingGetRequest } from "luna-ui/src/components/avatar/generated/projection_get_request";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "MouseHandlerCard",
    category: "Sol cards",
}, s => s.install(uiServiceSet).install(serverAndDatastore), t => {
    const onClickForCardAndLink = (event: React.MouseEvent) => {
        event.stopPropagation();
        alert("Card or child link clicked");
    };
    const renderHeading = (labelId: string) => {
        return (<Heading id={labelId} className="MouseHandlerCardExamples-heading" level="h3">
                    Sprint 5: Status update
                </Heading>);
    };
    const renderContent = () => {
        return (<div>
                    <Heading level="h6" color="default">
                        ✅ Completed
                    </Heading>
                    <Typography color="weak" size="medium">
                        - Shipped bundles grouping feature
                    </Typography>
                    <Heading level="h6" color="default">
                        🏃 In progress
                    </Heading>
                    <Typography color="weak" size="medium">
                        - Using core components to create the progress bar
                        <br />
                        ...
                    </Typography>
                </div>);
    };
    const renderFooter = () => {
        const domainUserId = t.data
            .factory("DomainUser")
            .withScvs({ domainUserInitials: "JS" })
            .create().id;
        const domainUser = t.projectionFactory.projection(FragmentTestingGetRequest.create("Avatar.DomainUser", domainUserId, {}));
        return (<div className="MouseHandlerCardExamples-footer">
                    <div className="MouseHandlerCardExamples-footerAvatarContainer">
                        <Avatar size={AvatarSize.Large} domainUser={domainUser} services={t.services} className="MouseHandlerCardExamples-footerAvatar"/>
                        <div>
                            John Smith
                            <br />
                            Product Manager
                        </div>
                    </div>
                    <SubtleIconButton aria-label="Like update" icon={<ThumbsUpIcon />} services={t.services} onClick={e => e.stopPropagation()}/>
                </div>);
    };
    example("with a visible link", () => {
        const labelId = UniqueId.claim();
        const descriptionId = UniqueId.claim();
        return (<MouseHandlerCard className="MouseHandlerCardExamples" aria-labelledby={labelId} aria-describedby={descriptionId} onClick={onClickForCardAndLink}>
                    {renderHeading(labelId)}
                    <div className="MouseHandlerCardExamples-textContent" id={descriptionId}>
                        {renderContent()}
                        <PrimaryLink href="#" onClick={onClickForCardAndLink} services={t.services}>
                            View more
                        </PrimaryLink>
                    </div>
                    {renderFooter()}
                </MouseHandlerCard>);
    });
    example("with a hidden link", () => {
        const labelId = UniqueId.claim();
        const descriptionId = UniqueId.claim();
        return (<MouseHandlerCard className="MouseHandlerCardExamples" aria-labelledby={labelId} aria-describedby={descriptionId} onClick={onClickForCardAndLink}>
                    {renderHeading(labelId)}
                    <div className="MouseHandlerCardExamples-textContent" id={descriptionId}>
                        {renderContent()}
                        <ScreenReaderOnly>
                            <PrimaryLink href="#" onClick={onClickForCardAndLink} services={t.services}>
                                View more
                            </PrimaryLink>
                        </ScreenReaderOnly>
                    </div>
                    {renderFooter()}
                </MouseHandlerCard>);
    });
    example("Custom theme", () => {
        const MyComponent = () => {
            const [isExpanded, setIsExpanded] = React.useState(false);
            return (<MouseHandlerCard isDisabled={isExpanded} className="MouseHandlerCardExamples-customTheme" onClick={() => setIsExpanded(!isExpanded)}>
                        <VStack className={cx({
                    "MouseHandlerCardExamples-customThemeContents--expanded": isExpanded,
                }, "MouseHandlerCardExamples-customThemeContents")} gap="spacing-8">
                            <HStack gap="spacing-8" align="center">
                                {isExpanded ? "disabled" : "not disabled"}
                                <SubtleIconButton icon={isExpanded ? <CaretDownMiniIcon /> : <CaretRightMiniIcon />} onClick={() => setIsExpanded(!isExpanded)} services={t.services} aria-label={isExpanded ? "Collapse xyz" : "Expand xyz"}/>
                            </HStack>
                        </VStack>
                    </MouseHandlerCard>);
        };
        return <MyComponent />;
    });
});

import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { EmptyState } from "asana/web/ui/empty_state/empty_state";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { AccessBrickwallStorytellingIllustration } from "asana/web/ui/illustrations/story_telling/assets/access_brickwall_storytelling_illustration/access_brickwall_storytelling_illustration";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import { Modal, type ModalProps } from "asana/web/ui/modal/modal_core/modal";
import { ModalContent } from "asana/web/ui/modal/modal_core/modal_content";
import { ModalFooter } from "asana/web/ui/modal/modal_core/modal_footer";
import { ModalMessageBanner } from "asana/web/ui/modal/modal_core/modal_message_banner";
import { ModalTabList } from "asana/web/ui/modal/modal_core/modal_tab_list";
import { ModalVerticalTab } from "asana/web/ui/modal/modal_core/modal_vertical_tab";
import { ModalVerticalTabList } from "asana/web/ui/modal/modal_core/modal_vertical_tab_list";
import { HStack } from "asana/web/ui/stack/h_stack";
import { TabState, useTabState } from "asana/web/ui/tabs/state/tab_state";
import { Tab } from "asana/web/ui/tabs/tab";
import { TabPanel } from "asana/web/ui/tabs/tab_panel";
import { BlockText } from "asana/web/ui/typography/block_text";
import { Heading } from "asana/web/ui/typography/heading";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { Typography } from "asana/web/ui/typography/typography";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({
    name: "Modal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalProps> = {}) {
        const size = props.size || "small";
        const children = (<ModalContent size={size} services={t.services}>
                    Modal content goes here
                </ModalContent>);
        return (<Modal children={children} headingText="Heading goes here" isLoading={false} onDismiss={Functions.noop} services={t.services} size={size} {...props}/>);
    }
    function renderWithModalComponents(props: Partial<ModalProps> = {}) {
        const size = props.size || "small";
        const isLoading = props.isLoading || false;
        const content = (<>
                    <Paragraph>
                        If you render a lot of content in this modal, only the modal content (which
                        is holding this text) can scroll. The modal's header, banner, and footer are
                        fixed.
                    </Paragraph>
                </>);
        const children = (<>
                    <ModalMessageBanner size={size}>
                        Some important information to flag
                    </ModalMessageBanner>
                    <ModalContent size={size} services={t.services}>
                        {content}
                    </ModalContent>
                    <ModalFooter isBorderHidden={false} primaryButton={<PrimaryButton services={t.services}>Save</PrimaryButton>} secondaryButton={<SecondaryButton services={t.services}>Cancel</SecondaryButton>} isLoading={isLoading} size={size} services={t.services}/>
                </>);
        return (<Modal isLoading={isLoading} headingText="Heading goes here" onDismiss={Functions.noop} services={t.services} size={size} {...props}>
                    {children}
                </Modal>);
    }
    (["small", "medium", "large"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
        if (size !== "large") {
            example(`size: ${size}, with modal components`, () => {
                return renderWithModalComponents({ size });
            });
            example(`size: ${size}, with modal components in a loading state`, () => {
                return renderWithModalComponents({ size, isLoading: true });
            });
        }
    });
    example(`Sol Example: Modal`, () => {
        return render({
            size: "small",
            children: (<>
                        <ModalContent size="small" services={t.services}>
                            Modal content goes here
                        </ModalContent>
                        
                        <div className="ModalExamples-filler"/>
                    </>),
        });
    });
    suite("with tabs", () => {
        const FunctionComponentExample: React.FC<{
            size: ModalPropTypes.ModalSize;
        }> = ({ size, }) => {
            const state = useTabState({ services: t.services });
            return (<Modal headingText="Heading goes here" isBorderHidden isLoading={false} onDismiss={Functions.noop} services={t.services} size={size}>
                        <ModalTabList aria-label="Some tabs" state={state} size={size}>
                            <Tab label="List" state={state}/>
                            <Tab label="Board" state={state}/>
                        </ModalTabList>
                        <ModalContent size={size} services={t.services}>
                            <TabPanel state={state}>{panelContentWithFocusableChild()}</TabPanel>
                            <TabPanel state={state}>{panelContentWithNoFocusableChild()}</TabPanel>
                        </ModalContent>
                    </Modal>);
        };
        class ClassComponentExample extends React.PureComponent<{
            size: ModalPropTypes.ModalSize;
        }> {
            render(): JSX.Element {
                const { size } = this.props;
                return (<Modal headingText="Heading goes here" isBorderHidden isLoading={false} onDismiss={Functions.noop} services={t.services} size={size}>
                            <TabState services={t.services}>
                                {state => (<>
                                        <ModalTabList aria-label="Some tabs" state={state} size={size}>
                                            <Tab label="List" state={state}/>
                                            <Tab label="Board" state={state}/>
                                        </ModalTabList>
                                        <ModalContent size={size} services={t.services}>
                                            <TabPanel state={state}>
                                                {panelContentWithFocusableChild()}
                                            </TabPanel>
                                            <TabPanel state={state}>
                                                {panelContentWithNoFocusableChild()}
                                            </TabPanel>
                                        </ModalContent>
                                    </>)}
                            </TabState>
                        </Modal>);
            }
        }
        const panelContentWithFocusableChild = () => {
            return (<>
                        <Heading level="h4">{loremIpsum({ sentenceCount: 1 })}</Heading>
                        <br />
                        <BlockText size="medium">{loremIpsum({ sentenceCount: 1 })}</BlockText>
                        <br />
                        <div className="TabListWithPanelExamples-customStylingFormInput">
                            <Typography size="medium">{"Form input: "}</Typography>
                            <TextInput services={t.services}/>
                        </div>
                    </>);
        };
        const panelContentWithNoFocusableChild = () => {
            return (<HStack align="center" justify="center">
                        <EmptyState heading={loremIpsum({ sentenceCount: 1 })} subHeading={loremIpsum({ sentenceCount: 1 })} StorytellingIllustrationComponent={AccessBrickwallStorytellingIllustration} services={t.services}/>
                    </HStack>);
        };
        (["small", "medium"] as const).map(size => {
            example(`size: ${size}, with tabs`, () => {
                return <FunctionComponentExample size={size}/>;
            });
        });
        example(`size: large, with tabs`, () => {
            return <ClassComponentExample size="large"/>;
        });
    });
    suite("with vertical tabs", () => {
        const VerticalFunctionComponentExample: React.FC<{
            size: ModalPropTypes.ModalSize;
        }> = ({ size }) => {
            const state = useTabState({ services: t.services, orientation: "vertical" });
            return (<Modal headingText="Heading goes here" isLoading={false} onDismiss={Functions.noop} services={t.services} size={size}>
                        <HStack>
                            <ModalVerticalTabList aria-label="Settings" state={state} services={t.services}>
                                <ModalVerticalTab label="Profile" state={state} services={t.services}/>
                                <ModalVerticalTab label="Notifications" state={state} services={t.services}/>
                                <ModalVerticalTab label="Account" state={state} services={t.services}/>
                            </ModalVerticalTabList>
                            <ModalContent size={size} services={t.services}>
                                <TabPanel state={state}>
                                    <Paragraph>Profile settings content</Paragraph>
                                </TabPanel>
                                <TabPanel state={state}>
                                    <Paragraph>Notifications settings content</Paragraph>
                                </TabPanel>
                                <TabPanel state={state}>
                                    <Paragraph>Account settings content</Paragraph>
                                </TabPanel>
                            </ModalContent>
                        </HStack>
                    </Modal>);
        };
        example("with vertical tabs", () => {
            return <VerticalFunctionComponentExample size="medium"/>;
        });
    });
});

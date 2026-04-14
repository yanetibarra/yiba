import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { StorytellingIllustrationComponent } from "asana/web/ui/illustrations/story_telling/internal/storytelling_illustration";
import { PortraitModal, type PortraitModalBanner, type PortraitModalProps, } from "asana/web/ui/modal/portrait_modal/portrait_modal";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
type PortraitStorytellingModalBgColor = "blue" | "coral" | "green" | "purple";
export type PortraitStorytellingModalBanner = PortraitModalBanner;
export interface PortraitStorytellingModalProps {
    banner?: PortraitModalProps["banner"];
    footerContent?: PortraitModalProps["footerContent"];
    headingText: PortraitModalProps["headingText"];
    isLoading: PortraitModalProps["isLoading"];
    onDismiss: PortraitModalProps["onDismiss"];
    shouldHideCancelButton?: PortraitModalProps["shouldHideCancelButton"];
    primaryButtonProps: PortraitModalProps["primaryButtonProps"];
    secondaryButtonProps?: PortraitModalProps["secondaryButtonProps"];
    StorytellingIllustrationComponent: StorytellingIllustrationComponent;
    bgColor: PortraitStorytellingModalBgColor;
    children?: React.ReactNode;
    className?: string;
    services: UiServiceSet;
}
export const PortraitStorytellingModal: React.FC<PortraitStorytellingModalProps> = ({ StorytellingIllustrationComponent, bgColor, services, className, ...restProps }) => {
    return (<PortraitModal className={withHighlightSol(cx("PortraitStorytellingModal", `PortraitStorytellingModal--${bgColor}`, className))} asset={<div className="PortraitStorytellingModal-assetContainer">
                    <StorytellingIllustrationComponent width="sizing-200" services={services}/>
                </div>} panelWidth="360" services={services} {...restProps}/>);
};
PortraitStorytellingModal.displayName = "PortraitStorytellingModal";

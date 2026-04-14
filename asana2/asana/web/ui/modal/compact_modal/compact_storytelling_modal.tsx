import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { StorytellingIllustrationComponent } from "asana/web/ui/illustrations/story_telling/internal/storytelling_illustration";
import { CompactModal, type CompactModalProps, } from "asana/web/ui/modal/compact_modal/compact_modal";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
type CompactStorytellingModalBgColor = "blue" | "coral" | "green" | "purple";
export interface CompactStorytellingModalProps {
    headingText: CompactModalProps["headingText"];
    onDismiss: CompactModalProps["onDismiss"];
    primaryButton?: CompactModalProps["primaryButton"];
    secondaryButton?: CompactModalProps["secondaryButton"];
    onBackgroundClick?: CompactModalProps["onBackgroundClick"];
    isLoading?: CompactModalProps["isLoading"];
    isResponsive?: CompactModalProps["isResponsive"];
    StorytellingIllustrationComponent: StorytellingIllustrationComponent;
    bgColor: CompactStorytellingModalBgColor;
    children?: React.ReactNode;
    className?: string;
    services: UiServiceSet;
}
export const CompactStorytellingModal: React.FC<CompactStorytellingModalProps> = ({ StorytellingIllustrationComponent, bgColor, children, services, className, ...restProps }) => {
    return (<CompactModal className={withHighlightSol(cx("CompactStorytellingModal", `CompactStorytellingModal--${bgColor}`, className))} asset={<div className="CompactStorytellingModal-assetContainer" data-testid={StorytellingIllustrationComponent.displayName || "StorytellingIllustration"}>
                    <StorytellingIllustrationComponent width="sizing-200" services={services}/>
                </div>} services={services} {...restProps}>
            {children}
        </CompactModal>);
};
CompactStorytellingModal.displayName = "CompactStorytellingModal";

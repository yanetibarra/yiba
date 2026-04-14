import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { CompactModal, type CompactModalProps, } from "asana/web/ui/modal/compact_modal/compact_modal";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { Video } from "asana/web/ui/video/video";
import React from "react";
export interface CompactAnnouncementModalProps {
    headingText: CompactModalProps["headingText"];
    onDismiss: CompactModalProps["onDismiss"];
    primaryButton?: CompactModalProps["primaryButton"];
    secondaryButton?: CompactModalProps["secondaryButton"];
    onBackgroundClick?: CompactModalProps["onBackgroundClick"];
    isLoading?: CompactModalProps["isLoading"];
    isResponsive?: CompactModalProps["isResponsive"];
    children?: React.ReactNode;
    className?: string;
    services: UiServiceSet;
    illustration: React.ReactElement;
    videoSrc?: string;
    videoShouldLoop?: boolean;
}
export const CompactAnnouncementModal: React.FC<CompactAnnouncementModalProps> = ({ videoSrc, videoShouldLoop, illustration, children, services, className, ...restProps }) => {
    if (services.experiments.enabled("twa_disable_all_in_product_cues", {
        log_enrollment: false,
    })) {
        return null;
    }
    return (<CompactModal className={withHighlightSol(cx("CompactAnnouncementModal", className))} asset={<div className="CompactAnnouncementModal-assetContainer">
                    {videoSrc && !services.browserHost.isIe() ? (<Video className="CompactAnnouncementModal-videoAsset" src={videoSrc} loopVideo={videoShouldLoop}/>) : (illustration)}
                </div>} services={services} {...restProps}>
            {children}
        </CompactModal>);
};
CompactAnnouncementModal.displayName = "CompactAnnouncementModal";

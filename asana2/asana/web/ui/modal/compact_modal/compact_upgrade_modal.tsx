import type { PrimaryUpsellButtonProps } from "asana/web/ui/buttons/primary_upsell_button";
import { CompactAnnouncementModal, type CompactAnnouncementModalProps, } from "asana/web/ui/modal/compact_modal/compact_announcement_modal";
import React from "react";
export type CompactUpgradeModalProps = Omit<CompactAnnouncementModalProps, "primaryButton"> & {
    upgradeButton: React.ReactElement<PrimaryUpsellButtonProps>;
};
export const CompactUpgradeModal: React.FC<CompactUpgradeModalProps> = (props: CompactUpgradeModalProps) => {
    return <CompactAnnouncementModal {...props} primaryButton={props.upgradeButton}/>;
};
CompactUpgradeModal.displayName = "CompactUpgradeModal";

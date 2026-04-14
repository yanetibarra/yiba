import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { AsanaLogoIcon } from "asana/web/ui/icons/asana_logo_icon";
import type { PillThemeablePresentationSize } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import { HStack } from "asana/web/ui/stack/h_stack";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type AsanaPillAvatarPhotoSize = PillThemeablePresentationSize;
export interface AsanaPillAvatarPhotoProps {
    className?: string;
    size: AsanaPillAvatarPhotoSize;
    services: UiServiceSet;
}
export const AsanaPillAvatarPhoto: React.FC<AsanaPillAvatarPhotoProps> = ({ className, size, services, }) => {
    const ariaHidden = useAriaHidden();
    const isNewAvatarsEnabled = services.experiments.enabled("dsys_new_avatars");
    return (<HStack {...ariaHidden} display="inline" align="center" justify="center" as="span" className={cx(className, "AsanaPillAvatarPhoto", "AsanaPillAvatarPhoto--" + size.toLowerCase(), {
            "AsanaPillAvatarPhoto--newAvatarsEanbled": isNewAvatarsEnabled,
        })}>
            <AsanaLogoIcon className="AsanaPillAvatarPhoto-icon"/>
        </HStack>);
};
AsanaPillAvatarPhoto.displayName = "AsanaPillAvatarPhoto";

import { LiveRegion } from "asana/web/ui/a11y/live_region";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export enum VisuallyHiddenAnnounceRegionAriaRole {
    status = "status",
    alert = "alert"
}
const AriaLive = {
    polite: "polite",
    assertive: "assertive",
} as const;
type AriaLive = (typeof AriaLive)[keyof typeof AriaLive];
export interface VisuallyHiddenAnnounceRegionProps {
    id?: string;
    message: string | null;
    forceInterrupt?: boolean;
}
export const VisuallyHiddenAnnounceRegion: React.FC<VisuallyHiddenAnnounceRegionProps> = pureComponent(({ id, message, forceInterrupt = true }) => {
    const [role, ariaLive] = forceInterrupt
        ? [VisuallyHiddenAnnounceRegionAriaRole.alert, AriaLive.assertive]
        : [VisuallyHiddenAnnounceRegionAriaRole.status, AriaLive.polite];
    return (<ScreenReaderOnly>
                <LiveRegion aria-live={ariaLive} id={id} role={role}>
                    {message}
                </LiveRegion>
            </ScreenReaderOnly>);
});
VisuallyHiddenAnnounceRegion.displayName = "VisuallyHiddenAnnounceRegion";

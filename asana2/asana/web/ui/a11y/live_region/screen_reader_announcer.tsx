import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLiveContent } from "asana/web/ui/a11y/live_region/use_live_content";
import { useLiveContentWithDelay } from "asana/web/ui/a11y/live_region/use_live_content_with_delay";
import { VisuallyHiddenAnnounceRegion } from "asana/web/ui/a11y/visually_hidden_announce_region";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface ScreenReaderAnnouncerProps {
    message: string | null;
    forceInterrupt?: boolean;
    withDelay?: boolean;
    services: UiServiceSet;
}
export const ScreenReaderAnnouncer: React.FC<ScreenReaderAnnouncerProps> = pureComponent(({ message, forceInterrupt = false, services, withDelay }) => {
    if (withDelay) {
        return (<AnnouncerWithDelay message={message} forceInterrupt={forceInterrupt} services={services}/>);
    }
    return <Announcer message={message} forceInterrupt={forceInterrupt}/>;
});
ScreenReaderAnnouncer.displayName = "ScreenReaderAnnouncer";
interface AnnouncerProps extends Omit<ScreenReaderAnnouncerProps, "withDelay" | "services"> {
}
const Announcer: React.FC<AnnouncerProps> = pureComponent(({ message, forceInterrupt = false }) => {
    const liveContent = useLiveContent<string>(message ?? "");
    return <VisuallyHiddenAnnounceRegion message={liveContent} forceInterrupt={forceInterrupt}/>;
});
interface AnnouncerWithDelayProps extends Omit<ScreenReaderAnnouncerProps, "withDelay"> {
}
const AnnouncerWithDelay: React.FC<AnnouncerWithDelayProps> = pureComponent(({ message, forceInterrupt = false, services }) => {
    const liveContent = useLiveContentWithDelay<string>(message ?? "", services);
    return (<VisuallyHiddenAnnounceRegion message={liveContent} forceInterrupt={forceInterrupt}/>);
});

import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface WistiaPlayerProps {
    className?: string;
    wistiaCode: string;
    options?: Record<string, any>;
    bindEvents?: (player: any) => void;
    playInPopover?: boolean;
}
declare global {
    interface Window {
        _wq: any[];
    }
}
export const WistiaPlayer: React.FC<WistiaPlayerProps> = ({ className, wistiaCode, options, bindEvents, playInPopover, }) => {
    const playerRef = React.useRef<HTMLDivElement>(null);
    React.useEffect(() => {
        const script = document.createElement("script");
        script.src = "https://fast.wistia.com/assets/external/E-v1.js";
        script.async = true;
        document.head.appendChild(script);
        window._wq = window._wq || [];
        window._wq.push({
            id: wistiaCode,
            options,
            onReady: bindEvents,
        });
        return () => {
            window._wq = window._wq.filter(wq => wq.id !== wistiaCode);
            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };
    }, []);
    return (<div className={cx(className, "WistiaPlayer", `wistia_embed wistia_async_${wistiaCode}`, {
            "WistiaPlayer-popoverThumbnail popover=true popoverContent=thumbnail": playInPopover,
        })} ref={playerRef}/>);
};
WistiaPlayer.displayName = "WistiaPlayer";

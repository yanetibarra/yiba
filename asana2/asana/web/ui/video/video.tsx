import React from "react";
export interface VideoProps {
    className?: string;
    src: string;
    loopVideo?: boolean;
    onCanPlay?: React.ReactEventHandler;
    onError?: React.ReactEventHandler;
}
export const Video: React.FC<VideoProps> = ({ className, src, onCanPlay, onError, loopVideo = true, }: VideoProps) => {
    return (<video className={className} src={src} onCanPlay={onCanPlay} onError={onError} loop={loopVideo} controls={false} autoPlay muted/>);
};
Video.displayName = "Video";

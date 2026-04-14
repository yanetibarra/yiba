import type React from "react";
import { useEffect, useState } from "react";
export const useLiveContent = <T extends React.ReactNode>(content?: T): T | null => {
    const [liveMessage, setLiveMessage] = useState<T | null>(null);
    useEffect(() => {
        setLiveMessage(content ?? null);
    }, [content]);
    return liveMessage;
};

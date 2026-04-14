import { useEffect, useRef, useState } from "react";
type ImageLoadingState = "loading" | "error" | "success";
interface UseImageLoadingStateReturnType {
    resultStatus: ImageLoadingState;
    lastSuccessResult: string | null;
}
export const useImageLoadingState = (imageSrc: string | null, options?: {
    onLoad?: () => void;
    onError?: (error: Event | string) => void;
}): UseImageLoadingStateReturnType => {
    const [resultStatus, setResultStatus] = useState<ImageLoadingState>(imageSrc ? "loading" : "success");
    const [lastSuccessResult, setLastSuccessResult] = useState<string | null>(null);
    const onLoadRef = useRef(options?.onLoad);
    const onErrorRef = useRef(options?.onError);
    useEffect(() => {
        onLoadRef.current = options?.onLoad;
        onErrorRef.current = options?.onError;
    }, [options?.onLoad, options?.onError]);
    useEffect(() => {
        if (!imageSrc) {
            setResultStatus("success");
            setLastSuccessResult(null);
            return;
        }
        const img = new Image();
        img.src = imageSrc;
        setResultStatus("loading");
        img.onload = () => {
            setResultStatus("success");
            onLoadRef.current?.();
            setLastSuccessResult(imageSrc);
        };
        img.onerror = (e: Event | string) => {
            setResultStatus("error");
            onErrorRef.current?.(e);
            setLastSuccessResult(null);
        };
        return () => {
            img.onload = null;
            img.onerror = null;
        };
    }, [imageSrc]);
    return { resultStatus, lastSuccessResult };
};

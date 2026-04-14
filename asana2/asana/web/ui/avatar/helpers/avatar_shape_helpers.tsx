import type React from "react";
export type AvatarSize = "sizing-16" | "sizing-20" | "sizing-24" | "sizing-28" | "sizing-36" | "sizing-48" | "sizing-120";
export const allAvatarSizes: AvatarSize[] = [
    "sizing-16",
    "sizing-20",
    "sizing-24",
    "sizing-28",
    "sizing-36",
    "sizing-48",
    "sizing-120",
] as const;
export type AvatarArtGridSize = "sizing-16" | "sizing-20" | "sizing-24" | "sizing-28" | "sizing-36";
function avatarArtGridSizeToPx(size: AvatarArtGridSize): number {
    switch (size) {
        case "sizing-16":
            return 16;
        case "sizing-20":
            return 20;
        case "sizing-24":
            return 24;
        case "sizing-28":
            return 28;
        case "sizing-36":
            return 36;
    }
}
export type AvatarShapeDefs = Record<AvatarArtGridSize, React.ReactElement<React.SVGProps<SVGSVGElement>>>;
export function sizeToPx(size: AvatarSize): number {
    switch (size) {
        case "sizing-16":
            return 16;
        case "sizing-20":
            return 20;
        case "sizing-24":
            return 24;
        case "sizing-28":
            return 28;
        case "sizing-36":
            return 36;
        case "sizing-48":
            return 48;
        case "sizing-120":
            return 120;
    }
}
export function getArtworkAndViewBoxSize(targetSize: AvatarSize, shapeDefs: AvatarShapeDefs): {
    shape: React.ReactElement<React.SVGProps<SVGSVGElement>>;
    viewBoxSizePx: number;
} {
    const targetSizePx = sizeToPx(targetSize);
    const availableSizes: AvatarArtGridSize[] = [
        "sizing-36",
        "sizing-28",
        "sizing-24",
        "sizing-20",
        "sizing-16",
    ];
    let selectedSize: AvatarArtGridSize = "sizing-16";
    for (const size of availableSizes) {
        const artworkSize = sizeToPx(size);
        const scaleFactor = targetSizePx / artworkSize;
        if (Number.isInteger(scaleFactor)) {
            selectedSize = size;
            break;
        }
    }
    const viewBoxSize = sizeToPx(selectedSize);
    return {
        shape: shapeDefs[selectedSize],
        viewBoxSizePx: viewBoxSize,
    };
}
const createShapeDefs = (shapeCreator: (size: AvatarArtGridSize) => React.ReactElement): AvatarShapeDefs => ({
    "sizing-16": shapeCreator("sizing-16"),
    "sizing-20": shapeCreator("sizing-20"),
    "sizing-24": shapeCreator("sizing-24"),
    "sizing-28": shapeCreator("sizing-28"),
    "sizing-36": shapeCreator("sizing-36"),
});
const createCircleShape = (size: AvatarArtGridSize): React.ReactElement<React.SVGProps<SVGSVGElement>> => {
    const sizePx = avatarArtGridSizeToPx(size);
    return <circle cx={sizePx / 2} cy={sizePx / 2} r={sizePx / 2}/>;
};
const createCircleShapeDefs = (): AvatarShapeDefs => {
    return createShapeDefs(createCircleShape);
};
export const circleShapeDefs: AvatarShapeDefs = createCircleShapeDefs();
const createSquircleShape = (size: AvatarArtGridSize): React.ReactElement<React.SVGProps<SVGSVGElement>> => {
    const sizePx = avatarArtGridSizeToPx(size);
    const padding = 1;
    const squareSize = sizePx - padding * 2;
    const cornerRadius = sizePx / 4;
    return (<rect x={padding} y={padding} width={squareSize} height={squareSize} rx={cornerRadius} ry={cornerRadius}/>);
};
const createSquircleShapeDefs = (): AvatarShapeDefs => {
    return createShapeDefs(createSquircleShape);
};
export const squircleShapeDefs: AvatarShapeDefs = createSquircleShapeDefs();
const createRoundedDiamondShape = (size: AvatarArtGridSize): React.ReactElement<React.SVGProps<SVGSVGElement>> => {
    const sizePx = avatarArtGridSizeToPx(size);
    const margin = 0;
    const squareSide = (sizePx - margin * 2) / Math.SQRT2;
    const center = sizePx / 2;
    const offset = center - squareSide / 2;
    const cornerRadius = Math.min(squareSide / 4, 6);
    return (<rect x={offset} y={offset} width={squareSide} height={squareSide} rx={cornerRadius} ry={cornerRadius} transform={`rotate(45 ${center} ${center})`}/>);
};
const createRoundedDiamondShapeDefs = (): AvatarShapeDefs => {
    return createShapeDefs(createRoundedDiamondShape);
};
export const roundedDiamondShapeDefs: AvatarShapeDefs = createRoundedDiamondShapeDefs();
const createPyramidShape = (size: AvatarArtGridSize): React.ReactElement<React.SVGProps<SVGSVGElement>> => {
    switch (size) {
        case "sizing-16":
            return (<path d="M6.33967 1.88987L0.343783 10.8632C-0.549701 12.2002 0.402282 13.9997 2.00375 13.9997H13.996C15.5975 13.9997 16.5495 12.2007 15.656 10.8632L9.66011 1.88937C8.86763 0.702892 7.13266 0.702892 6.34017 1.88937L6.33967 1.88987Z"/>);
        case "sizing-20":
            return (<path d="M7.9247 3.09581L0.429734 14.1398C-0.687135 15.7853 0.502859 18 2.50472 18H17.4953C19.4971 18 20.6871 15.7859 19.5703 14.1398L12.0753 3.0952C11.0847 1.63493 8.91594 1.63493 7.92532 3.0952L7.9247 3.09581Z"/>);
        case "sizing-24":
            return (<path d="M9.50964 3.30128L0.515681 16.416C-0.824562 18.37 0.60343 21 3.00567 21H20.9943C23.3966 21 24.8246 18.3708 23.4843 16.416L14.4904 3.30055C13.3016 1.56648 10.6991 1.56648 9.51039 3.30055L9.50964 3.30128Z"/>);
        case "sizing-28":
            return (<path d="M11.0946 4.50674L0.601628 19.6922C-0.961989 21.9548 0.704002 25 3.50661 25H24.4934C27.296 25 28.962 21.9556 27.3984 19.6922L16.9054 4.5059C15.5186 2.49803 12.4823 2.49803 11.0955 4.5059L11.0946 4.50674Z"/>);
        case "sizing-36":
            return (<path d="M14.2645 4.98616L0.773522 25.0034C-1.23684 27.9858 0.905146 32 4.5085 32H31.4915C35.0949 32 37.2368 27.987 35.2265 25.0034L21.7355 4.98505C19.9524 2.33832 16.0487 2.33832 14.2656 4.98505L14.2645 4.98616Z"/>);
    }
};
const createPyramidShapeDefs = (): AvatarShapeDefs => {
    return createShapeDefs(createPyramidShape);
};
export const pyramidShapeDefs: AvatarShapeDefs = createPyramidShapeDefs();
const createFolderShape = (size: AvatarArtGridSize): React.ReactElement<React.SVGProps<SVGSVGElement>> => {
    switch (size) {
        case "sizing-16":
            return (<path d="M14 3H8L6.2925 1.293C6.105 1.1055 5.8505 1 5.5855 1H2C0.8955 1 0 1.8955 0 3V12C0 13.1045 0.8955 14 2 14H14C15.1045 14 16 13.1045 16 12V5C16 3.8955 15.1045 3 14 3Z"/>);
        case "sizing-20":
            return (<path d="M17.5 4.46154H10L7.86562 2.36062C7.63125 2.12985 7.31312 2 6.98187 2H2.5C1.11937 2 0 3.10215 0 4.46154V15.5385C0 16.8978 1.11937 18 2.5 18H17.5C18.8806 18 20 16.8978 20 15.5385V6.92308C20 5.56369 18.8806 4.46154 17.5 4.46154Z"/>);
        case "sizing-24":
            return (<path d="M21 4.92308H12L9.43875 2.42823C9.1575 2.15419 8.77575 2 8.37825 2H3C1.34325 2 0 3.30881 0 4.92308V18.0769C0 19.6912 1.34325 21 3 21H21C22.6567 21 24 19.6912 24 18.0769V7.84615C24 6.23188 22.6567 4.92308 21 4.92308Z"/>);
        case "sizing-28":
            return (<path d="M24.5 6.38462H14L11.0119 3.49585C10.6838 3.17854 10.2384 3 9.77462 3H3.5C1.56712 3 0 4.51546 0 6.38462V21.6154C0 23.4845 1.56712 25 3.5 25H24.5C26.4329 25 28 23.4845 28 21.6154V9.76923C28 7.90008 26.4329 6.38462 24.5 6.38462Z"/>);
        case "sizing-36":
            return (<path d="M31.5 7.46154H18L14.1581 3.65362C13.7362 3.23535 13.1636 3 12.5674 3H4.5C2.01487 3 0 4.99765 0 7.46154V27.5385C0 30.0023 2.01487 32 4.5 32H31.5C33.9851 32 36 30.0023 36 27.5385V11.9231C36 9.45919 33.9851 7.46154 31.5 7.46154Z"/>);
    }
};
const createFolderShapeDefs = (): AvatarShapeDefs => {
    return createShapeDefs(createFolderShape);
};
export const folderShapeDefs: AvatarShapeDefs = createFolderShapeDefs();

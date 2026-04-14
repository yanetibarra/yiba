export type DeprecatedIllustrationSize = (typeof DeprecatedIllustrationSizes)[number];
export const DeprecatedIllustrationSizes = [
    "xsmall",
    "small",
    "medium",
    "large",
    "xlarge",
] as const;
export type MiniIllustrationSize = (typeof MiniIllustrationSizes)[number];
export const MiniIllustrationSizes = [
    "smallMiniIcon",
    "smallIcon",
    "xsmallAvatar",
    "smallAvatar",
    "largeMiniIcon",
    "mediumAvatar",
    "largeIcon",
    "largeAvatar",
    "xlargeAvatar",
    "hugeAvatar",
] as const;

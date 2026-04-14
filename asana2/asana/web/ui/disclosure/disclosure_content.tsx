import { DisclosureContent as AriaDisclosureContent, useDisclosureContent } from "ariakit";
import type { DisclosureContentOptions, DisclosureContentProps } from "ariakit";
import type * as React from "react";
export const DisclosureContent: React.FC<DisclosureContentProps> = AriaDisclosureContent;
DisclosureContent.displayName = "DisclosureContent";
export { useDisclosureContent };
export type { DisclosureContentProps, DisclosureContentOptions };

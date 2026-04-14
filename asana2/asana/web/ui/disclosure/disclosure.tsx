import { Disclosure as AriaDisclosure, useDisclosure } from "ariakit";
import type { DisclosureOptions, DisclosureProps } from "ariakit";
import type * as React from "react";
export const Disclosure: React.FC<DisclosureProps> = AriaDisclosure;
Disclosure.displayName = "Disclosure";
export { useDisclosure };
export type { DisclosureProps, DisclosureOptions };

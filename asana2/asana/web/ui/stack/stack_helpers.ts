import type { StackGap } from "asana/web/ui/stack/stack";
export const getStackGapPx = (gap?: StackGap): number => {
    if (!gap) {
        return 0;
    }
    switch (gap) {
        case "spacing-0":
            return 0;
        case "spacing-4":
            return 4;
        case "spacing-8":
            return 8;
        case "spacing-12":
            return 12;
        case "spacing-16":
            return 16;
        case "spacing-24":
            return 24;
        case "spacing-32":
            return 32;
        case "spacing-48":
            return 48;
        case "spacing-64":
            return 64;
        case "spacing-80":
            return 80;
    }
};

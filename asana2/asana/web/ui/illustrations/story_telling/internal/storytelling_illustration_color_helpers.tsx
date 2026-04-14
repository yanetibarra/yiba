export const strokeClassName = (hex?: string): string | undefined => {
    switch (hex ? hex.toLowerCase() : undefined) {
        case "#690031":
            return "Default";
        case "#2cff36":
            return "Accent";
        default:
            return undefined;
    }
};
export const fillClassName = (hex?: string): string | undefined => {
    switch (hex ? hex.toLowerCase() : undefined) {
        case "#ffeaec":
            return "Default";
        case "#ffffff":
        case "#fff":
        case "white":
            return "Weak";
        case "#ff584a":
            return "Primary";
        default:
            return undefined;
    }
};

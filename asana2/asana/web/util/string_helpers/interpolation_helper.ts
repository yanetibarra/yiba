export const CURLY_BRACE_REGEX: RegExp = /\{(\w*?)\}/g;
export const TAG_REGEX: RegExp = /<(\w+)>([\s\S]*?)<\/\1>/;
export function replaceTokens(template: string, callback: (argument: string) => string): string {
    return template.replace(CURLY_BRACE_REGEX, (expression, argument) => {
        return callback(argument);
    });
}
export interface MatchedTag {
    tagName: string;
    contents: string;
}
export function regexSplit(regex: RegExp, str: string): (MatchedTag | string)[] {
    const l = [];
    let i = 0;
    while (i < str.length) {
        const match = regex.exec(str.slice(i));
        regex.lastIndex = 0;
        if (match === null || match === undefined) {
            l.push(str.slice(i));
            break;
        }
        else {
            if (match.index > 0) {
                l.push(str.slice(i, i + match.index));
            }
            if (match.length > 1) {
                l.push({
                    tagName: match[1]!,
                    contents: match[2]!,
                });
            }
            i += match.index + match[0]!.length;
        }
    }
    return l;
}
export function tokensInTemplate(template: string): string[] {
    const tokens: string[] = [];
    replaceTokens(template, token => {
        tokens.push(token);
        return "";
    });
    return tokens;
}
function wrapInCurlyBraces(inString: string) {
    return `{${inString}}`;
}
function missingInterpolationArgumentMessage(template: string, values: any) {
    const templateMessage = `You tried to interpolate the string "${template.slice(50)}" `;
    const allMissing = tokensInTemplate(template).filter(requiredArg => {
        return values[requiredArg] === undefined;
    });
    let missingMessage: string;
    if (allMissing.length === 1) {
        missingMessage = `- but you didn't provide a value for {${allMissing[0]}}.`;
    }
    else {
        const missingList = allMissing.map(wrapInCurlyBraces).join(", ");
        missingMessage = `- but you didn't provide values for ${missingList}.`;
    }
    return templateMessage + missingMessage;
}
function ensureString(inArg: string | number) {
    if (typeof inArg === "number") {
        try {
            return Math.round(inArg).toLocaleString();
        }
        catch {
            return Math.round(inArg).toFixed();
        }
    }
    else {
        return inArg;
    }
}
export function interpolate(template: string, maybeValues?: Record<string, string | number>): string {
    const values = maybeValues || {};
    const interpolated = replaceTokens(template, tokenName => {
        if (values[tokenName] === undefined) {
            throw new Error(missingInterpolationArgumentMessage(template, values));
        }
        else {
            return ensureString(values[tokenName]!);
        }
    });
    return interpolated;
}
const _default_1: {
    interpolate: typeof interpolate;
} = {
    interpolate,
};
export default _default_1;

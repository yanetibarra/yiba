import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import type { TxFragment } from "asana/web/services/localization/localization_service";
import type LocalizationService from "asana/web/services/localization/localization_service";
import * as LocaleHelpers from "asana/web/util/i18n_helpers/locale_helpers";
import type * as React from "react";
export type Conjunction = "and" | "or";
export const CONJUNCTIONS: Record<string, Conjunction> = {
    AND: "and",
    OR: "or",
};
export function localizedGrammaticalList(strings: React.ReactNode[], conjunction: Conjunction, localizationService: LocalizationService): React.ReactNode {
    const { tx } = localizationService;
    const langConfig = LocaleHelpers.getLanguageConfiguration(localizationService.localeNonReactive().name);
    const numStrings = strings.length;
    switch (numStrings) {
        case 0:
            return "";
        case 1:
            return strings[0];
        case 2:
            if (conjunction === CONJUNCTIONS.AND) {
                return tx("{string1} and {string2}", {
                    string1: strings[0],
                    string2: strings[1],
                });
            }
            else if (conjunction === CONJUNCTIONS.OR) {
                return tx("{string1} or {string2}", {
                    string1: strings[0],
                    string2: strings[1],
                });
            }
            else {
                throw new Error(`Unknown conjunction: ${conjunction}`);
            }
        default:
            const string1 = strings[0];
            const middleStrings = strings
                .slice(1, numStrings - 1)
                .reduce<React.ReactNode[]>((items, item) => items.concat(item, langConfig.grammaticalListSeparator), []);
            middleStrings.pop();
            const lastString = strings[numStrings - 1];
            if (conjunction === CONJUNCTIONS.AND) {
                return tx("{string1}, {middleStrings}, and {lastString}", {
                    string1,
                    middleStrings,
                    lastString,
                });
            }
            else if (conjunction === CONJUNCTIONS.OR) {
                return tx("{string1}, {middleStrings}, or {lastString}", {
                    string1,
                    middleStrings,
                    lastString,
                });
            }
            else {
                throw new Error(`Unknown conjunction: ${conjunction}`);
            }
    }
}
export const renderUpTo3NamesAndNumberOfOthers = (args: {
    namesToDisplay: React.ReactNode[];
    numOthers: number;
    services: CoreServiceSet;
}): string | TxFragment => {
    const { namesToDisplay, services } = args;
    let { numOthers } = args;
    let text: TxFragment | string = "";
    const { tx } = services.localization;
    if (numOthers < 0) {
        numOthers = 0;
    }
    if (namesToDisplay.length === 1 && numOthers === 0) {
        text = tx("{projectMember1}", {
            projectMember1: namesToDisplay[0],
        });
    }
    else if (namesToDisplay.length === 1 && numOthers >= 1) {
        text = tx("{projectMember1} and {count} others", {
            projectMember1: namesToDisplay[0],
            count: numOthers,
        });
    }
    else if (namesToDisplay.length === 2 && numOthers === 0) {
        text = tx("{projectMember1} and {projectMember2}", {
            projectMember1: namesToDisplay[0],
            projectMember2: namesToDisplay[1],
        });
    }
    else if (namesToDisplay.length === 2 && numOthers >= 1) {
        text = tx("{projectMember1}, {projectMember2} and {count} others", {
            projectMember1: namesToDisplay[0],
            projectMember2: namesToDisplay[1],
            count: numOthers,
        });
    }
    else if (namesToDisplay.length === 3 && numOthers === 0) {
        text = tx("{projectMember1}, {projectMember2}, and {projectMember3}", {
            projectMember1: namesToDisplay[0],
            projectMember2: namesToDisplay[1],
            projectMember3: namesToDisplay[2],
        });
    }
    else if (namesToDisplay.length === 3 && numOthers >= 1) {
        text = tx("{projectMember1}, {projectMember2}, {projectMember3}, and {count} others", {
            projectMember1: namesToDisplay[0],
            projectMember2: namesToDisplay[1],
            projectMember3: namesToDisplay[2],
            count: numOthers,
        });
    }
    else {
        services.errorNotification.recordWarning("renderUpTo3NamesAndNumberOfOthers ", {
            metadata: {
                numNames: namesToDisplay.length.toString(),
                numOthers: numOthers.toString(),
            },
            subscriberTaskIds: ["1203008175285357"],
        });
    }
    return text;
};
export const renderUpTo3NamesAndOthers = (args: {
    namesToDisplay: React.ReactNode[];
    showOthersOverride?: boolean;
    services: CoreServiceSet;
}): TxFragment | null => {
    const { namesToDisplay, showOthersOverride, services } = args;
    const { tx } = services.localization;
    const numNamesToDisplay = Math.max(0, namesToDisplay.length);
    if (numNamesToDisplay === 0) {
        return null;
    }
    if (showOthersOverride || numNamesToDisplay >= 4) {
        if (numNamesToDisplay === 1) {
            return tx("{name1} and others", { name1: namesToDisplay[0] });
        }
        else {
            return tx("{name1}, {name2}, and others", {
                name1: namesToDisplay[0],
                name2: namesToDisplay[1],
            });
        }
    }
    else {
        if (numNamesToDisplay === 1) {
            return tx("{projectMember1}", { projectMember1: namesToDisplay[0] });
        }
        else if (numNamesToDisplay === 2) {
            return tx("{projectMember1} and {projectMember2}", {
                projectMember1: namesToDisplay[0],
                projectMember2: namesToDisplay[1],
            });
        }
        else {
            return tx("{projectMember1}, {projectMember2}, and {projectMember3}", {
                projectMember1: namesToDisplay[0],
                projectMember2: namesToDisplay[1],
                projectMember3: namesToDisplay[2],
            });
        }
    }
};
export function localizedGrammaticalListOfUsers(userNames: React.ReactNode[], localizationService: LocalizationService, otherUsersWrapper?: (s: string) => React.ReactNode): React.ReactNode {
    const { tx } = localizationService;
    const numUsers = userNames.length;
    switch (numUsers) {
        case 0:
            return tx("Asana [noun]");
        case 1:
            return tx("{userName}", {
                userName: userNames[0],
            });
        case 2:
            return tx("{userName1} and {userName2}", {
                userName1: userNames[0],
                userName2: userNames[1],
            });
        case 3:
            return tx("{userName1}, {userName2}, and {userName3}", {
                userName1: userNames[0],
                userName2: userNames[1],
                userName3: userNames[2],
            });
        default:
            const numOthers = numUsers - 2;
            return tx("{userName1}, {userName2}, <otherUsersWrapper>and {numberAtLeast2} others</otherUsersWrapper>", {
                userName1: userNames[0],
                userName2: userNames[1],
                numberAtLeast2: numOthers,
                otherUsersWrapper: otherUsersWrapper ? otherUsersWrapper : (s: string) => s,
            });
    }
}

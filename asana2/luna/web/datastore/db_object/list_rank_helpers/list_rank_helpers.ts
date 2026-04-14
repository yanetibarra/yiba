import * as Assert from "assert";
import * as Maybe from "luna/web/tsutil/maybe";
export const RANK_NOT_IN_LIST = ":removed";
type RankValue = string;
function charsStartingAt(firstChar: string, numChars: number): Array<string> {
    Assert.strictEqual(firstChar.length, 1);
    const firstCode = firstChar.charCodeAt(0);
    const resultChars: string[] = [];
    for (let index = 0; index < numChars; index++) {
        resultChars.push(String.fromCharCode(firstCode + index));
    }
    return resultChars;
}
const _alphabet: Array<string> = ([] as string[])
    .concat(charsStartingAt("0", 10), charsStartingAt("A", 26), charsStartingAt("a", 26))
    .sort();
const _new_alphabet_length = Math.min(36, _alphabet.length);
const _ordinals: Record<string, number> = (() => {
    const ordinals: Record<string, number> = {};
    _alphabet.forEach((character, index) => {
        ordinals[character] = index;
    });
    return ordinals;
})();
const _minChar = _alphabet[0]!;
const _maxChar = _alphabet[_new_alphabet_length - 1]!;
const _midpoint = (() => {
    Assert.strictEqual(_new_alphabet_length % 2, 0);
    return _alphabet[_new_alphabet_length / 2]!;
})();
const _preferredKeyLength = 4;
const _minCollisionInverseFrequency = 1e12;
const _randomSuffixLength: number = (() => {
    return Math.ceil(Math.log(_minCollisionInverseFrequency) / Math.log(_new_alphabet_length));
})();
function _nextChar(character: string): string | undefined {
    const maybeOrdinal = _ordinals[character];
    const ordinal = Maybe.valueOrThrow(maybeOrdinal, `Given character ${character} is not part of the alphabet`) + 1;
    return ordinal < _new_alphabet_length ? _alphabet[ordinal] : undefined;
}
function _prevChar(character: string): string | undefined {
    const maybeOrdinal = _ordinals[character];
    const ordinal = Maybe.valueOrThrow(maybeOrdinal, `Given character ${character} is not part of the alphabet`) - 1;
    return _alphabet[ordinal];
}
function _padRank(rankPrefix: string, paddingChar: string, desiredLength = _preferredKeyLength): string {
    let paddedRank = rankPrefix;
    while (paddedRank.length < desiredLength) {
        paddedRank += paddingChar;
    }
    Assert.ok(paddedRank.length >= desiredLength);
    return paddedRank;
}
function _rankAfter(rank: RankValue): string {
    const rankValue = _padRank(rank, _minChar);
    let nextChar: string | undefined;
    for (let index = _preferredKeyLength - 1; index >= 0; index--) {
        nextChar = _nextChar(rankValue[index]!);
        if (nextChar !== undefined) {
            return rankValue.slice(0, index) + nextChar;
        }
    }
    for (let index = _preferredKeyLength; index < rankValue.length; index++) {
        nextChar = _nextChar(rankValue[index]!);
        if (nextChar !== undefined) {
            return rankValue.slice(0, index) + nextChar;
        }
    }
    return rankValue + _alphabet[1];
}
function _rankBefore(rankValue: RankValue): string {
    for (let index = Math.min(_preferredKeyLength, rankValue.length) - 1; index >= 0; index--) {
        const prevChar = _prevChar(rankValue[index]!);
        if (prevChar !== undefined) {
            return _padRank(rankValue.slice(0, index) + prevChar, _maxChar);
        }
    }
    return _bisectInternal(_minChar, rankValue);
}
function _bisectInternal(rankValue1: RankValue | null, rankValue2: RankValue | null): string {
    if (rankValue1 !== null && rankValue2 !== null) {
        const maxLength = Math.max(rankValue1.length, rankValue2.length) + 1;
        rankValue1 = _padRank(rankValue1, _minChar, maxLength);
        rankValue2 = _padRank(rankValue2, _minChar, maxLength);
        if (rankValue1 === rankValue2) {
            return rankValue1;
        }
        Assert.ok(rankValue1 < rankValue2, "lower bound rank should be smaller than upper bound rank");
        let firstDifference: number | null = null;
        for (let index = 0; index < maxLength; index++) {
            if (rankValue1[index] !== rankValue2[index]) {
                firstDifference = index;
                break;
            }
        }
        firstDifference = firstDifference!;
        let newChar: string;
        const differentChar1 = rankValue1[firstDifference]!;
        const differentChar2 = rankValue2[firstDifference]! > _maxChar ? _maxChar : rankValue2[firstDifference]!;
        const nextChar = _nextChar(differentChar1);
        if (nextChar !== undefined && nextChar !== differentChar2) {
            Assert.ok(differentChar1 < differentChar2);
            newChar = _bisectChars(nextChar, Maybe.valueOrThrow(_prevChar(differentChar2), `Was not able to find previous char for ${differentChar2}`));
            const newRank = _replaceChar(rankValue1, firstDifference, newChar);
            Assert.ok(rankValue1 < newRank && newRank < rankValue2);
            return newRank;
        }
        let newRankValue: string | null = null;
        for (let index = firstDifference + 1; index < maxLength; index++) {
            if (rankValue1[index]! < _maxChar) {
                newChar = _bisectChars(Maybe.valueOrThrow(_nextChar(rankValue1[index]!), `Was not able to find next char for ${rankValue1[index]}`), _maxChar);
                newRankValue = _replaceChar(rankValue1, index, newChar);
                break;
            }
            else if (rankValue2[index] !== _minChar) {
                newChar = _bisectChars(_minChar, Maybe.valueOrThrow(_prevChar(rankValue2[index]!), `Was not able to find prev char for ${rankValue2[index]}`));
                newRankValue = _replaceChar(rankValue2, index, newChar);
                break;
            }
        }
        Assert.ok(newRankValue !== null);
        Assert.ok(rankValue1 < newRankValue! && newRankValue! < rankValue2);
        return newRankValue!;
    }
    else if (rankValue1 === null && rankValue2 !== null) {
        return _rankBefore(rankValue2);
    }
    else if (rankValue1 !== null && rankValue2 === null) {
        return _rankAfter(rankValue1);
    }
    else {
        return _midpoint;
    }
}
function _bisectChars(minChar: string, maxChar: string): string {
    const minOrdinal = _ordinals[minChar]! >= _new_alphabet_length
        ? _new_alphabet_length - 1
        : _ordinals[minChar]!;
    const maxOrdinal = _ordinals[maxChar]! >= _new_alphabet_length
        ? _new_alphabet_length - 1
        : _ordinals[maxChar]!;
    Assert.ok(minOrdinal < _new_alphabet_length);
    Assert.ok(maxOrdinal < _new_alphabet_length);
    const newOrdinal = Math.round((minOrdinal + maxOrdinal) / 2);
    Assert.ok(minOrdinal <= newOrdinal && newOrdinal <= maxOrdinal);
    Assert.ok(_alphabet[newOrdinal] !== undefined);
    return _alphabet[newOrdinal]!;
}
function _replaceChar(originalValue: string, modificationIndex: number, newChar: string) {
    Assert.ok(modificationIndex < originalValue.length);
    return originalValue.slice(0, modificationIndex) + newChar;
}
function _trimRank(untrimmedRank: string): RankValue {
    let trimIndex: number;
    for (trimIndex = untrimmedRank.length - 1; trimIndex > 0; trimIndex--) {
        if (untrimmedRank[trimIndex] !== _minChar) {
            break;
        }
    }
    return untrimmedRank.slice(0, trimIndex + 1);
}
export function validateRank(value: RankValue): void {
    if (value !== RANK_NOT_IN_LIST) {
        if (value.search(/[^0-9a-zA-Z]/) !== -1) {
            const error: Error & {
                execution_context_stack?: {
                    metadata: {
                        value: string;
                    };
                }[];
            } = new Error("Invalid value provided for ListRank");
            error.execution_context_stack = [{ metadata: { value } }];
            throw error;
        }
    }
}
export function bisectRanksAvoidCollision(rank1: RankValue | null, rank2: RankValue | null): RankValue {
    const bisectedRank = _bisectInternal(rank1, rank2);
    let perturbation = "";
    let index: number;
    for (index = 0; index < _randomSuffixLength; index++) {
        const randomOrdinal: number = Math.round(Math.random() * (_new_alphabet_length - 1));
        const randomChar = _alphabet[randomOrdinal];
        Assert.ok(randomChar !== undefined);
        perturbation += randomChar;
    }
    const untrimmedRank = _padRank(bisectedRank, _minChar) + perturbation;
    validateRank(untrimmedRank);
    return _trimRank(untrimmedRank);
}
export function bisect(rank1: RankValue | null, rank2: RankValue | null): RankValue {
    const untrimmedRank = _bisectInternal(rank1, rank2);
    validateRank(untrimmedRank);
    return _trimRank(untrimmedRank);
}

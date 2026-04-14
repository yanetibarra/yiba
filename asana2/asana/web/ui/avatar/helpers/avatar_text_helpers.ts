export const truncateTextForAvatar = (text: string, numberOfCharacters: number): string => {
    return text.length <= numberOfCharacters
        ? text
        : text
            .split(" ")
            .map(word => word[0])
            .join("")
            .slice(0, numberOfCharacters);
};

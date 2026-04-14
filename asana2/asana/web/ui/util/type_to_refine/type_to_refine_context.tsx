import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
export type TypeToRefineContextRegisteredItem = {
    id: string;
    searchableTerm: string;
};
export interface TypeToRefineContextProps {
    children?: React.ReactNode;
    services: UiServiceSet;
}
export type TypeToRefineContextContext = {
    registerItem: (id: string, searchableTerm: string | null) => void;
    unregisterItem: (id: string) => void;
    searchResultItemId: (searchCharacter: string) => string | null;
};
export const TypeToRefineContextReactContext: React.Context<TypeToRefineContextContext | null> = React.createContext<TypeToRefineContextContext | null>(null);
export const TypeToRefineContext: React.FC<TypeToRefineContextProps> = ({ services, children }) => {
    const [registeredItems, setRegisteredItems] = React.useState<TypeToRefineContextRegisteredItem[]>([]);
    const [previouslySearchedTerm, setPreviouslySearchedTerm] = React.useState<string>("");
    const registerItem = (id: string, searchableTerm: string | null) => {
        setRegisteredItems(items => [
            ...items,
            {
                id,
                searchableTerm: searchableTerm?.toLowerCase() ?? "",
            },
        ]);
    };
    const unregisterItem = (id: string) => {
        setRegisteredItems(items => items.filter(item => item.id !== id));
    };
    const matchingItemId = (textToFind: string): string | null => {
        const foundItem = registeredItems.find((item: TypeToRefineContextRegisteredItem) => item.searchableTerm.toLowerCase().startsWith(textToFind.toLowerCase()));
        if (foundItem !== undefined) {
            return foundItem.id;
        }
        return null;
    };
    const searchResultItemId = (searchCharacter: string) => {
        const searchText = previouslySearchedTerm + searchCharacter;
        const foundItemId = matchingItemId(searchText);
        if (foundItemId !== null) {
            setPreviouslySearchedTerm(searchText);
            return foundItemId;
        }
        const foundCharacterId = matchingItemId(searchCharacter);
        if (foundCharacterId !== null) {
            setPreviouslySearchedTerm(searchCharacter);
            return foundCharacterId;
        }
        setPreviouslySearchedTerm("");
        return null;
    };
    return (<TypeToRefineContextReactContext.Provider value={{
            registerItem,
            unregisterItem,
            searchResultItemId,
        }}>
            {children}
        </TypeToRefineContextReactContext.Provider>);
};
TypeToRefineContext.displayName = "TypeToRefineContext";

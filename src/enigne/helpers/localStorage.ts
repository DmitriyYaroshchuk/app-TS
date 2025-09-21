import type {TypeSmilesState} from "./types.ts";
import defaultSmiles from "./defaultSmiles.ts";
import {handleStorageError} from "./handleError.ts";

export const getDataFromLS = (storageKey : string) : TypeSmilesState => {
    try {
        const data : string | null = localStorage.getItem(storageKey);
        if (!data) {
            return {
                smiles: defaultSmiles,
                winner: null
            }
        }
        return JSON.parse(data);
    } catch (error) {
        handleStorageError(error);
    }
}

export const postDataToLS = (data : TypeSmilesState, storageKey : string) => {
    try {
        localStorage.setItem(storageKey, JSON.stringify(data));
    } catch (error) {
        handleStorageError(error);
    }
}
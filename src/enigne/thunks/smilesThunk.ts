import {createAsyncThunk} from "@reduxjs/toolkit";
import type {TypeSmilesState} from "../helpers/types.ts";
import {getDataFromLS, postDataToLS} from "../helpers/localStorage.ts";
import type {RootState} from "../init/store.ts";

export const getSmiles = createAsyncThunk<TypeSmilesState, string>('smiles/getSmiles', async (storageKey) => {
    return getDataFromLS(storageKey);
});

export const saveSmile = createAsyncThunk<void, string, { state: RootState }>('smiles/saveSmile', async (storageKey, thunkAPI) => {
    const { smiles, winner } = thunkAPI.getState().smilesReducer
    postDataToLS({ smiles, winner }, storageKey);
});
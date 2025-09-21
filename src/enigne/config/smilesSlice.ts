import defaultSmiles from "../helpers/defaultSmiles.ts";
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {TypeSmilesState} from "../helpers/types.ts";
import {getSmiles} from "../thunks/smilesThunk.ts";



const initialState : TypeSmilesState = {
    smiles: defaultSmiles,
    winner: null
}

const smilesSlice = createSlice({
    name: "smiles",
    initialState,
    reducers: {
        voteSmile: (state, action : PayloadAction<string> ) : void => {
            const smile = state.smiles.find((smile) => smile.id === action.payload);
            if (smile) {
                smile.count++;
            }
        },
        defineWinner: (state) : void => {
            state.winner = state.smiles.reduce((accum, item) => accum.count > item.count ? accum : item, state.smiles[0]);
        },
        clearResults: (state) => {
            state.smiles = defaultSmiles;
            state.winner = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getSmiles.fulfilled, (state, action : PayloadAction<TypeSmilesState>) => {
                state.smiles = action.payload.smiles;
                state.winner = action.payload.winner;
            })
            .addCase(getSmiles.rejected, (state) => {
                state.smiles = defaultSmiles;
                state.winner = null;
            })
    }
});
export const { voteSmile, defineWinner, clearResults } = smilesSlice.actions;
export default smilesSlice.reducer;
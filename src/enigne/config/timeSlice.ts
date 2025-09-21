import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {TypeTime, TypeTimeState} from "../helpers/types.ts";
import {updateRemainingTime} from "../thunks/timeThunk.ts";

const initialState : TypeTimeState = {
    time: {
        hours: 0,
        minutes: 0,
        seconds: 0
    }
}

const timeSlice = createSlice({
    name: "time",
    initialState,
    reducers: {
        setTime: (state, action : PayloadAction<TypeTime>) => {
            state.time = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(updateRemainingTime.fulfilled, (state, action) => {
                state.time = action.payload;
            })
    }
});
export default timeSlice.reducer;
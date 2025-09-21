import {createAsyncThunk} from "@reduxjs/toolkit";
import type {TypeTimerState} from "../helpers/types.ts";
import {updateTimer} from "../config/timerSlice.ts";

export const initTime = createAsyncThunk<void, void, { state: { timer: TypeTimerState } }>(
    "timer/initTime",
    async (_, thunkAPI) => {
        const tick = (() => {
            if (!thunkAPI.getState().timer.timerStatus) {
                clearInterval(timerId);
                return;
            }
            thunkAPI.dispatch(updateTimer());
        });
        const timerId = setInterval(tick, 10);

    }
);
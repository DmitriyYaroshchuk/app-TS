import {createSlice} from "@reduxjs/toolkit";
import type {TypeTimerState} from "../helpers/types.ts";
import {initTime} from "../thunks/timerThunk.ts";

const initialState: TypeTimerState = {
    time: {
        hours: 0,
        minutes: 0,
        seconds: 0,
        milliseconds: 0
    },
    timerResults: [],
    timerStatus: false
}

const timerSlice = createSlice({
    name: 'timer',
    initialState,
    reducers: {
        updateTimer: (state) => {
            let { hours, minutes, seconds, milliseconds } = state.time;
            milliseconds += 10;

            if (milliseconds >= 999) {
                milliseconds = 0;
                seconds += 1;
            }

            if (seconds >= 59) {
                seconds = 0;
                minutes += 1;
            }

            if (minutes >= 59) {
                minutes = 0;
                hours += 1;
            }
            state.time = { hours, minutes, seconds, milliseconds };
        },
        startTimer: (state) => {
            state.timerStatus = true;
        },
        stopTimer: (state) => {
            state.timerStatus = false;
        },
        resetTimer: (state) => {
            state.timerResults.push(state.time);
            state.time = { hours: 0, minutes: 0, seconds: 0, milliseconds: 0 }
        }
    },
    extraReducers: (builder) => {
        builder.addCase(initTime.pending, (state) => {
            state.timerStatus = true;
        });
    },
});

export const { startTimer, updateTimer, stopTimer, resetTimer } = timerSlice.actions;

export default timerSlice.reducer;
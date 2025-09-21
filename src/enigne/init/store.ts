import {configureStore} from "@reduxjs/toolkit";
import {type TypedUseSelectorHook, useDispatch, useSelector} from "react-redux";
import smilesSlice from "../config/smilesSlice.ts";
import timeSlice from "../config/timeSlice.ts";
import timerSlice from "../config/timerSlice.ts";
import todoSlice from "../config/todoSlice.ts";

export const store = configureStore({
    reducer: {
        smilesReducer: smilesSlice,
        timeReducer: timeSlice,
        timerReducer: timerSlice,
        todoReducer: todoSlice
    }
});

export type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export const useAppSelector : TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch = () => useDispatch<AppDispatch>();
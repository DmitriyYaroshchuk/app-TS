import {createAsyncThunk} from "@reduxjs/toolkit";
import type {TypeTime} from "../helpers/types.ts";

export const updateRemainingTime = createAsyncThunk<TypeTime, void, { rejectValue: { error: string } }>('time/updateRemainingTime', async (_, thunkApi) => {
    try {
        const tomorrow: Date = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        const currentTime : Date = new Date();
        const timeDiffer : number = Number(tomorrow) - Number(currentTime);

        if (timeDiffer <= 0) {
            return { hours: 0, minutes: 0, seconds: 0 }
        }

        const hours = Math.floor((timeDiffer % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiffer % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiffer % (1000 * 60)) / 1000);

        return { hours, minutes, seconds };
    } catch {
        return thunkApi.rejectWithValue({ error: 'Что-то произошло при инициализации' });
    }
});
import {v4 as uuidv4} from "uuid";
import axios, {type AxiosError, type AxiosResponse} from "axios";
import {createAsyncThunk} from "@reduxjs/toolkit";
import type {TypeTodo} from "../helpers/types.ts";
import {deleteData, getData, postData, updateData} from "../helpers/axios.ts";

function handleAxiosError(error: unknown): { error: string } {
    let message = 'Неизвестная ошибка';

    if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ error?: string }>;
        message = axiosError.response?.data?.error ?? axiosError.message;
    }
    return {error: message}
}

export const getTodos =
    createAsyncThunk<TypeTodo[], void, { rejectValue: { error: string } }>
    ('todos/getTodos', async (_, thunkApi) => {
        try {
            const response: AxiosResponse<TypeTodo[]> = await getData();
            return response.data;
        } catch (error: unknown) {
            return thunkApi.rejectWithValue(handleAxiosError(error));
        }
    });

export const createTodo =
    createAsyncThunk<TypeTodo, string, { rejectValue: { error: string }}>
    ('todos/createTodo', async (text, thunkApi) => {
        try {
            const data : TypeTodo = {
                id: uuidv4(),
                text: text,
                completed: false
            }
            const request : AxiosResponse<TypeTodo> = await postData(data);
            return request.data;

        } catch (error: unknown) {
            return thunkApi.rejectWithValue(handleAxiosError(error));
        }
    });

export const deleteTodo = createAsyncThunk<string, string, { rejectValue: { error: string }}>('todos/deleteTodo', async (id, thunkApi) => {
    try {
        const response : AxiosResponse<TypeTodo> = await deleteData(id);
        return response.data.id;
    } catch (error: unknown) {
        return thunkApi.rejectWithValue(handleAxiosError(error));
    }
});

export const toggleTodo = createAsyncThunk<TypeTodo, TypeTodo, { rejectValue: { error: string }}>('todos/toggleTodo', async (data, thunkApi) => {
    try {
        const updatedTodo = { ...data, completed: !data.completed }
        const response : AxiosResponse<TypeTodo>  = await updateData(updatedTodo);
        return response.data;
    } catch (error: unknown) {
        return thunkApi.rejectWithValue(handleAxiosError(error));
    }
});

export const saveEditTodo = createAsyncThunk<TypeTodo, TypeTodo, { rejectValue: { error: string }}>('todos/editTodo', async (data, thunkApi) => {
    try {
        const response : AxiosResponse<TypeTodo> = await updateData(data);
        return response.data;
    } catch (error: unknown) {
        return thunkApi.rejectWithValue(handleAxiosError(error));
    }
});
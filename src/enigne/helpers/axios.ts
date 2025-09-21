import axios from "axios";
import type {TypeTodo} from "./types.ts";
export const API_URL : string = 'http://localhost:3001';
axios.defaults.baseURL = API_URL;

export const getData = async ()  => {
    return await axios.get<TypeTodo[]>('/todos', {
        params: {
            limit: 10,
        }
    });
}

export const postData = async (data : TypeTodo)  => {
    return await axios.post<TypeTodo>('/todos', data);
}

export const deleteData = async (id: string)  => {
    return await axios.delete<TypeTodo>(`/todos/${id}`);
}

export const updateData = async (data : TypeTodo)  => {
    return await axios.patch(`/todos/${data.id}`, data);
}
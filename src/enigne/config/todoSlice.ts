import {createSlice, type PayloadAction, type WritableDraft} from "@reduxjs/toolkit";
import type {TypeTodo, TypeTodoState} from "../helpers/types.ts";
import {createTodo, deleteTodo, getTodos, saveEditTodo, toggleTodo} from "../thunks/todoThunk.ts";



const initialState: TypeTodoState = {
    todos: [],
    editingTodo: null,
    error: null,

}

const handleRejected = (
    state: WritableDraft<TypeTodoState>,
    action: PayloadAction<{ error: string } | undefined>
) => {
    state.error = action.payload ?? { error: 'Что-то пошло не так' };
};

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        editTodo: (state, action: PayloadAction<string>) : void => {
            if (action.payload) {
                const currentTodo = state.todos.find((todo) => todo.id === action.payload);
                if (currentTodo) {
                    state.editingTodo = currentTodo;
                }
            }
        },
        cancelTodo: (state) => {
            state.editingTodo = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getTodos.fulfilled, (state, action : PayloadAction<TypeTodo[]>) => {
                state.todos = action.payload;
            })
            .addCase(getTodos.rejected, handleRejected)
            .addCase(createTodo.fulfilled, (state, action) => {
                if (action.payload) {
                    state.todos.push(action.payload);
                }
            })
            .addCase(createTodo.rejected, handleRejected)
            .addCase(deleteTodo.fulfilled, (state, action) => {
                if (action.payload) {
                    state.todos = state.todos.filter((todo) => todo.id !== action.payload);
                    if (state.editingTodo?.id === action.payload) {
                        state.editingTodo = null;
                    }
                }
            })
            .addCase(deleteTodo.rejected, handleRejected)
            .addCase(toggleTodo.fulfilled, (state, action) => {
                state.todos = state.todos.map((todo) => {
                    if (todo.id === action.payload.id) {
                        return action.payload;
                    }
                    return todo;
                })
            })
            .addCase(toggleTodo.rejected, handleRejected)
            .addCase(saveEditTodo.fulfilled, (state, action : PayloadAction<TypeTodo>) => {
                if (action.payload) {
                    state.todos = state.todos.map((todo) => {
                        if (todo.id === action.payload.id) {
                            return action.payload
                        }
                        return todo;
                    });
                    state.editingTodo = null;
                }
            })
            .addCase(saveEditTodo.rejected, handleRejected)
    }
});
export const {
    editTodo, cancelTodo } = todoSlice.actions;
export default todoSlice.reducer;
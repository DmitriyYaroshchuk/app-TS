import React, {useEffect, useState, type FormEvent, type JSX} from "react";
import type { TypeFormProps } from "../../../enigne/helpers/types.ts";
import { useAppDispatch, useAppSelector } from "../../../enigne/init/store.ts";
import { cancelTodo } from "../../../enigne/config/todoSlice.ts";
import {createTodo, saveEditTodo} from "../../../enigne/thunks/todoThunk.ts";
import Button from "../Button/Button.tsx";
import styles from "./from.module.scss";

function Form({ inputRef }: TypeFormProps): JSX.Element {
    const dispatch = useAppDispatch();
    const [inputValue, setInputValue] = useState('');
    const editingTodo = useAppSelector(state => state.todoReducer.editingTodo);

    const handleAddTodo = (): void => {
        if (inputValue) {
            dispatch(createTodo(inputValue));
        }
        setInputValue('');
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
        event.preventDefault();
        if (editingTodo) {
            handleSaveTodo();
        } else {
            handleAddTodo();
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
        if (event.key === "Enter") {
            editingTodo ? handleSaveTodo() : handleAddTodo();
        }
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        setInputValue(event.target.value);
    };

    const handleSaveTodo = (): void => {
        if (editingTodo && editingTodo.id) {
            dispatch(saveEditTodo({ ...editingTodo, text: inputValue }));
            setInputValue('');
        }
    };

    const handleCancelTodo = (): void => {
        dispatch(cancelTodo());
        setInputValue('');
    };

    useEffect(() => {
        if (editingTodo) {
            setInputValue(editingTodo.text);
        }
    }, [editingTodo]);

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label}>
                <input
                    className={styles.input}
                    type="text"
                    name="value"
                    value={inputValue}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    ref={inputRef}
                />
            </label>
            {
                editingTodo ? (
                    <>
                        <Button baseClass='btn' cssClass={styles.btnCancel} text="Отменить" type="button" onClick={handleCancelTodo} />
                        <Button baseClass='btn' cssClass={styles.btnSave} text="Сохранить" type="submit" />
                    </>
                ) : (
                    <Button baseClass='btn' cssClass={styles.btnAdd} text="Добавить" type="submit" />
                )
            }
        </form>
    );
}

export default Form;

import {type JSX, useEffect, useRef} from "react";
import {useAppDispatch, useAppSelector} from "../../../enigne/init/store.ts";
import {deleteTodo, getTodos} from "../../../enigne/thunks/todoThunk.ts";
import { Flipper } from 'react-flip-toolkit';
import Button from "../../components/Button/Button.tsx";
import styles from './todo.module.scss';
import Form from './../../components/Form/Form.tsx';
import Statistics from "../../components/Statistics/Statistics.tsx";
import TodoItem from "../../components/TodoItem/TodoItem.tsx";
function Todo() : JSX.Element {
    const dispatch = useAppDispatch();
    const todos = useAppSelector(state => state.todoReducer.todos);
    const inputRef = useRef<HTMLInputElement | null>(null);

    const handleClearTodos = () : void => {
        todos.forEach((todo) => dispatch(deleteTodo(todo.id)));
    }

    useEffect(() => {
        dispatch(getTodos())
    }, [dispatch]);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    return (
        <>
            <h1 className="title">TodoList</h1>
            <Form
                inputRef={inputRef}
            />
            <Flipper
                flipKey={todos.map((todo) => todo.id).join('')}
                spring="gentle"
                staggerConfig={{
                    default: {
                        speed: 0.5,
                        reverse: false
                    }
                }}
            >
                {
                    todos
                        .slice()
                        .sort((a, b) => Number(a.completed) - Number(b.completed))
                        .map((todo) => (
                            <TodoItem
                                key={todo.id}
                                todo={todo}
                            />
                        ))
                }
            </Flipper>
            <Statistics todos={todos}/>
            <Button baseClass='btn' cssClass={styles.form__btn__delete} text="Очистить список" type='button' onClick={handleClearTodos}/>
        </>
    )
}
export default Todo;
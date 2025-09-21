import type { JSX } from "react";
import { Flipped } from "react-flip-toolkit";
import { useAppDispatch } from "../../../enigne/init/store.ts";
import type { DecisionDataWithAppear, TypeTodoItemProps } from "../../../enigne/helpers/types.ts";
import { editTodo } from "../../../enigne/config/todoSlice.ts";
import { deleteTodo, toggleTodo } from "../../../enigne/thunks/todoThunk.ts";
import Button from "../Button/Button.tsx";
import Edit from './../../../assets/img/edit.svg';
import styles from './todoItem.module.scss';

function TodoItem({ todo }: TypeTodoItemProps): JSX.Element {
    const dispatch = useAppDispatch();

    return (
        <Flipped
            flipId={todo.id}
            onStart={(element, decisionData?: DecisionDataWithAppear) => {
                if (decisionData?.isAppearing) {
                    element.classList.add(styles.todoItemAppear);
                    requestAnimationFrame(() => {
                        element.classList.add(styles.todoItemAppearActive);
                    });
                }
            }}
            onExit={(element, _, removeElement) => {
                element.classList.add(styles.todoItemExit);
                requestAnimationFrame(() => {
                    element.classList.add(styles.todoItemExitActive);
                });
                setTimeout(removeElement, 500);
            }}
        >
            <div className={`${styles.todoItem} ${todo.completed ? styles.todoItemChecked : ''}`}>
                <div className={styles.todoItem__description}>{todo.text}</div>

                <button
                    className={styles.todoItem__btnEdit}
                    onClick={() => dispatch(editTodo(todo.id))}
                >
                    <img src={Edit} alt="Редактировать" />
                </button>

                <Button
                    baseClass="btn"
                    cssClass={styles.todoItem__btnDelete}
                    text="Удалить"
                    type="button"
                    onClick={() => dispatch(deleteTodo(todo.id))}
                />

                <label className={styles.todoItem__label}>
                    <input
                        className={styles.todoItem__checkbox}
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => dispatch(toggleTodo(todo))}
                    />
                    <span className={styles.todoItem__checkmark}></span>
                </label>
            </div>
        </Flipped>
    );
}

export default TodoItem;
